'use client';

import { useRef, useState } from 'react';
import { Upload, Loader2, Camera, Sparkles, Smartphone, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Dictionary } from '@/types/dictionary';
import ProgressBar from './ProgressBar';

interface UploadDropzoneProps {
  mode: 'camera' | 'upload';
  isMobile: boolean;
  isProcessing: boolean;
  progress: number;
  loadingMessage: string;
  onFile: (file: File) => void;
  onOpenWebcam: () => void;
  dictionary?: Dictionary;
}

export default function UploadDropzone({
  mode,
  isMobile,
  isProcessing,
  progress,
  loadingMessage,
  onFile,
  onOpenWebcam,
  dictionary,
}: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFile(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFile(file);
    // Permite volver a elegir el mismo archivo
    e.target.value = '';
  };

  return (
    <>
          {mode === 'camera' && !isMobile && (
            <div className="mb-4">
              <Button
                variant="default"
                size="lg"
                onClick={onOpenWebcam}
                disabled={isProcessing}
                className="w-full h-auto py-6 flex flex-col gap-2"
              >
                <Video className="w-10 h-10" />
                <span className="font-semibold text-lg">{dictionary?.billSplitter?.receiptUploader?.openWebcam || 'Abrir Webcam'}</span>
                <span className="text-xs opacity-90">{dictionary?.billSplitter?.receiptUploader?.captureYourReceipt || 'Captura tu factura en vivo'}</span>
              </Button>
            </div>
          )}

          <div
            className={`
              border-2 border-dashed rounded-lg p-8 text-center transition-colors
              ${isDragging ? 'border-primary bg-primary/10' : 'border-border'}
              ${isProcessing ? 'pointer-events-none opacity-50' : mode === 'upload' || isMobile ? 'cursor-pointer hover:border-primary' : ''}
            `}
            onDragOver={(e) => {
              e.preventDefault();
              if (mode === 'upload') setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={mode === 'upload' ? handleDrop : undefined}
            onClick={() => {
              if (!isProcessing && (mode === 'upload' || isMobile)) {
                if (mode === 'camera' && isMobile) {
                  cameraInputRef.current?.click();
                } else {
                  fileInputRef.current?.click();
                }
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleInputChange}
              disabled={isProcessing}
            />
            
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleInputChange}
              disabled={isProcessing}
            />
            
            {isProcessing ? (
              <div className="space-y-4">
                <div className="relative mx-auto w-20 h-20">
                  <Loader2 className="w-20 h-20 animate-spin text-primary" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-purple-500 animate-pulse" />
                </div>
                
                <div>
                  <p className="text-lg font-semibold text-primary mb-2">
                    {loadingMessage || (dictionary?.billSplitter?.receiptUploader?.analyzing || 'Analizando con IA...')}
                  </p>
                  {progress > 0 && <ProgressBar progress={progress} />}
                   <p className="text-xs text-muted-foreground mt-3">
                     {dictionary?.billSplitter?.receiptUploader?.takesTime || '⏱️ Esto puede tomar 5-10 segundos...'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {mode === 'camera' && !isMobile ? (
                  <>
                    <Camera className="w-12 h-12 mx-auto text-muted-foreground" />
                    <div>
                      <p className="font-medium text-lg">
                        {dictionary?.billSplitter?.receiptUploader?.selectOption || 'Selecciona una opción arriba'}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {dictionary?.billSplitter?.receiptUploader?.useWebcamOrFile || 'Usa tu webcam o selecciona un archivo'}
                      </p>
                    </div>
                  </>
                ) : mode === 'camera' && isMobile ? (
                  <>
                    <div className="relative mx-auto w-20 h-20">
                      <Camera className="w-20 h-20 text-primary" />
                      <Smartphone className="absolute -bottom-1 -right-1 w-8 h-8 text-green-500 bg-background rounded-full p-1" />
                    </div>
                    <div>
                      <p className="font-medium text-lg">
                        {dictionary?.billSplitter?.receiptUploader?.clickToOpenCamera || '📸 Haz click para abrir la cámara'}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {dictionary?.billSplitter?.receiptUploader?.cameraWillOpen || 'Se abrirá la cámara de tu dispositivo automáticamente'}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                    <div>
                      <p className="font-medium">
                        {dictionary?.billSplitter?.receiptUploader?.dragOrClick || 'Arrastra una imagen o haz click para seleccionar'}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {dictionary?.billSplitter?.receiptUploader?.fileTypes || 'PNG, JPG hasta 3MB'}
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
    </>
  );
}
