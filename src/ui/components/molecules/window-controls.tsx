interface WindowControlsProps {
  onMinimize: () => void;
  onClose: () => void;
}

export function WindowControls({ onMinimize, onClose }: WindowControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onMinimize}
        className="h-[10px] w-[10px] rounded-full bg-white/10 border border-white/[0.08] transition-colors hover:bg-yellow-500/80"
        onMouseDown={(e) => e.stopPropagation()}
      />
      <button
        onClick={onClose}
        className="h-[10px] w-[10px] rounded-full bg-white/10 border border-white/[0.08] transition-colors hover:bg-red-500/80"
        onMouseDown={(e) => e.stopPropagation()}
      />
    </div>
  );
}
