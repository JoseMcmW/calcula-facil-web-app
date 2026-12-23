'use client';

import { useSyncExternalStore } from 'react';

const MOBILE_AGENT = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
const subscribe = () => () => {};

/** Detecta un dispositivo móvil por su user agent (no por el ancho de pantalla) */
export function useIsMobileDevice(): boolean {
  return useSyncExternalStore(subscribe, () => MOBILE_AGENT.test(navigator.userAgent), () => false);
}
