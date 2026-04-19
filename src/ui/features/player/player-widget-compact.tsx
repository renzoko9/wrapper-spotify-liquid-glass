import type { SpotifyPlaybackState } from "@/core/dto/spotify.dto";
import { Icon } from "@/ui/components/atoms/icon";
import { ProgressBar } from "@/ui/components/atoms/progress-bar";

interface PlayerWidgetCompactProps {
  playbackState: SpotifyPlaybackState;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffleToggle?: () => void;
  onRepeatToggle: () => void;
  onVolumeChange: (volume: number) => void;
  onSeek: (positionMs: number) => void;
}

function formatTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function PlayerWidgetCompact({
  playbackState,
  onPlayPause,
  onNext,
  onPrevious,
  onRepeatToggle,
  onVolumeChange,
  onSeek,
}: PlayerWidgetCompactProps) {
  const { item, is_playing, progress_ms, repeat_state, device } = playbackState;
  const durationMs = item?.duration_ms ?? 0;
  const currentMs = progress_ms ?? 0;
  const albumArt = item?.album.images[0]?.url;
  const artistNames = item?.artists.map((a) => a.name).join(", ") ?? "";
  const volume = device.volume_percent ?? 50;
  const repeatIcon = repeat_state === "track" ? "repeat-one" : "repeat-off";

  return (
    <div className="flex h-full flex-col">
      {/* Album + track info */}
      <div className="flex items-center gap-3 px-4 pb-3">
        {albumArt ? (
          <img
            src={albumArt}
            alt={item?.album.name}
            className="h-[72px] w-[72px] rounded-xl object-cover shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
            draggable={false}
          />
        ) : (
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-xl bg-white/5">
            <Icon name="spotify" size={28} className="text-white/20" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-md font-semibold text-[#ffffffe8]">
            {item?.name ?? "Sin reproducir"}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-[#ffffffa0]">
            {artistNames}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-1 px-4 pt-4 pb-2">
        <ProgressBar value={currentMs} max={durationMs} onChange={onSeek} />
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-[#ffffff60]">
            {formatTime(currentMs)}
          </span>
          <span className="text-[12px] text-[#ffffff60]">
            {formatTime(durationMs)}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-4 pt-1 pb-3">
        <div className="group relative">
          <button
            onClick={() => onVolumeChange(volume === 0 ? 50 : 0)}
            className="cursor-pointer text-[#ffffff70] transition-colors hover:text-[#ffffffd0] pt-1"
          >
            <Icon name={volume === 0 ? "volume-off" : "volume"} size={20} />
          </button>

          <div className="pointer-events-none absolute top-1/2 left-full z-30 w-[140px] -translate-x-1 -translate-y-1/2 pl-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100">
            <div className="glass-pill rounded-full px-3 py-3">
              <ProgressBar
                value={volume}
                max={100}
                onChange={onVolumeChange}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onPrevious}
            className="cursor-pointer text-[#ffffffe8] transition-all hover:scale-110 active:scale-95 pt-1"
          >
            <Icon name="skip-previous" size={24} />
          </button>
          <button
            onClick={onPlayPause}
            className="glass-pill flex h-10 w-10 cursor-pointer items-center justify-center rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all hover:scale-105 active:scale-95"
          >
            <Icon name={is_playing ? "pause" : "play"} size={24} />
          </button>
          <button
            onClick={onNext}
            className="cursor-pointer text-[#ffffffe8] transition-all hover:scale-110 active:scale-95 pt-1"
          >
            <Icon name="skip-next" size={24} />
          </button>
        </div>

        <button
          onClick={onRepeatToggle}
          className={`cursor-pointer transition-colors pt-1 ${repeat_state !== "off" ? "text-glass-accent" : "text-[#ffffff50] hover:text-[#ffffffd0]"}`}
        >
          <Icon name={repeatIcon} size={20} />
        </button>
      </div>
    </div>
  );
}
