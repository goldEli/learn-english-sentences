# Research Findings – Sentence Dictation Management

## Speech Synthesis Support & Fallbacks
- **Decision**: Use the browser `speechSynthesis` API with per-sentence voice selection (defaulting to the first English voice) and provide a transcript-first fallback when synthesis is unavailable or denied.
- **Rationale**: All target evergreen browsers expose the Speech Synthesis API; selecting an English voice ensures consistent pronunciation, while the transcript fallback satisfies accessibility and offline constraints.
- **Alternatives considered**: Pre-rendered audio files (`public/audio`) (adds asset management overhead); third-party TTS services (breaks offline requirement); skipping audio entirely (fails core learning loop).

## Replay Shortcut & Keyboard Parity
- **Decision**: Bind replay to Cmd+R on macOS and Ctrl+R on Windows/Linux while preventing browser refresh inside the practice view; also expose a visible button with `aria-keyshortcuts`.
- **Rationale**: Users expect platform-specific modifier keys; intercepting the keydown event with `preventDefault()` avoids unwanted page reloads, and `aria-keyshortcuts="Meta+R"` (or `Control+R`) communicates the shortcut to assistive tech.
- **Alternatives considered**: Using Spacebar or Enter for replay (conflicts with form submission); custom key (e.g., `R`) without modifiers (risk of accidental triggers); disabling shortcut entirely (contradicts feature request).

## Diff & Highlight Strategy
- **Decision**: Implement a word-level diff with punctuation sensitivity using a lightweight dynamic programming algorithm that degrades to character-level comparisons for short tokens (<3 chars).
- **Rationale**: Word-level insight matches learner expectations and keeps performance high for short sentences; DP ensures deterministic output and allows us to mark insertions, deletions, substitutions distinctly.
- **Alternatives considered**: External `diff` library (adds dependency weight); character-only diff (overly noisy for longer sentences); fuzzy comparison via Levenshtein score alone (lacks location context).

## LocalStorage Schema & Migrations
- **Decision**: Store feature data under a root key `les:state` containing `{ version: 1, attempts: Attempt[], sentences: SentenceVersionRef[] }` with per-attempt IDs and maintain a migration registry in `lib/local-storage.ts`.
- **Rationale**: Single namespaced payload simplifies atomic updates and migration handling; explicit versioning enables future structural changes without breaking existing learners.
- **Alternatives considered**: Multiple keys per entity (risk of drift, harder migrations); IndexedDB (unnecessary complexity for current scope); server sync (violates offline-first constraint).

## Accessibility & Audio UX
- **Decision**: Provide captioned text alongside audio, maintain focus on primary controls, and surface status messages via `aria-live` regions for playback/migration events.
- **Rationale**: Users with auditory impairments or muted devices can still practice; announcing playback states meets WCAG guidelines, and focus management supports keyboard-only learners.
- **Alternatives considered**: Relying solely on audio (excludes some learners); modal dialogs for feedback (breaks flow); omitting status updates (screen reader users miss state changes).
