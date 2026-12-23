import type { BillSplitterState } from "@/types/bill-splitter"

type SharedData = Pick<BillSplitterState, "items" | "people" | "assignments">

/** JSON -> base64 -> URL. Usa UTF-8 para admitir nombres con cualquier carácter */
export function encodeShareData({ items, people, assignments }: SharedData): string {
  const bytes = new TextEncoder().encode(JSON.stringify({ items, people, assignments }))
  return encodeURIComponent(btoa(String.fromCharCode(...bytes)))
}

/** Los enlaces antiguos se generaron en Latin-1, no en UTF-8 */
function decodeText(bytes: Uint8Array, latin1: string): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    return latin1
  }
}

export function decodeShareData(value: string): SharedData {
  const binary = atob(decodeURIComponent(value))
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  const data = JSON.parse(decodeText(bytes, binary))
  return {
    items: data.items || [],
    people: data.people || [],
    assignments: data.assignments || [],
  }
}
