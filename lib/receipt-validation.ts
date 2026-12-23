import { ALLOWED_RECEIPT_TYPES, MAX_RECEIPT_BYTES, type ReceiptMimeType } from "./receipt-limits"

/** Imagen en base64 más el resto del JSON */
const MAX_BODY_BYTES = Math.ceil(MAX_RECEIPT_BYTES / 3) * 4 + 1024

type ValidationResult =
  | { ok: true; imageBase64: string; mimeType: ReceiptMimeType }
  | { ok: false; status: 400 | 413 | 415; error: string }

const TOO_LARGE = { ok: false, status: 413, error: "La imagen supera el máximo de 3 MB" } as const
const INVALID_BODY = { ok: false, status: 400, error: "Solicitud inválida" } as const
const BAD_TYPE = {
  ok: false,
  status: 415,
  error: "Formato no admitido. Usa JPG, PNG, WebP o HEIC",
} as const

/** Lee el cuerpo y corta en cuanto supera el máximo, aunque falte Content-Length */
async function readLimitedBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return null
  if (!request.body) return ""

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0

  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }

  return Buffer.concat(chunks).toString("utf8")
}

/** Comprueba que los primeros bytes correspondan al tipo declarado */
function matchesSignature(bytes: Buffer, mimeType: ReceiptMimeType): boolean {
  const ascii = (start: number, end: number) => bytes.toString("latin1", start, end)

  switch (mimeType) {
    case "image/jpeg":
      return ascii(0, 3) === "\xff\xd8\xff"
    case "image/png":
      return ascii(0, 8) === "\x89PNG\r\n\x1a\n"
    case "image/webp":
      return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP"
    case "image/heic":
    case "image/heif":
      return ascii(4, 8) === "ftyp"
  }
}

export async function validateReceiptRequest(request: Request): Promise<ValidationResult> {
  const raw = await readLimitedBody(request)
  if (raw === null) return TOO_LARGE

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return INVALID_BODY
  }

  const { imageBase64, mimeType } = (body ?? {}) as Record<string, unknown>

  if (typeof imageBase64 !== "string" || imageBase64 === "") {
    return { ok: false, status: 400, error: "No image provided" }
  }
  if (!ALLOWED_RECEIPT_TYPES.includes(mimeType as ReceiptMimeType)) return BAD_TYPE
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(imageBase64)) return INVALID_BODY

  const bytes = Buffer.from(imageBase64, "base64")
  if (bytes.length > MAX_RECEIPT_BYTES) return TOO_LARGE
  if (!matchesSignature(bytes, mimeType as ReceiptMimeType)) return BAD_TYPE

  return { ok: true, imageBase64, mimeType: mimeType as ReceiptMimeType }
}
