import { GlassButton } from "@/ui/components/atoms/glass-button";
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
    <div className="flex items-center justify-center gap-2 px-5">
      <GlassButton
        variant="icon"
        size="sm"
        active={shuffleState}
        onClick={onShuffleToggle}
        aria-label="Shuffle"
      >
        <Icon name="shuffle" size={18} />
      </GlassButton>

      <GlassButton
        variant="icon"
        size="md"
        onClick={onPrevious}
        aria-label="Previous"
      >
        <Icon name="skip-previous" size={22} />
      </GlassButton>

      <GlassButton
        variant="primary"
        size="lg"
        onClick={onPlayPause}
        className="rounded-full"
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        <Icon name={isPlaying ? "pause" : "play"} size={28} />
      </GlassButton>

      <GlassButton
        variant="icon"
        size="md"
        onClick={onNext}
        aria-label="Next"
      >
        <Icon name="skip-next" size={22} />
      </GlassButton>

      <GlassButton
        variant="icon"
        size="sm"
        active={repeatState !== "off"}
        onClick={onRepeatToggle}
        aria-label="Repeat"
      >
        <Icon name={repeatIcon} size={18} />
      </GlassButton>
    </div>
  );
}
