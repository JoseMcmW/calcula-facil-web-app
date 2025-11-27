import { ReceiptItem, Person, Assignment } from '@/types/bill-splitter';

export const calculateItemsTotal = (items: ReceiptItem[]): number => {
  return items.reduce((sum, item) => sum + item.price, 0);
};

export const calculatePersonTotal = (
  personId: string,
  items: ReceiptItem[],
  assignments: Assignment[]
): number => {
  const personAssignments = assignments.filter(a => a.personId === personId);
  const assignedItemIds = personAssignments.map(a => a.itemId);
  
  return items
    .filter(item => assignedItemIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);
};

export const calculateAllTotals = (
  people: Person[],
  items: ReceiptItem[],
  assignments: Assignment[]
): Map<string, number> => {
  const totals = new Map<string, number>();
  
  people.forEach(person => {
    const total = calculatePersonTotal(person.id, items, assignments);
    totals.set(person.id, total);
  });
  
  return totals;
};

export const calculateAssignmentsTotal = (
  items: ReceiptItem[],
  assignments: Assignment[]
): number => {
  const assignedItemIds = assignments.map(a => a.itemId);
  return items
    .filter(item => assignedItemIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);
};

export const calculateDifference = (
  receiptTotal: number,
  assignedTotal: number
): number => {
  return Math.abs(receiptTotal - assignedTotal);
};
