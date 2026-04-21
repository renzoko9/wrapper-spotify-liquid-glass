import { useCallback } from "react";
import { WindowControls } from "@/ui/components/molecules/window-controls";
import { Icon } from "@/ui/components/atoms/icon";
import { useUiStore } from "@/core/store/ui.store";
import type { Window as TauriWindow } from "@tauri-apps/api/window";

let tauriWindow: TauriWindow | null = null;
let LogicalSizeCtor:
  | typeof import("@tauri-apps/api/window").LogicalSize
  | null = null;

import("@tauri-apps/api/window")
  .then(({ getCurrentWindow, LogicalSize }) => {
    tauriWindow = getCurrentWindow();
    LogicalSizeCtor = LogicalSize;
  })
  .catch(() => {
    // Not in Tauri environment
  });

const FULL_SIZE = { width: 380, height: 640 };
const COMPACT_SIZE = { width: 360, height: 250 };

export function TitleBar() {
  const compactMode = useUiStore((s) => s.compactMode);
  const toggleCompactMode = useUiStore((s) => s.toggleCompactMode);

  const handleDrag = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    tauriWindow?.startDragging();
  }, []);

  const handleToggle = useCallback(async () => {
    toggleCompactMode();
    const next = !compactMode;
    const target = next ? COMPACT_SIZE : FULL_SIZE;
    if (tauriWindow && LogicalSizeCtor) {
      await tauriWindow.setSize(
        new LogicalSizeCtor(target.width, target.height),
      );
    }
  }, [compactMode, toggleCompactMode]);

  return (
    <div
      className="relative z-20 flex items-center justify-between px-5 py-3 cursor-grab active:cursor-grabbing"
      onMouseDown={handleDrag}
    >
      <span className="text-[10px] font-semibold tracking-[1.5px] text-white/45 uppercase pointer-events-none">
        Spotify Glass
      </span>
      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          onMouseDown={(e) => e.stopPropagation()}
          className="cursor-pointer text-white/45 transition-colors hover:text-white/80"
          aria-label={compactMode ? "Expandir" : "Compactar"}
        >
          <Icon
            name={compactMode ? "arrows-maximize" : "arrows-minimize"}
            size={13}
          />
        </button>
        <WindowControls
          onMinimize={() => tauriWindow?.minimize()}
          onClose={() => tauriWindow?.close()}
        />
      </div>
    </div>
  );
}
