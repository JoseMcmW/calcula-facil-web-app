/**
 * Límites de la imagen de factura, compartidos entre el cliente y la API.
 * Vercel rechaza cuerpos de más de 4.5 MB y base64 ocupa ~4/3 del original,
 * por eso el máximo del archivo es 3 MB.
 */
export const MAX_RECEIPT_BYTES = 3 * 1024 * 1024

export const ALLOWED_RECEIPT_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const

export type ReceiptMimeType = (typeof ALLOWED_RECEIPT_TYPES)[number]
