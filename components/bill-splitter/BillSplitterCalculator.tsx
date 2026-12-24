'use client';

import dynamic from 'next/dynamic';
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  TouchSensor,
} from '@dnd-kit/core';
import { snapCenterToCursor } from '@dnd-kit/modifiers';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useBillSplitter } from '@/hooks/use-bill-splitter';
import { formatCurrency } from '@/lib/bill-splitter/formatNumber';
import type { Dictionary } from '@/types/dictionary';
import StartModeSelector from './StartModeSelector';

// Solo aparecen tras una acción del usuario: no entran en la carga inicial
const ReceiptUploader = dynamic(() => import('./ReceiptUploader'));
const AssignmentBoard = dynamic(() => import('./AssignmentBoard'));
const SummaryView = dynamic(() => import('./SummaryView'));

interface BillSplitterCalculatorProps {
  dictionary?: Dictionary;
}

export default function BillSplitterCalculator({ dictionary }: BillSplitterCalculatorProps) {
  // Distancia y retardo mínimos para no confundir un toque con un arrastre
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } })
  );

  const {
    state,
    startMode,
    setStartMode,
    showSummary,
    setShowSummary,
    activeItem,
    applyScanResult,
    addPerson,
    removePerson,
    addItem,
    removeItem,
    unassignItem,
    resetAssignments,
    resetSession,
    copyShareLink,
    handleDragStart,
    handleDragEnd,
  } = useBillSplitter(dictionary?.billSplitter?.final?.linkCopied);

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
          <SummaryView
            state={state}
            onBack={() => setShowSummary(false)}
            onCopyLink={copyShareLink}
            dictionary={dictionary}
          />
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
                onClick={resetSession}
                className="text-xs"
              >
                🗑️ {dictionary?.billSplitter?.buttons?.clearAll}
              </Button>
            )}
          </div>
        </div>

        {/* Pantalla inicial - selección de modo */}
        {startMode === 'none' && (
          <StartModeSelector onSelect={setStartMode} dictionary={dictionary} />
        )}

        {/* Upload Receipt - solo si se seleccionó cámara o upload */}
        {(startMode === 'camera' || startMode === 'upload') && (
          <ReceiptUploader 
            onScan={applyScanResult}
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
          <AssignmentBoard
            state={state}
            onAddItem={addItem}
            onRemoveItem={removeItem}
            onAddPerson={addPerson}
            onRemovePerson={removePerson}
            onUnassignItem={unassignItem}
            onResetAssignments={resetAssignments}
            onViewSummary={() => setShowSummary(true)}
            dictionary={dictionary}
          />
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
