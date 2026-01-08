'use client';

import { useState, useEffect } from 'react';
import { 
  DndContext, 
  DragEndEvent, 
  DragStartEvent, 
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  TouchSensor
} from '@dnd-kit/core';
import { snapCenterToCursor } from '@dnd-kit/modifiers';
import confetti from 'canvas-confetti';
import { User } from 'lucide-react';
import { ReceiptItem, Person, Assignment, BillSplitterState, Receipt } from '@/types/bill-splitter';
import { calculatePersonTotal, calculateAssignmentsTotal } from '@/lib/bill-splitter/calculations';
import { isComplete } from '@/lib/bill-splitter/validations';
import { saveSession, loadSession, clearSession } from '@/lib/bill-splitter/storage';
import { formatCurrency } from '@/lib/bill-splitter/formatNumber';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ReceiptUploader from './ReceiptUploader';
import DraggableItem from './DraggableItem';
import PersonCard from './PersonCard';
import AddItemForm from './AddItemForm';
import AddPersonForm from './AddPersonForm';
import type { Dictionary } from '@/types/dictionary';

// Tipo para el resultado del escaneo OCR
interface ScanResult {
  success?: boolean;
  receipt?: Receipt;
  error?: string;
  message?: string;
}

interface BillSplitterCalculatorProps {
  dictionary?: Dictionary;
}

