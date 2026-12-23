'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, Loader2, Camera, Sparkles, Smartphone, X, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Receipt } from '@/types/bill-splitter';
import { MAX_RECEIPT_BYTES } from '@/lib/receipt-limits';
import type { Dictionary } from '@/types/dictionary';

// Tipo para el resultado del escaneo OCR
interface ScanResult {
  success?: boolean;
  receipt?: Receipt;
  error?: string;
  message?: string;
  details?: string;
}

interface ReceiptUploaderProps {
  onScan: (result: ScanResult) => void;
  isScanning: boolean;
  mode: 'camera' | 'upload';
  dictionary?: Dictionary;
}

export default function ReceiptUploader({ onScan, isScanning, mode, dictionary }: ReceiptUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showWebcam, setShowWebcam] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Detectar si es móvil
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor;
      const mobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
      setIsMobile(mobile);
    };
    checkMobile();
  }, []);

  // Limpiar stream al desmontar
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startWebcam = async () => {
    try {
      console.log('🎥 Solicitando acceso a la cámara...');
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'user', // 'user' para frontal, 'environment' para trasera
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      
      console.log('✅ Cámara activada');
      setStream(mediaStream);
      setShowWebcam(true);
      
      // Esperar un frame para que el DOM se actualice
      setTimeout(() => {
        if (videoRef.current && mediaStream) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.play().catch(err => {
            console.error('Error reproduciendo video:', err);
          });
        }
      }, 100);
    } catch (error) {
      console.error('❌ Error accediendo a la cámara:', error);
      alert(dictionary?.billSplitter?.receiptUploader?.cameraAccessError || 'No se pudo acceder a la cámara.\n\nVerifica que:\n- Has dado permisos de cámara al navegador\n- No hay otra aplicación usando la cámara\n- Tu navegador soporta la API de webcam');
    }
  };

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setShowWebcam(false);
  };

  const capturePhoto = () => {
    console.log('📸 Intentando capturar foto...');
    
    if (!videoRef.current || !canvasRef.current) {
      console.error('❌ Refs no disponibles');
      alert(dictionary?.billSplitter?.receiptUploader?.cameraNotReady || 'Error: Cámara no lista. Inténtalo de nuevo.');
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Verificar que el video tenga dimensiones
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      console.error('❌ Video no tiene dimensiones');
      alert(dictionary?.billSplitter?.receiptUploader?.cameraStillLoading || 'Error: La cámara aún no está lista. Espera unos segundos e inténtalo de nuevo.');
      return;
    }
    
    console.log(`📹 Capturando: ${video.videoWidth}x${video.videoHeight}`);
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(video, 0, 0);
      
      // Convertir canvas a blob
      canvas.toBlob((blob) => {
        if (blob) {
          console.log('✅ Foto capturada, procesando...');
          const file = new File([blob], 'webcam-photo.jpg', { type: 'image/jpeg' });
          stopWebcam();
          handleFileSelect(file);
        } else {
          console.error('❌ No se pudo crear blob');
          alert(dictionary?.billSplitter?.receiptUploader?.captureError || 'Error al capturar la foto. Inténtalo de nuevo.');
        }
      }, 'image/jpeg', 0.95);
    } else {
      console.error('❌ No se pudo obtener contexto 2D');
      alert(dictionary?.billSplitter?.receiptUploader?.processingError || 'Error al procesar la imagen.');
    }
  };

  const processImageWithAI = async (file: File) => {
    try {
      setIsProcessing(true);
      setProgress(10);
      setLoadingMessage(dictionary?.billSplitter?.receiptUploader?.preparingImage || 'Preparando imagen...');
      
      // Leer la imagen como URL para preview
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);

      console.log('🤖 Iniciando análisis con Gemini AI...');

      // Convertir imagen a base64
      const imageBase64 = await fileToBase64(file);
      
      setProgress(30);
      setLoadingMessage(dictionary?.billSplitter?.receiptUploader?.connectingAI || 'Conectando con Gemini AI...');

      // Llamar a la API de Gemini
      const response = await fetch('/api/analyze-receipt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          imageBase64,
          mimeType: file.type 
        })
      });

      setProgress(70);
      setLoadingMessage(dictionary?.billSplitter?.receiptUploader?.analyzingReceipt || '🤖 Analizando factura con IA...');

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al analizar la factura');
      }

      console.log('✅ Análisis completado con IA:', data);
      setProgress(100);
      setLoadingMessage(dictionary?.billSplitter?.receiptUploader?.completed || '✅ ¡Completado!');

      // Enviar resultado
      setTimeout(() => {
        onScan(data);
        setProgress(0);
        setLoadingMessage('');
        setIsProcessing(false);
      }, 500);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      console.error('❌ Error en análisis con IA:', err);
      setProgress(0);
      setLoadingMessage('');
      setIsProcessing(false);
      onScan({ 
        error: 'Error al procesar la imagen',
        message: errorMessage || dictionary?.billSplitter?.receiptUploader?.analyzing || 'No se pudo analizar la factura con IA. Intenta con otra imagen o agrega los items manualmente.',
        details: errorMessage
      });
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        const base64Data = base64.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert(dictionary?.billSplitter?.receiptUploader?.pleaseSelectImage || 'Por favor selecciona una imagen');
      return;
    }

    if (file.size > MAX_RECEIPT_BYTES) {
      alert(dictionary?.billSplitter?.receiptUploader?.imageTooLarge || 'La imagen supera el máximo de 3 MB');
      return;
    }

    processImageWithAI(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setProgress(0);
    setLoadingMessage('');
    setIsProcessing(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  // Vista de webcam activa
  if (showWebcam) {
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
          <Button variant="ghost" size="icon" onClick={stopWebcam}>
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
            <Button onClick={capturePhoto} className="flex-1" size="lg">
              <Camera className="w-5 h-5 mr-2" />
              {dictionary?.billSplitter?.receiptUploader?.capturePhoto || '📸 Capturar Foto'}
            </Button>
            <Button onClick={stopWebcam} variant="outline" size="lg">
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
      
      {!preview ? (
        <>
          {mode === 'camera' && !isMobile && (
            <div className="mb-4">
              <Button
                variant="default"
                size="lg"
                onClick={startWebcam}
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
                  {progress > 0 && (
                    <div className="w-full max-w-xs mx-auto">
                      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-linear-to-r from-purple-500 via-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out relative"
                          style={{ width: `${progress}%` }}
                        >
                          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2 font-medium">{progress}%</p>
                    </div>
                  )}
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
      ) : (
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden border">
            <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
            {isProcessing && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <div className="relative mx-auto w-16 h-16">
                    <Loader2 className="w-16 h-16 animate-spin text-white" />
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-purple-400 animate-pulse" />
                  </div>
                  
                  <div>
                    <p className="font-bold text-lg">{loadingMessage}</p>
                    {progress > 0 && (
                      <div className="w-64 mx-auto mt-3">
                        <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                          <div 
                            className="bg-linear-to-r from-purple-400 via-blue-400 to-purple-400 h-2 rounded-full transition-all duration-500 ease-out relative"
                            style={{ width: `${progress}%` }}
                          >
                            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                          </div>
                        </div>
                        <p className="text-sm mt-2 font-semibold">{progress}%</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Button
            variant="outline"
            onClick={handleRemove}
            disabled={isProcessing}
            className="w-full"
          >
            {dictionary?.billSplitter?.receiptUploader?.takeAnother || 'Tomar/Subir otra foto'}
          </Button>
        </div>
      )}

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

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </Card>
  );
}
