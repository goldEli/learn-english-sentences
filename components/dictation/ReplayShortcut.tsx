"use client";

import { useEffect } from "react";
import { Button } from "../ui/Button";
import { useAriaAnnouncer } from "../../lib/a11y";
import { isReplayShortcut, isRetryShortcut, preventsBrowserRefresh } from "../../lib/keyboard";

interface ReplayShortcutProps {
  onReplay: () => void;
  onRetry: () => void;
}

export function ReplayShortcut({ onReplay, onRetry }: ReplayShortcutProps) {
  const announce = useAriaAnnouncer("polite");

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (preventsBrowserRefresh(event)) {
        onReplay();
        announce("Replay started");
      } else if (isRetryShortcut(event)) {
        event.preventDefault();
        onRetry();
        announce("Retry in progress");
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [announce, onReplay, onRetry]);

  return (
    <div className="flex items-center gap-3 text-sm text-slate-300">
      <Button
        variant="ghost"
        onClick={() => {
          onReplay();
          announce("Replay started");
        }}
        aria-keyshortcuts="Meta+R Control+R"
        aria-label="Replay sentence (Cmd+R on macOS, Ctrl+R on Windows)"
      >
        Replay ↻
      </Button>
      <span aria-hidden className="text-xs uppercase tracking-[0.3em] text-slate-500">
        Cmd+R / Ctrl+R to replay • Shift+Enter to retry
      </span>
    </div>
  );
}
