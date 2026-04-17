import { Icon } from "@/ui/components/atoms/icon";
import { ProgressBar } from "@/ui/components/atoms/progress-bar";

interface VolumeControlProps {
  volume: number;
  onVolumeChange: (volume: number) => void;
}

export function VolumeControl({ volume, onVolumeChange }: VolumeControlProps) {
  return (
    <div className="relative z-10 flex items-center gap-[10px] px-7 pb-5 pt-1">
      <button
        onClick={() => onVolumeChange(volume === 0 ? 50 : 0)}
        className="text-[#ffffff60] transition-colors hover:text-[#ffffffd0]"
      >
        <Icon name={volume === 0 ? "volume-off" : "volume"} size={15} />
      </button>
      <div className="flex-1">
        <ProgressBar value={volume} max={100} onChange={onVolumeChange} />
      </div>
    </div>
  );
}
