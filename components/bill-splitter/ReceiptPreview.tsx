'use client';

/* eslint-disable @next/next/no-img-element -- vista previa local en base64, no optimizable */
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Dictionary } from '@/types/dictionary';
import ProgressBar from './ProgressBar';

interface ReceiptPreviewProps {
  src: string;
  isProcessing: boolean;
  progress: number;
  loadingMessage: string;
  onRemove: () => void;
  dictionary?: Dictionary;
}

export default function ReceiptPreview({ src, isProcessing, progress, loadingMessage, onRemove, dictionary }: ReceiptPreviewProps) {
  return (
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden border">
            <img src={src} alt="Preview" className="w-full h-48 object-cover" />
            {isProcessing && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <div className="relative mx-auto w-16 h-16">
                    <Loader2 className="w-16 h-16 animate-spin text-white" />
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-purple-400 animate-pulse" />
                  </div>
                  
                  <div>
                    <p className="font-bold text-lg">{loadingMessage}</p>
                    {progress > 0 && <ProgressBar progress={progress} onImage />}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Button
            variant="outline"
            onClick={onRemove}
            disabled={isProcessing}
            className="w-full"
          >
            {dictionary?.billSplitter?.receiptUploader?.takeAnother || 'Tomar/Subir otra foto'}
          </Button>
        </div>
  );
}
