import type { BillSplitterState, ReceiptItem } from "@/types/bill-splitter"

type Assigned = Pick<BillSplitterState, "items" | "assignments">

export function getAvailableItems({ items, assignments }: Assigned): ReceiptItem[] {
  const assigned = new Set(assignments.map((a) => a.itemId))
  return items.filter((item) => !assigned.has(item.id))
}

export function getItemsForPerson({ items, assignments }: Assigned, personId: string): ReceiptItem[] {
  const assigned = new Set(assignments.filter((a) => a.personId === personId).map((a) => a.itemId))
  return items.filter((item) => assigned.has(item.id))
}

export function sumPrices(items: ReceiptItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0)
}
