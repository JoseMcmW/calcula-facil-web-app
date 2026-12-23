"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/** false en el servidor y durante la hidratación; true después */
export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
