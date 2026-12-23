'use client';

import { useEffect, useState } from 'react';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import confetti from 'canvas-confetti';
import { saveSession, loadSession, clearSession } from '@/lib/bill-splitter/storage';
import { getAvailableItems } from '@/lib/bill-splitter/selectors';
import { decodeShareData, encodeShareData } from '@/lib/bill-splitter/share';
import type { BillSplitterState, Person, Receipt, ReceiptItem } from '@/types/bill-splitter';
import type { StartMode } from '@/components/bill-splitter/StartModeSelector';

/** Resultado del escaneo de una factura */
export interface ScanResult {
  success?: boolean;
  receipt?: Receipt;
  error?: string;
  message?: string;
}

const PERSON_COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

const EMPTY_STATE: BillSplitterState = {
  receipt: null,
  items: [],
  people: [],
  assignments: [],
  isScanning: false,
  error: null,
  isComplete: false,
};

// randomUUID no existe en contextos no seguros (http en red local)
const newId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function hasDuplicatedIds(list: { id: string }[]) {
  return new Set(list.map((entry) => entry.id)).size !== list.length;
}

function celebrate() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#4ade80', '#3b82f6', '#f59e0b', '#ec4899'],
  });
}

export function useBillSplitter(linkCopiedMessage?: string) {
  const [state, setState] = useState<BillSplitterState>(EMPTY_STATE);
  const [startMode, setStartMode] = useState<StartMode>('none');
  const [showSummary, setShowSummary] = useState(false);
  const [activeItem, setActiveItem] = useState<ReceiptItem | null>(null);

  // Cargar datos compartidos desde la URL o la sesión guardada.
  // Solo puede leerse en el navegador, por eso se hace tras montar.
  useEffect(() => {
    const shareData = new URLSearchParams(window.location.search).get('share');

    if (shareData) {
      try {
        const shared = decodeShareData(shareData);
        // localStorage y la URL solo existen en el navegador: se leen tras montar
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState((prev) => ({ ...prev, ...shared, isComplete: true }));
        setShowSummary(true);
        // Quitar el parámetro de la barra de direcciones
        window.history.replaceState({}, '', window.location.pathname);
        return;
      } catch (error) {
        console.error('Error decodificando datos compartidos:', error);
      }
    }

    const saved = loadSession();
    if (!saved) return;

    if (hasDuplicatedIds(saved.items) || hasDuplicatedIds(saved.people)) {
      console.warn('Sesión corrupta con IDs duplicados. Se inicia una limpia.');
      clearSession();
      return;
    }

    setState(saved);
  }, []);

  useEffect(() => {
    if (state.receipt || state.items.length > 0) {
      saveSession(state);
    }
  }, [state]);

  // La división está completa cuando todos los items tienen persona
  const allAssigned =
    state.items.length > 0 && state.people.length > 0 && getAvailableItems(state).length === 0;

  if (allAssigned !== state.isComplete) {
    setState((prev) => ({ ...prev, isComplete: allAssigned }));
  }

  const applyScanResult = (result: ScanResult) => {
    if (result.error) {
      setState((prev) => ({ ...prev, error: result.message ?? result.error ?? null, isScanning: false }));
      return;
    }

    const { success, receipt } = result;
    if (success && receipt) {
      setState((prev) => ({ ...prev, receipt, items: receipt.items, error: null, isScanning: false }));
    }
  };

  const addPerson = (name: string) => {
    setState((prev) => {
      const person: Person = {
        id: newId('person'),
        name,
        color: PERSON_COLORS[prev.people.length % PERSON_COLORS.length],
        total: 0,
      };
      return { ...prev, people: [...prev.people, person] };
    });
  };

  const removePerson = (personId: string) => {
    setState((prev) => ({
      ...prev,
      people: prev.people.filter((p) => p.id !== personId),
      assignments: prev.assignments.filter((a) => a.personId !== personId),
    }));
  };

  const addItem = (name: string, price: number) => {
    const item: ReceiptItem = { id: newId('item'), name, price, quantity: 1, isEdited: true };
    setState((prev) => ({ ...prev, items: [...prev.items, item] }));
  };

  const removeItem = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== itemId),
      assignments: prev.assignments.filter((a) => a.itemId !== itemId),
    }));
  };

  const unassignItem = (itemId: string) => {
    setState((prev) => ({ ...prev, assignments: prev.assignments.filter((a) => a.itemId !== itemId) }));
  };

  const resetAssignments = () => {
    setState((prev) => ({ ...prev, assignments: [] }));
  };

  const resetSession = () => {
    clearSession();
    setState(EMPTY_STATE);
    setStartMode('none');
    setShowSummary(false);
  };

  const copyShareLink = () => {
    const url = `${window.location.origin}${window.location.pathname}?share=${encodeShareData(state)}`;
    navigator.clipboard.writeText(url);
    alert(linkCopiedMessage);
  };

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveItem(state.items.find((i) => i.id === active.id) ?? null);
  };

  // Soltar sobre una persona asigna el item; en cualquier otro sitio lo libera
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveItem(null);
    const itemId = String(active.id);

    if (!over || over.id === 'available-items') {
      unassignItem(itemId);
      return;
    }

    const assignments = [
      ...state.assignments.filter((a) => a.itemId !== itemId),
      { itemId, personId: String(over.id), assignedAt: new Date() },
    ];
    setState((prev) => ({ ...prev, assignments }));

    // Celebrar solo en el momento en que se completa la división
    if (!state.isComplete && getAvailableItems({ items: state.items, assignments }).length === 0) {
      celebrate();
    }
  };

  return {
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
  };
}
