import { useCallback, useEffect } from "react";
import { useAuthStore } from "@/core/store/auth.store";
import SpotifyAuthService from "@/core/services/spotify-auth.service";
import { LoginScreen } from "@/ui/features/login/login-screen";
import { PlayerScreen } from "@/ui/features/player/player-screen";
import type { Window as TauriWindow } from "@tauri-apps/api/window";

let tauriWindow: TauriWindow | null = null;

import("@tauri-apps/api/window")
  .then(({ getCurrentWindow }) => {
    tauriWindow = getCurrentWindow();
  })
  .catch(() => {
    // Not in Tauri environment
  });

export function App() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setAuthenticated = useAuthStore((s) => s.setAuthenticated);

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

  const handleDrag = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    tauriWindow?.startDragging();
  }, []);

  return (
    <div className="h-full w-full p-2">
      <div className="glass-panel relative flex h-full w-full flex-col rounded-3xl">
        {/* Title bar — drag to move */}
        <div
          className="relative z-20 flex items-center justify-between px-5 py-3 cursor-grab active:cursor-grabbing"
          onMouseDown={handleDrag}
        >
          <span className="text-[10px] font-semibold tracking-[1.5px] text-white/45 uppercase pointer-events-none">
            Spotify Glass
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => tauriWindow?.minimize()}
              className="h-[10px] w-[10px] rounded-full bg-white/10 border border-white/[0.08] transition-colors hover:bg-yellow-500/80"
              onMouseDown={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => tauriWindow?.close()}
              className="h-[10px] w-[10px] rounded-full bg-white/10 border border-white/[0.08] transition-colors hover:bg-red-500/80"
              onMouseDown={(e) => e.stopPropagation()}
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1 py-4 overflow-hidden">
          {isAuthenticated ? (
            <PlayerScreen />
          ) : (
            <LoginScreen onLogin={handleLogin} />
          )}
        </div>
      </div>
    </div>
  );
}
