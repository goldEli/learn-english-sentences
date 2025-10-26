export const MAC_REPLAY_COMBO = "Meta+KeyR";
export const WIN_REPLAY_COMBO = "Control+KeyR";
export const RETRY_COMBO = "Shift+Enter";

export type ShortcutHandler = (event: KeyboardEvent) => void;

export function isReplayShortcut(event: KeyboardEvent): boolean {
  const code = `${event.metaKey ? "Meta+" : event.ctrlKey ? "Control+" : ""}${event.code}`;
  return code === MAC_REPLAY_COMBO || code === WIN_REPLAY_COMBO;
}

export function preventsBrowserRefresh(event: KeyboardEvent): boolean {
  if (isReplayShortcut(event)) {
    event.preventDefault();
    return true;
  }
  return false;
}

export function isRetryShortcut(event: KeyboardEvent): boolean {
  return event.shiftKey && event.key === "Enter";
}
