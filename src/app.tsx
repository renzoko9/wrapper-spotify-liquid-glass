import { useCallback, useEffect } from "react";
import { useAuthStore } from "@/core/store/auth.store";
import SpotifyAuthService from "@/core/services/spotify-auth.service";
import { LoginScreen } from "@/ui/features/login/login-screen";
import { PlayerScreen } from "@/ui/features/player/player-screen";
import { TitleBar } from "@/ui/components/molecules/title-bar";
import { usePlaybackState } from "@/ui/hooks";

export function App() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setAuthenticated = useAuthStore((s) => s.setAuthenticated);
  const { data: playbackState } = usePlaybackState();
  const albumArt = playbackState?.item?.album.images[0]?.url;

  useEffect(() => {
    const url = new URL(window.location.href);
    const code = url.searchParams.get("code");

    if (code) {
      SpotifyAuthService.exchangeCode(code).then(() => {
        setAuthenticated(true);
        window.history.replaceState({}, "", "/");
      });
    } else if (
      SpotifyAuthService.getAccessToken() &&
      !SpotifyAuthService.isTokenExpired()
    ) {
      setAuthenticated(true);
    }
  }, [setAuthenticated]);

  const handleLogin = useCallback(async () => {
    const authUrl = await SpotifyAuthService.getAuthUrl();
    window.location.href = authUrl;
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col">
      <TitleBar />

      {/* Album art blurred background — covers entire window */}
      {albumArt && (
        <div
          className="album-bg"
          style={{ backgroundImage: `url(${albumArt})` }}
        />
      )}

      <div className="relative z-10 flex-1 py-4 px-2 overflow-hidden">
        {isAuthenticated ? (
          <PlayerScreen />
        ) : (
          <LoginScreen onLogin={handleLogin} />
        )}
      </div>
    </div>
  );
}
