import type { BillSplitterState } from "@/types/bill-splitter"

type SharedData = Pick<BillSplitterState, "items" | "people" | "assignments">

/** JSON -> base64 -> URL. Usa UTF-8 para admitir nombres con cualquier carácter */
export function encodeShareData({ items, people, assignments }: SharedData): string {
  const bytes = new TextEncoder().encode(JSON.stringify({ items, people, assignments }))
  return encodeURIComponent(btoa(String.fromCharCode(...bytes)))
}

export function decodeShareData(value: string): SharedData {
  const binary = atob(decodeURIComponent(value))
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  const data = JSON.parse(new TextDecoder().decode(bytes))
  return {
    items: data.items || [],
    people: data.people || [],
    assignments: data.assignments || [],
  }
}
