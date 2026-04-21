import { useCallback, useEffect, useState } from "react";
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
  const [isHovering, setIsHovering] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const showTitleBar = isHovering || isPressing;

  useEffect(() => {
    const handleUp = () => setIsPressing(false);
    const handleBlur = () => {
      setIsPressing(false);
      setIsHovering(false);
    };
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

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
    <div
      className="group/window relative flex h-full w-full flex-col"
      data-show={showTitleBar || undefined}
      onPointerEnter={() => setIsHovering(true)}
      onPointerLeave={() => setIsHovering(false)}
      onMouseDown={() => setIsPressing(true)}
    >
      <div
        className="absolute inset-x-0 top-0 z-20 -translate-y-full opacity-0 transition-all duration-300 ease-out group-data-[show]/window:translate-y-0 group-data-[show]/window:opacity-100"
      >
        <TitleBar />
      </div>

      {/* Album art blurred background — covers entire window */}
      {albumArt && (
        <div
          className="album-bg"
          style={{ backgroundImage: `url(${albumArt})` }}
        />
      )}

      <div className="relative z-10 flex-1 pt-8 pb-4 px-2 overflow-hidden transition-[padding] duration-300 ease-out group-data-[show]/window:pt-12">
        {isAuthenticated ? (
          <PlayerScreen />
        ) : (
          <LoginScreen onLogin={handleLogin} />
        )}
      </div>
    </div>
  );
}
