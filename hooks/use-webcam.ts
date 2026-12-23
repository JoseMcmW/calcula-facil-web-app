'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/types/dictionary';

/** Abre la webcam y captura una foto como archivo JPEG */
export function useWebcam(onPhoto: (file: File) => void, dictionary?: Dictionary) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const texts = dictionary?.billSplitter?.receiptUploader;

  // El <video> aparece después de abrir el stream; al cambiar o desmontar se apaga la cámara
  useEffect(() => {
    if (!stream) return;
    const video = videoRef.current;
    if (video) {
      video.srcObject = stream;
      video.play().catch((error) => console.error('Error reproduciendo video:', error));
    }
    return () => stream.getTracks().forEach((track) => track.stop());
  }, [stream]);

  const open = async () => {
    try {
      setStream(
        await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1920 }, height: { ideal: 1080 } },
        })
      );
    } catch (error) {
      console.error('Error accediendo a la cámara:', error);
      alert(texts?.cameraAccessError);
    }
  };

  const close = () => setStream(null);

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return alert(texts?.cameraNotReady);
    if (video.videoWidth === 0 || video.videoHeight === 0) return alert(texts?.cameraStillLoading);

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (!context) return alert(texts?.processingError);

    context.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) return alert(texts?.captureError);
        close();
        onPhoto(new File([blob], 'webcam-photo.jpg', { type: 'image/jpeg' }));
      },
      'image/jpeg',
      0.95
    );
  };

  return { isOpen: stream !== null, videoRef, canvasRef, open, close, capture };
}
