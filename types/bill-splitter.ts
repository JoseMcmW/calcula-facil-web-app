// Types for Bill Splitter Calculator

export interface ReceiptItem {
  id: string;
  name: string;
  price: number;
  quantity?: number;
  isEdited: boolean;
}

export interface Person {
  id: string;
  name: string;
  color: string;
  total: number;
}

export interface Receipt {
  id: string;
  imageUrl?: string;
  imageBase64?: string;
  items: ReceiptItem[];
  totalAmount: number;
  currency: string;
  merchantName?: string;
  date?: string;
  confidence?: number;
}

export interface Assignment {
  itemId: string;
  personId: string;
  assignedAt: Date;
}

export interface BillSplitterState {
  receipt: Receipt | null;
  items: ReceiptItem[];
  people: Person[];
  assignments: Assignment[];
  isScanning: boolean;
  error: string | null;
  isComplete: boolean;
}

export interface HistoryState {
  past: BillSplitterState[];
  present: BillSplitterState;
  future: BillSplitterState[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}
