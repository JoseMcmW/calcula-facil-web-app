// Este archivo API ya no se usa
// El OCR ahora se procesa directamente en el cliente con Tesseract.js
// Ver: components/bill-splitter/ReceiptUploader.tsx

export default function handler() {
  return new Response('Not used - OCR is now client-side with Tesseract.js', {
    status: 410, // Gone
  });
}
