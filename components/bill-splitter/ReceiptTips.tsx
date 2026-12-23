import { Camera, Sparkles } from 'lucide-react';
import type { Dictionary } from '@/types/dictionary';

interface ReceiptTipsProps {
  mode: 'camera' | 'upload';
  dictionary?: Dictionary;
}

export default function ReceiptTips({ mode, dictionary }: ReceiptTipsProps) {
  return (
      <div className="mt-4 space-y-2">
        <div className="p-3 bg-linear-to-r from-purple-50 to-blue-50 dark:from-purple-950/50 dark:to-blue-950/50 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-purple-800 dark:text-purple-200">
              <strong>{dictionary?.billSplitter?.receiptUploader?.aiIntelligent?.split(':')[0] || 'IA Inteligente'}:</strong> {dictionary?.billSplitter?.receiptUploader?.aiIntelligent?.split(':')[1]?.trim() || 'Gemini AI puede leer cualquier tipo de factura, incluso con texto pequeño, borroso o en diferentes formatos. ¡Mucho más preciso que OCR tradicional!'}
            </p>
          </div>
        </div>

        {mode === 'camera' && (
          <div className="p-3 bg-blue-50 dark:bg-blue-950/50 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-2">
              <Camera className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
                <p><strong>{dictionary?.billSplitter?.receiptUploader?.photoTips || '📸 Tips para mejores resultados'}:</strong></p>
                <ul className="list-disc list-inside space-y-0.5 ml-2">
                  <li>{dictionary?.billSplitter?.receiptUploader?.ensureGoodLighting || 'Asegura buena iluminación'}</li>
                  <li>{dictionary?.billSplitter?.receiptUploader?.keepFlat || 'Mantén la factura plana y completa en el encuadre'}</li>
                  <li>{dictionary?.billSplitter?.receiptUploader?.avoidShadows || 'Evita sombras y reflejos'}</li>
                  <li>{dictionary?.billSplitter?.receiptUploader?.focusWell || 'Enfoca bien el texto'}</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
  );
}
