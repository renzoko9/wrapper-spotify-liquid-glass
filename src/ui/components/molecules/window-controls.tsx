interface WindowControlsProps {
  onMinimize: () => void;
  onClose: () => void;
}

export function WindowControls({ onMinimize, onClose }: WindowControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onMinimize}
        onMouseDown={(e) => e.stopPropagation()}
        className="group/btn relative flex h-[12px] w-[12px] cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-white/10 transition-colors hover:bg-yellow-400/90 active:scale-90"
        aria-label="Minimizar"
      >
        <span className="pointer-events-none opacity-0 transition-opacity group-hover/btn:opacity-100">
          <svg width="6" height="1.5" viewBox="0 0 6 1.5" fill="none">
            <rect x="0" y="0" width="6" height="1.5" rx="0.75" fill="currentColor" className="text-yellow-900/70" />
          </svg>
        </span>
      </button>

      <button
        onClick={onClose}
        onMouseDown={(e) => e.stopPropagation()}
        className="group/btn relative flex h-[12px] w-[12px] cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-white/10 transition-colors hover:bg-red-500/90 active:scale-90"
        aria-label="Cerrar"
      >
        <span className="pointer-events-none opacity-0 transition-opacity group-hover/btn:opacity-100">
          <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
            <path d="M1 1l4 4M5 1L1 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="text-red-900/80" />
          </svg>
        </span>
      </button>
    </div>
  );
}
