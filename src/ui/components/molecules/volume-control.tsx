import { GlassButton } from "@/ui/components/atoms/glass-button";
import { Icon } from "@/ui/components/atoms/icon";
import { ProgressBar } from "@/ui/components/atoms/progress-bar";

interface VolumeControlProps {
  volume: number;
  onVolumeChange: (volume: number) => void;
}

export function VolumeControl({ volume, onVolumeChange }: VolumeControlProps) {
  const isMuted = volume === 0;

  const handleToggleMute = () => {
    onVolumeChange(isMuted ? 50 : 0);
  };

  return (
    <div className="flex items-center gap-2 px-5">
      <GlassButton
        variant="icon"
        size="sm"
        onClick={handleToggleMute}
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        <Icon name={isMuted ? "volume-off" : "volume"} size={16} />
      </GlassButton>
      <div className="flex-1">
        <ProgressBar value={volume} max={100} onChange={onVolumeChange} />
      </div>
    </div>
  );
}
