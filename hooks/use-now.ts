"use client"

import { useSyncExternalStore } from "react"

const MINUTE = 60_000

function subscribe(onChange: () => void) {
  const interval = setInterval(onChange, MINUTE / 2)
  return () => clearInterval(interval)
}

const currentMinute = () => Math.floor(Date.now() / MINUTE) * MINUTE

/** Hora actual redondeada al minuto, se actualiza sola */
export function useNow() {
  return useSyncExternalStore(subscribe, currentMinute, () => 0)
}
