'use client';

import type { RefObject } from 'react';
import { Camera, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Dictionary } from '@/types/dictionary';

interface WebcamViewProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  onCapture: () => void;
  onClose: () => void;
  dictionary?: Dictionary;
}

export default function WebcamView({ videoRef, canvasRef, onCapture, onClose, dictionary }: WebcamViewProps) {
  return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              {dictionary?.billSplitter?.receiptUploader?.cameraActive || 'Cámara Activa'}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">{dictionary?.billSplitter?.receiptUploader?.positionReceipt || 'Posiciona tu factura en el encuadre'}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-4">
          {/* Video preview con borde para mejor visualización */}
          <div className="relative rounded-lg overflow-hidden bg-black border-4 border-primary/20">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-auto min-h-[300px] object-cover"
            />
            
            {/* Guías de encuadre */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-4 border-2 border-dashed border-white/50 rounded-lg" />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={onCapture} className="flex-1" size="lg">
              <Camera className="w-5 h-5 mr-2" />
              {dictionary?.billSplitter?.receiptUploader?.capturePhoto || '📸 Capturar Foto'}
            </Button>
            <Button onClick={onClose} variant="outline" size="lg">
              {dictionary?.billSplitter?.receiptUploader?.cancel || 'Cancelar'}
            </Button>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-950/50 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-xs text-blue-800 dark:text-blue-200">
              💡 <strong>{dictionary?.billSplitter?.receiptUploader?.cameraTips?.split(':')[0] || 'Tips'}:</strong> {dictionary?.billSplitter?.receiptUploader?.cameraTips?.split(':')[1]?.trim() || 'Asegúrate de que la factura esté completa dentro del encuadre, con buena iluminación y sin sombras.'}
            </p>
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </Card>
  );
}
