# Interaction Contracts – Dictation & Playback

## Practice View State Machine

- **Idle** → awaiting learner action.
  - Event: `PLAY_REQUESTED` → transition to **Playing**.
  - Event: `LOAD_SENTENCE` → stays **Idle** with updated prompt.
- **Playing** → audio output active.
  - Event: `PLAYBACK_ENDED` → → **AwaitingInput**.
  - Event: `PLAYBACK_ERROR` → announce via `aria-live`, display toast, revert to **Idle** with transcript fallback.
  - Event: `REPLAY` (button or shortcut) → restart audio, remain **Playing**.
- **AwaitingInput** → learner typing.
  - Event: `SUBMIT_ATTEMPT` → run diff, transition to **Reviewing**.
  - Event: `REPLAY` → return to **Playing** without clearing input.
- **Reviewing** → diff + score shown.
  - Event: `RETRY` → clear transcript, go to **AwaitingInput**.
  - Event: `NEXT_SENTENCE` → reset to **Idle** with new prompt.

## Keyboard Shortcuts

| Action | macOS | Windows/Linux | Accessibility |
|--------|-------|----------------|----------------|
| Replay sentence | `Meta+R` | `Control+R` | Button exposes `aria-keyshortcuts="Meta+R Control+R"`; keydown handler prevents browser refresh when focus inside practice view. |
| Submit attempt | `Enter` | `Enter` | Works when focus on textarea; screen reader announcement `Attempt submitted` via `aria-live`. |
| Retry sentence | `Shift+Enter` | `Shift+Enter` | Clears transcript and replays audio automatically. |

## Audio Feedback Messaging

- `aria-live="polite"` region announces:
  - `"Playing sentence..."` on playback start.
  - `"Playback finished"` on completion.
  - `"Audio unavailable, displaying text prompt"` on errors or missing support.
- Toast notifications mirror the announcements for sighted users.

## Diff Payload Contract

```ts
type DiffSegment =
  | { type: 'equal'; value: string }
  | { type: 'insert'; value: string }
  | { type: 'delete'; value: string }
  | { type: 'replace'; value: string; suggestion: string };
```

- `suggestion` present only when learner substitution differs from canonical word.
- Rendering pipeline maps `type` to Tailwind utility classes ensuring WCAG AA contrast.

## Error Handling

- Speech synthesis failures trigger fallback text and optional re-selection of voices.
- LocalStorage write failures prompt user to enable storage; diff still displayed using in-memory state.
- Conflicting sentence edits resolved via latest timestamp; UI surfaces non-blocking banner requesting refresh.