export default function BillSplitterCalculator({ dictionary }: BillSplitterCalculatorProps) {
  
  // Configurar sensores con mejor activación
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 8,
      },
    })
  );

  // Contador para IDs únicos
  const [idCounter, setIdCounter] = useState(0);
  
  const [state, setState] = useState<BillSplitterState>({
    receipt: null,
    items: [],
    people: [],
    assignments: [],
    isScanning: false,
    error: null,
    isComplete: false
  });

  const [startMode, setStartMode] = useState<'none' | 'manual' | 'camera' | 'upload'>('none');
  const [showSummary, setShowSummary] = useState(false);

  const [activeItem, setActiveItem] = useState<ReceiptItem | null>(null);

  // Cargar datos compartidos desde URL o sesión guardada
  useEffect(() => {
    // Primero revisar si hay datos compartidos en la URL
    const urlParams = new URLSearchParams(window.location.search);
    const shareData = urlParams.get('share');
    
    if (shareData) {
      try {
        // Decodificar datos compartidos (primero decodeURIComponent por la URL)
        const decoded = JSON.parse(atob(decodeURIComponent(shareData)));
        console.log('📤 Cargando datos compartidos:', decoded);
        
        setState(prev => ({
          ...prev,
          items: decoded.items || [],
          people: decoded.people || [],
          assignments: decoded.assignments || [],
          isComplete: true
        }));
        
        // Mostrar directamente el resumen
        setShowSummary(true);
        
        // Limpiar URL para que no se vea el parámetro share
        window.history.replaceState({}, '', window.location.pathname);
        
        return; // No cargar sesión si hay datos compartidos
      } catch (error) {
        console.error('Error decodificando datos compartidos:', error);
        // Si hay error, simplemente continuar y cargar sesión normal
      }
    }
    
    // Si no hay datos compartidos, cargar sesión guardada
    const saved = loadSession();
    if (saved) {
      // Verificar y corregir IDs duplicados del localStorage
      const itemIds = new Set();
      const personIds = new Set();
      let hasDuplicates = false;
      
      saved.items.forEach(item => {
        if (itemIds.has(item.id)) {
          hasDuplicates = true;
        }
        itemIds.add(item.id);
      });
      
      saved.people.forEach(person => {
        if (personIds.has(person.id)) {
          hasDuplicates = true;
        }
        personIds.add(person.id);
      });
      
      // Si hay duplicados, no cargar la sesión corrupta
      if (hasDuplicates) {
        console.warn('Sesión corrupta detectada con IDs duplicados. Iniciando sesión limpia.');
        clearSession();
        return;
      }
      
      setState(saved);
    }
  }, []);

  // Guardar sesión cuando cambie el estado
  useEffect(() => {
    if (state.receipt || state.items.length > 0) {
      saveSession(state);
    }
  }, [state]);

  // Verificar si está completo (todos los items asignados)
  useEffect(() => {
    const allAssigned = state.items.length > 0 && 
                       state.people.length > 0 && 
                       getAvailableItems().length === 0;
    
    if (allAssigned && !state.isComplete) {
      setState(prev => ({ ...prev, isComplete: true }));
      fireConfetti();
    } else if (!allAssigned && state.isComplete) {
      setState(prev => ({ ...prev, isComplete: false }));
    }
  }, [state.assignments, state.items, state.people]);

  const fireConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4ade80', '#3b82f6', '#f59e0b', '#ec4899']
    });
  };

  const handleScanReceipt = async (result: ScanResult) => {
    setState(prev => ({ ...prev, isScanning: true, error: null }));

    try {
      // Manejar errores del OCR
      if (result.error) {
        setState(prev => ({
          ...prev,
          error: result.message ?? result.error ?? 'Error desconocido',
          isScanning: false
        }));
        return;
      }

      // Resultado exitoso
      if (result.success && result.receipt) {
        const receipt = result.receipt;
        setState(prev => ({
          ...prev,
          receipt: receipt,
          items: receipt.items,
          isScanning: false
        }));
      }
    } catch (err) {
      console.error('Error procesando resultado OCR:', err);
      setState(prev => ({
        ...prev,
        error: 'Error inesperado al procesar la factura',
        isScanning: false
      }));
    }
  };

  const handleAddPerson = (name: string) => {
    const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
    const newId = `person-${Date.now()}-${idCounter}`;
    setIdCounter(prev => prev + 1);
    
    const newPerson: Person = {
      id: newId,
      name,
      color: colors[state.people.length % colors.length],
      total: 0
    };
    setState(prev => ({ ...prev, people: [...prev.people, newPerson] }));
  };

  const handleRemovePerson = (personId: string) => {
    setState(prev => ({
      ...prev,
      people: prev.people.filter(p => p.id !== personId),
      assignments: prev.assignments.filter(a => a.personId !== personId)
    }));
  };

  const handleAddItem = (name: string, price: number) => {
    const newId = `item-${Date.now()}-${idCounter}`;
    setIdCounter(prev => prev + 1);
    
    const newItem: ReceiptItem = {
      id: newId,
      name,
      price,
      quantity: 1,
      isEdited: true
    };
    setState(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const handleRemoveItem = (itemId: string) => {
    setState(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId),
      assignments: prev.assignments.filter(a => a.itemId !== itemId)
    }));
  };

  const handleDragStart = (event: DragStartEvent) => {
    const item = state.items.find(i => i.id === event.active.id);
    setActiveItem(item || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      // Arrastramos fuera, desasignar si estaba asignado
      setState(prev => ({
        ...prev,
        assignments: prev.assignments.filter(a => a.itemId !== active.id)
      }));
      setActiveItem(null);
      return;
    }

    if (over.id === 'available-items') {
      // Devolver a items disponibles
      setState(prev => ({
        ...prev,
        assignments: prev.assignments.filter(a => a.itemId !== active.id)
      }));
    } else {
      // Asignar a persona
      const newAssignment: Assignment = {
        itemId: active.id as string,
        personId: over.id as string,
        assignedAt: new Date()
      };

      setState(prev => ({
        ...prev,
        assignments: [
          ...prev.assignments.filter(a => a.itemId !== active.id),
          newAssignment
        ]
      }));
    }

    setActiveItem(null);
  };

  const getItemsForPerson = (personId: string): ReceiptItem[] => {
    const assignedItemIds = state.assignments
      .filter(a => a.personId === personId)
      .map(a => a.itemId);
    return state.items.filter(item => assignedItemIds.includes(item.id));
  };

  const getAvailableItems = (): ReceiptItem[] => {
    const assignedItemIds = state.assignments.map(a => a.itemId);
    return state.items.filter(item => !assignedItemIds.includes(item.id));
  };

  const handleResetSession = () => {
    // Reset completo: limpiar todo y volver a opciones iniciales
    clearSession();
    setState({
      receipt: null,
      items: [],
      people: [],
      assignments: [],
      isScanning: false,
      error: null,
      isComplete: false
    });
    setIdCounter(0);
    setStartMode('none'); // Volver a pantalla de selección inicial
    setShowSummary(false);
  };

  // 2. Desasignar un item (vuelve a disponibles)
  const handleUnassignItem = (itemId: string) => {
    setState(prev => ({
      ...prev,
      assignments: prev.assignments.filter(a => a.itemId !== itemId)
    }));
  };

  // 3. Reset all assignments (todos los items a disponibles)
  const handleResetAssignments = () => {
    setState(prev => ({
      ...prev,
      assignments: []
    }));
  };

  return (
    <DndContext 
      sensors={sensors}
      onDragStart={handleDragStart} 
      onDragEnd={handleDragEnd}
      modifiers={[snapCenterToCursor]}
    >
      <div className="max-w-7xl mx-auto p-2 sm:p-4 space-y-3 sm:space-y-6">
        {/* Vista de Resumen Final */}
        {showSummary ? (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-2">🎉 {dictionary?.billSplitter?.final?.title}</h1>
              <p className="text-muted-foreground">{dictionary?.billSplitter?.final?.subtitle}</p>
            </div>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{dictionary?.billSplitter?.final?.debtTable}</h2>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      // Obtener URL base sin query params
                      const baseUrl = window.location.origin + window.location.pathname;
                      const dataToShare = JSON.stringify({
                        items: state.items,
                        people: state.people,
                        assignments: state.assignments
                      });
                      // Codificar: JSON -> base64 -> encodeURIComponent (para que sea URL-safe)
                      const shareData = encodeURIComponent(btoa(dataToShare));
                      const shareUrl = `${baseUrl}?share=${shareData}`;
                      navigator.clipboard.writeText(shareUrl);
                      alert(dictionary?.billSplitter?.final?.linkCopied);
                    }}
                  >
                    🔗 {dictionary?.billSplitter?.buttons?.copyLink}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowSummary(false)}
                  >
                    ← {dictionary?.billSplitter?.buttons?.backToEdit}
                  </Button>
                </div>
              </div>

              {/* Tabla de personas */}
              <div className="space-y-4">
                {state.people.map(person => {
                  const personItems = getItemsForPerson(person.id);
                  const personTotal = calculatePersonTotal(person.id, state.items, state.assignments);
                  
                  return (
                    <details key={person.id} className="group">
                      <summary className="flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors"
                        style={{ borderColor: person.color }}
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                            style={{ backgroundColor: person.color }}
                          >
                            <User className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">{person.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {personItems.length} {personItems.length === 1 ? (dictionary?.billSplitter?.people?.item) : (dictionary?.billSplitter?.people?.items)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold" style={{ color: person.color }}>
                            ${formatCurrency(personTotal)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            🔽 {dictionary?.billSplitter?.final?.seeDetails}
                          </p>
                        </div>
                      </summary>
                      
                      <div className="mt-2 p-4 bg-muted/20 rounded-lg">
                        <h4 className="font-semibold mb-3 text-sm text-muted-foreground">{dictionary?.billSplitter?.final?.assignedItems}</h4>
                        <div className="space-y-2">
                          {personItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center py-2 px-3 bg-background rounded">
                              <span>{item.name}</span>
                              <span className="font-medium">${formatCurrency(item.price)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 pt-3 border-t flex justify-between font-bold">
                          <span>{dictionary?.billSplitter?.final?.subtotal}</span>
                          <span>${formatCurrency(personTotal)}</span>
                        </div>
                      </div>
                    </details>
                  );
                })}
              </div>

              {/* Total General */}
              <div className="mt-6 pt-6 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold">{dictionary?.billSplitter?.final?.grandTotal}</span>
                  <span className="text-3xl font-bold text-primary">
                    ${formatCurrency(state.items.reduce((sum, item) => sum + item.price, 0))}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <>
            <div className="text-center relative mb-4">
              <h1 className="text-xl sm:text-2xl font-bold mb-1">{dictionary?.billSplitter?.title}</h1>
              <p className="text-sm sm:text-base text-muted-foreground">{dictionary?.billSplitter?.subtitle}</p>
          
          {/* Botones - stack horizontal en mobile, absolutas en desktop */}
          <div className="flex flex-wrap gap-2 justify-center mt-3 sm:absolute sm:right-0 sm:top-0 sm:mt-0">
            {/* Botón Volver - visible si hay modo seleccionado */}
            {startMode !== 'none' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStartMode('none')}
                className="text-xs"
              >
                ← {dictionary?.billSplitter?.buttons?.back}
              </Button>
            )}
            
            {/* Botón Limpiar Todo - solo visible si hay datos */}
            {(state.items.length > 0 || state.people.length > 0) && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetSession}
                className="text-xs"
              >
                🗑️ {dictionary?.billSplitter?.buttons?.clearAll}
              </Button>
            )}
          </div>
        </div>

        {/* Pantalla inicial - selección de modo */}
        {startMode === 'none' && (
          <Card className="p-4 sm:p-8 max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">👋 {dictionary?.billSplitter?.welcome?.title}</h2>
              <p className="text-muted-foreground">
                {dictionary?.billSplitter?.welcome?.subtitle}
              </p>
            </div>
            
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {/* Opción 1: Manual */}
              <button
                onClick={() => setStartMode('manual')}
                className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-all p-6 text-center bg-linear-to-br from-background to-muted/20 hover:scale-105"
              >
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-3xl">✏️</span>
                  </div>
                  <h3 className="font-semibold text-lg">{dictionary?.billSplitter?.welcome?.manual}</h3>
                  <p className="text-sm text-muted-foreground">
                    {dictionary?.billSplitter?.welcome?.manualDesc}
                  </p>
                </div>
              </button>

              {/* Opción 2: Cámara */}
              <button
                onClick={() => setStartMode('camera')}
                className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-all p-6 text-center bg-linear-to-br from-background to-muted/20 hover:scale-105"
              >
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-3xl">📸</span>
                  </div>
                  <h3 className="font-semibold text-lg">{dictionary?.billSplitter?.welcome?.camera}</h3>
                  <p className="text-sm text-muted-foreground">
                    {dictionary?.billSplitter?.welcome?.cameraDesc}
                  </p>
                </div>
              </button>

              {/* Opción 3: Adjuntar */}
              <button
                onClick={() => setStartMode('upload')}
                className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-all p-6 text-center bg-linear-to-br from-background to-muted/20 hover:scale-105"
              >
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-3xl">📄</span>
                  </div>
                  <h3 className="font-semibold text-lg">{dictionary?.billSplitter?.welcome?.upload}</h3>
                  <p className="text-sm text-muted-foreground">
                    {dictionary?.billSplitter?.welcome?.uploadDesc}
                  </p>
                </div>
              </button>
            </div>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              <p>💡 {dictionary?.billSplitter?.welcome?.tip}</p>
            </div>
          </Card>
        )}

        {/* Upload Receipt - solo si se seleccionó cámara o upload */}
        {(startMode === 'camera' || startMode === 'upload') && (
          <ReceiptUploader 
            onScan={handleScanReceipt}
            isScanning={state.isScanning}
            mode={startMode}
            dictionary={dictionary}
          />
        )}

        {/* Mensaje de bienvenida modo manual */}
        {startMode === 'manual' && state.items.length === 0 && !state.error && (
          <Card className="p-6 bg-linear-to-br from-primary/5 to-primary/10 border-primary/20">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold">✏️ {dictionary?.billSplitter?.manual?.activated}</h2>
              <p className="text-sm text-muted-foreground">
                {dictionary?.billSplitter?.manual?.instructions}
              </p>
              <p className="text-xs text-muted-foreground">
                {dictionary?.billSplitter?.manual?.steps}
              </p>
            </div>
          </Card>
        )}

        {state.error && (
          <div className="p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>{dictionary?.billSplitter?.info?.label}</strong> {state.error}
            </p>
            <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
              💡 {dictionary?.billSplitter?.items?.addManually}
            </p>
          </div>
        )}

        {(startMode === 'manual' || state.items.length > 0) && (
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {/* Items Column */}
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">{dictionary?.billSplitter?.items?.title}</h2>
                  {/* Total de todos los items */}
                  {state.items.length > 0 && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">{dictionary?.billSplitter?.items?.total} </span>
                      <span className="font-bold text-lg">
                        ${formatCurrency(state.items.reduce((sum, item) => sum + item.price, 0))}
                      </span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  {getAvailableItems().map(item => (
                    <DraggableItem
                      key={item.id}
                      item={item}
                      onRemove={handleRemoveItem}
                      isAssigned={false}
                    />
                  ))}
                  
                  {getAvailableItems().length === 0 && (
                    <p className="text-center text-sm text-muted-foreground py-4">
                      {dictionary?.billSplitter?.items?.allAssigned}
                    </p>
                  )}
                </div>

                {/* Add Item Form */}
                <AddItemForm onAdd={handleAddItem} dictionary={dictionary} />
              </Card>
            </div>

            {/* People Column */}
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">{dictionary?.billSplitter?.people?.title}</h2>
                  {/* Botón Reset Assignments */}
                  {state.assignments.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleResetAssignments}
                      className="text-xs"
                    >
                      🔄 {dictionary?.billSplitter?.buttons?.resetAssignments}
                    </Button>
                  )}
                </div>
                <div className="space-y-3">
                  {state.people.map(person => (
                    <PersonCard
                      key={person.id}
                      person={person}
                      items={getItemsForPerson(person.id)}
                      total={calculatePersonTotal(person.id, state.items, state.assignments)}
                      onRemove={handleRemovePerson}
                      onUnassignItem={handleUnassignItem}
                      dictionary={dictionary}
                    />
                  ))}
                </div>

                {/* Add Person Form */}
                <AddPersonForm onAdd={handleAddPerson} dictionary={dictionary} />
              </Card>

              {/* Summary */}
              {state.items.length > 0 && state.people.length > 0 && (
                <Card className="p-4 bg-primary/5">
                  <h3 className="font-semibold mb-3">{dictionary?.billSplitter?.summary?.title}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>{dictionary?.billSplitter?.summary?.totalItems}</span>
                      <span className="font-medium">
                        ${formatCurrency(state.items.reduce((sum, item) => sum + item.price, 0))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{dictionary?.billSplitter?.summary?.assignedItems}</span>
                      <span className="font-medium">
                        {state.items.length - getAvailableItems().length} / {state.items.length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{dictionary?.billSplitter?.summary?.totalAssigned}</span>
                      <span className="font-medium">
                        ${formatCurrency(calculateAssignmentsTotal(state.items, state.assignments))}
                      </span>
                    </div>
                    {state.isComplete && (
                      <div className="pt-3 border-t space-y-2">
                        <p className="text-center font-semibold text-green-600">
                          🎉 {dictionary?.billSplitter?.summary?.complete}
                        </p>
                        <Button
                          onClick={() => setShowSummary(true)}
                          className="w-full"
                        >
                          {dictionary?.billSplitter?.buttons?.viewSummary} →
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}
          </>
        )}
      </div>

      {/* DragOverlay mejorado con snapCenterToCursor */}
      <DragOverlay>
        {activeItem ? (
          <div className="bg-linear-to-br from-primary/20 to-primary/10 border-2 border-primary shadow-2xl rounded-lg p-4 cursor-grabbing backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <p className="font-bold text-primary">{activeItem.name}</p>
            </div>
            <p className="text-sm text-muted-foreground mt-1">${formatCurrency(activeItem.price)}</p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
