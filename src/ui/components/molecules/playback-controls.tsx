import { Icon } from "@/ui/components/atoms/icon";

interface PlaybackControlsProps {
  isPlaying: boolean;
  shuffleState: boolean;
  repeatState: "off" | "track" | "context";
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffleToggle: () => void;
  onRepeatToggle: () => void;
}

export function PlaybackControls({
  isPlaying,
  shuffleState,
  repeatState,
  onPlayPause,
  onNext,
  onPrevious,
  onShuffleToggle,
  onRepeatToggle,
}: PlaybackControlsProps) {
  const repeatIcon = repeatState === "track" ? "repeat-one" : "repeat-off";

  return (
    <div className="relative z-10 flex items-center justify-between px-7 py-1">
      <button
        onClick={onShuffleToggle}
        className={`transition-all duration-200 ${shuffleState ? "text-glass-accent" : "text-[#ffffff50] hover:text-[#ffffffd0]"}`}
      >
        <Icon name="shuffle" size={18} />
      </button>

      <button
        onClick={onPrevious}
        className="text-[#ffffffe8] transition-all duration-200 hover:scale-110 active:scale-95"
      >
        <Icon name="skip-previous" size={24} />
      </button>

      <button
        onClick={onPlayPause}
        className="glass-pill flex h-14 w-14 items-center justify-center rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <Icon name={isPlaying ? "pause" : "play"} size={28} />
      </button>

      <button
        onClick={onNext}
        className="text-[#ffffffe8] transition-all duration-200 hover:scale-110 active:scale-95"
      >
        <Icon name="skip-next" size={24} />
      </button>

      <button
        onClick={onRepeatToggle}
        className={`transition-all duration-200 ${repeatState !== "off" ? "text-glass-accent" : "text-[#ffffff50] hover:text-[#ffffffd0]"}`}
      >
        <Icon name={repeatIcon} size={18} />
      </button>
    </div>
  );
}
