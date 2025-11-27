import { Receipt, ReceiptItem, Assignment, ValidationResult } from '@/types/bill-splitter';
import { calculateItemsTotal, calculateAssignmentsTotal } from './calculations';

export const validateReceipt = (receipt: Receipt): ValidationResult => {
  const errors: string[] = [];
  
  if (receipt.totalAmount <= 0) {
    errors.push('Total amount must be greater than 0');
  }
  
  if (receipt.items.length === 0) {
    errors.push('Receipt must have at least one item');
  }
  
  const itemsSum = calculateItemsTotal(receipt.items);
  const difference = Math.abs(itemsSum - receipt.totalAmount);
  
  if (difference > 0.01) {
    errors.push(`Items sum ($${itemsSum.toFixed(2)}) doesn't match total ($${receipt.totalAmount.toFixed(2)})`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateAssignments = (
  items: ReceiptItem[],
  assignments: Assignment[]
): ValidationResult => {
  const errors: string[] = [];
  
  const assignedItemIds = new Set(assignments.map(a => a.itemId));
  const unassignedItems = items.filter(item => !assignedItemIds.has(item.id));
  
  if (unassignedItems.length > 0) {
    errors.push(`${unassignedItems.length} items not assigned`);
  }
  
  const duplicates = assignments.filter((a, i, arr) => 
    arr.findIndex(b => b.itemId === a.itemId) !== i
  );
  
  if (duplicates.length > 0) {
    errors.push('Some items are assigned to multiple people');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const isComplete = (
  items: ReceiptItem[],
  assignments: Assignment[],
  receiptTotal: number
): boolean => {
  const assignedTotal = calculateAssignmentsTotal(items, assignments);
  const allItemsAssigned = items.length === assignments.length;
  const totalsMatch = Math.abs(receiptTotal - assignedTotal) < 0.01;
  
  return allItemsAssigned && totalsMatch;
};
