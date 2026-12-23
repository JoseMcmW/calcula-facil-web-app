'use client';

import { useState } from 'react';
import { MAX_RECEIPT_BYTES } from '@/lib/receipt-limits';
import type { Dictionary } from '@/types/dictionary';
import type { ScanResult } from '@/hooks/use-bill-splitter';

const readAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

/** Valida la imagen, la envía a la API y entrega el resultado */
export function useReceiptAnalysis(onScan: (result: ScanResult) => void, dictionary?: Dictionary) {
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const texts = dictionary?.billSplitter?.receiptUploader;

  const step = (value: number, message = '') => {
    setProgress(value);
    setLoadingMessage(message);
  };

  const analyze = async (file: File) => {
    if (!file.type.startsWith('image/')) return alert(texts?.pleaseSelectImage);
    if (file.size > MAX_RECEIPT_BYTES) return alert(texts?.imageTooLarge);

    try {
      setIsProcessing(true);
      step(10, texts?.preparingImage);
      const dataUrl = await readAsDataUrl(file);
      setPreview(dataUrl);

      step(30, texts?.connectingAI);
      const response = await fetch('/api/analyze-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: dataUrl.split(',')[1], mimeType: file.type }),
      });

      step(70, texts?.analyzingReceipt);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      step(100, texts?.completed);
      setTimeout(() => {
        onScan(data);
        step(0);
        setIsProcessing(false);
      }, 500);
    } catch (error) {
      console.error('Error analizando la factura:', error);
      step(0);
      setIsProcessing(false);
      const message = error instanceof Error && error.message ? error.message : texts?.analyzing;
      onScan({ error: texts?.processingError, message });
    }
  };

  const reset = () => {
    setPreview(null);
    step(0);
    setIsProcessing(false);
  };

  return { preview, progress, loadingMessage, isProcessing, analyze, reset };
}
