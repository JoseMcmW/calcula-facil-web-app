'use client';

import { Card } from '@/components/ui/card';
import type { Dictionary } from '@/types/dictionary';

export type StartMode = 'none' | 'manual' | 'camera' | 'upload';

interface StartModeSelectorProps {
  onSelect: (mode: Exclude<StartMode, 'none'>) => void;
  dictionary?: Dictionary;
}

export default function StartModeSelector({ onSelect, dictionary }: StartModeSelectorProps) {
  return (
          <Card className="p-4 sm:p-8 max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">👋 {dictionary?.billSplitter?.welcome?.title}</h2>
              <p className="text-muted-foreground">
                {dictionary?.billSplitter?.welcome?.subtitle}
              </p>
            </div>
            
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {/* Opción 1: Manual */}
              <button
                onClick={() => onSelect('manual')}
                className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-all p-6 text-center bg-linear-to-br from-background to-muted/20 hover:scale-105"
              >
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-3xl">✏️</span>
                  </div>
                  <h3 className="font-semibold text-lg">{dictionary?.billSplitter?.welcome?.manual}</h3>
                  <p className="text-sm text-muted-foreground">
                    {dictionary?.billSplitter?.welcome?.manualDesc}
                  </p>
                </div>
              </button>

              {/* Opción 2: Cámara */}
              <button
                onClick={() => onSelect('camera')}
                className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-all p-6 text-center bg-linear-to-br from-background to-muted/20 hover:scale-105"
              >
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-3xl">📸</span>
                  </div>
                  <h3 className="font-semibold text-lg">{dictionary?.billSplitter?.welcome?.camera}</h3>
                  <p className="text-sm text-muted-foreground">
                    {dictionary?.billSplitter?.welcome?.cameraDesc}
                  </p>
                </div>
              </button>

              {/* Opción 3: Adjuntar */}
              <button
                onClick={() => onSelect('upload')}
                className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-all p-6 text-center bg-linear-to-br from-background to-muted/20 hover:scale-105"
              >
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-3xl">📄</span>
                  </div>
                  <h3 className="font-semibold text-lg">{dictionary?.billSplitter?.welcome?.upload}</h3>
                  <p className="text-sm text-muted-foreground">
                    {dictionary?.billSplitter?.welcome?.uploadDesc}
                  </p>
                </div>
              </button>
            </div>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              <p>💡 {dictionary?.billSplitter?.welcome?.tip}</p>
            </div>
          </Card>
  );
}
