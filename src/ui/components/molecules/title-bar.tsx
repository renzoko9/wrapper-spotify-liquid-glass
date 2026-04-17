import { useCallback } from "react";
import { WindowControls } from "@/ui/components/molecules/window-controls";
import type { Window as TauriWindow } from "@tauri-apps/api/window";

let tauriWindow: TauriWindow | null = null;

import("@tauri-apps/api/window")
  .then(({ getCurrentWindow }) => {
    tauriWindow = getCurrentWindow();
  })
  .catch(() => {
    // Not in Tauri environment
  });

export function TitleBar() {
  const handleDrag = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    tauriWindow?.startDragging();
  }, []);

  return (
    <div
      className="relative z-20 flex items-center justify-between px-5 py-3 cursor-grab active:cursor-grabbing"
      onMouseDown={handleDrag}
    >
      <span className="text-[10px] font-semibold tracking-[1.5px] text-white/45 uppercase pointer-events-none">
        Spotify Glass
      </span>
      <WindowControls
        onMinimize={() => tauriWindow?.minimize()}
        onClose={() => tauriWindow?.close()}
      />
    </div>
  );
}
