interface ProgressBarProps {
  progress: number;
  /** Sobre la foto se usan colores claros */
  onImage?: boolean;
}

export default function ProgressBar({ progress, onImage = false }: ProgressBarProps) {
  return (
    <div className="w-full max-w-xs mx-auto mt-3">
      <div className={`w-full rounded-full h-3 overflow-hidden ${onImage ? 'bg-white/20' : 'bg-muted'}`}>
        <div
          className="bg-linear-to-r from-purple-500 via-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className={`text-sm mt-2 font-medium ${onImage ? '' : 'text-muted-foreground'}`}>{progress}%</p>
    </div>
  );
}
