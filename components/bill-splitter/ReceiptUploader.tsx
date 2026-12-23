'use client';

import { Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useIsMobileDevice } from '@/hooks/use-is-mobile-device';
import { useReceiptAnalysis } from '@/hooks/use-receipt-analysis';
import { useWebcam } from '@/hooks/use-webcam';
import type { ScanResult } from '@/hooks/use-bill-splitter';
import type { Dictionary } from '@/types/dictionary';
import WebcamView from './WebcamView';
import UploadDropzone from './UploadDropzone';
import ReceiptPreview from './ReceiptPreview';
import ReceiptTips from './ReceiptTips';

interface ReceiptUploaderProps {
  onScan: (result: ScanResult) => void;
  mode: 'camera' | 'upload';
  dictionary?: Dictionary;
}

export default function ReceiptUploader({ onScan, mode, dictionary }: ReceiptUploaderProps) {
  const isMobile = useIsMobileDevice();
  const { preview, progress, loadingMessage, isProcessing, analyze, reset } = useReceiptAnalysis(onScan, dictionary);
  const webcam = useWebcam(analyze, dictionary);

  if (webcam.isOpen) {
    return (
      <WebcamView
        videoRef={webcam.videoRef}
        canvasRef={webcam.canvasRef}
        onCapture={webcam.capture}
        onClose={webcam.close}
        dictionary={dictionary}
      />
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4 flex-wrap">
        <h2 className="text-xl font-semibold">
          {mode === 'camera' ? (dictionary?.billSplitter?.receiptUploader?.takePhoto || '1. Toma una Foto de tu Factura') : (dictionary?.billSplitter?.receiptUploader?.attachImage || '1. Adjunta una Imagen de tu Factura')}
        </h2>
        <div className="flex items-center gap-2 text-xs bg-linear-to-r from-purple-500/10 to-blue-500/10 px-3 py-1 rounded-full border border-purple-500/20">
          <Sparkles className="w-3 h-3 text-purple-500" />
          <span className="font-medium text-purple-600 dark:text-purple-400">{dictionary?.billSplitter?.receiptUploader?.poweredBy || 'Powered by Gemini AI'}</span>
        </div>
      </div>
      
      {preview ? (
        <ReceiptPreview
          src={preview}
          isProcessing={isProcessing}
          progress={progress}
          loadingMessage={loadingMessage}
          onRemove={reset}
          dictionary={dictionary}
        />
      ) : (
        <UploadDropzone
          mode={mode}
          isMobile={isMobile}
          isProcessing={isProcessing}
          progress={progress}
          loadingMessage={loadingMessage}
          onFile={analyze}
          onOpenWebcam={webcam.open}
          dictionary={dictionary}
        />
      )}

      <ReceiptTips mode={mode} dictionary={dictionary} />
    </Card>
  );
}
