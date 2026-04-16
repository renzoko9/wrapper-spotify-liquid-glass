import { GlassButton } from "@/ui/components/atoms/glass-button";
import { Icon } from "@/ui/components/atoms/icon";

interface WindowControlsProps {
  onClose: () => void;
  onMinimize: () => void;
}

export function WindowControls({ onClose, onMinimize }: WindowControlsProps) {
  return (
    <div className="flex items-center gap-1">
      <GlassButton variant="icon" size="sm" onClick={onMinimize} aria-label="Minimize">
        <Icon name="minimize" size={14} />
      </GlassButton>
      <GlassButton variant="icon" size="sm" onClick={onClose} aria-label="Close">
        <Icon name="close" size={14} />
      </GlassButton>
    </div>
  );
}
