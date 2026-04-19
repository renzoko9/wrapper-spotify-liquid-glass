import { useCallback, useRef, useState } from "react";

interface ProgressBarProps {
  value: number;
  max: number;
  onChange?: (value: number) => void;
}

export function ProgressBar({ value, max, onChange }: ProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const progress = max > 0 ? (value / max) * 100 : 0;

  const handleInteraction = useCallback(
    (clientX: number) => {
      if (!barRef.current || !onChange) return;
      const rect = barRef.current.getBoundingClientRect();
      const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      onChange(Math.round(percent * max));
    },
    [max, onChange],
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      handleInteraction(e.clientX);

      const handleMouseMove = (e: MouseEvent) => handleInteraction(e.clientX);
      const handleMouseUp = () => {
        setIsDragging(false);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [handleInteraction],
  );

  return (
    <div
      ref={barRef}
      className="group relative h-[5px] w-full cursor-pointer rounded-full bg-white/[0.08]"
      onMouseDown={handleMouseDown}
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-white/90 to-white/75 transition-[width] duration-100 group-hover:from-glass-accent group-hover:to-glass-accent/80"
        style={{ width: `${progress}%` }}
      />
      <div
        className={`absolute top-1/2 h-[10px] w-[10px] rounded-full bg-white shadow-[0_1px_6px_1px_rgba(0,0,0,0.3)] transition-all duration-150 ${isDragging ? "opacity-100 scale-110" : "opacity-0 group-hover:opacity-100"}`}
        style={{ left: `${progress}%`, transform: `translate(-50%, -50%)` }}
      />
    </div>
  );
}
