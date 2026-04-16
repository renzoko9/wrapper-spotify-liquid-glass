import type { SpotifyTrack } from "@/core/dto/spotify.dto";

interface TrackInfoProps {
  track: SpotifyTrack | null;
}

export function TrackInfo({ track }: TrackInfoProps) {
  if (!track) {
    return (
      <div className="flex items-center gap-4 px-5 py-4">
        <div className="h-14 w-14 rounded-xl bg-white/10 flex items-center justify-center">
          <span className="text-glass-text-secondary text-xs">No track</span>
        </div>
        <div>
          <p className="text-sm text-glass-text-secondary">No se está reproduciendo</p>
        </div>
      </div>
    );
  }

  const albumArt = track.album.images[0]?.url;
  const artistNames = track.artists.map((a) => a.name).join(", ");

  return (
    <div className="flex items-center gap-4 px-5 py-4">
      {albumArt ? (
        <img
          src={albumArt}
          alt={track.album.name}
          className="h-14 w-14 rounded-xl object-cover shadow-lg"
          draggable={false}
        />
      ) : (
        <div className="h-14 w-14 rounded-xl bg-white/10" />
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-glass-text">
          {track.name}
        </p>
        <p className="truncate text-xs text-glass-text-secondary">
          {artistNames}
        </p>
      </div>
    </div>
  );
}
