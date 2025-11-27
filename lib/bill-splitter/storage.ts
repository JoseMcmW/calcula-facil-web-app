import { BillSplitterState } from '@/types/bill-splitter';

const STORAGE_KEY = 'bill_splitter_current_session';

export const saveSession = (state: BillSplitterState): void => {
  try {
    const serialized = JSON.stringify({
      ...state,
      savedAt: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error('Failed to save session:', error);
  }
};

export const loadSession = (): BillSplitterState | null => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    
    const data = JSON.parse(serialized);
    return {
      receipt: data.receipt,
      items: data.items || [],
      people: data.people || [],
      assignments: data.assignments || [],
      isScanning: false,
      error: null,
      isComplete: data.isComplete || false
    };
  } catch (error) {
    console.error('Failed to load session:', error);
    return null;
  }
};

export const clearSession = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear session:', error);
  }
};
