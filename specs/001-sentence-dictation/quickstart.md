# Quickstart – Sentence Dictation Management

## Prerequisites
- Node.js 20.x and npm 10.x installed locally.
- Modern desktop browser (Chromium, Firefox, or WebKit) with speech synthesis enabled.
- Audio output device for manual verification.

## Installation & Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Generate Tailwind CSS types (optional but recommended):
   ```bash
   npm run lint
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Visit `http://localhost:3000` in a supported browser.

## Smoke Test Checklist
1. **Practice route (`/practice`)**
   - Ensure sentence text displays immediately with replay button and guidance banner.
   - Press Cmd+R (macOS) or Ctrl+R (Windows/Linux) and confirm the page does not refresh while audio restarts.
   - Toggle browser speech synthesis off (or deny permission) and verify the audio fallback banner appears.
   - Submit an imperfect transcription and verify inline diff highlighting, aria announcements, and accuracy metric update in the summary card.
   - Refresh the page to confirm the most recent attempt persists in `AttemptSummary`.
2. **Review route (`/review`)**
   - Confirm historical attempts load after refresh.
   - Filter by accuracy threshold and replay stored audio.
3. **Sentence management (`/admin/sentences`)**
   - Create, edit, archive, and restore sample sentences.
   - Observe version history updates after edits.

## Testing Commands
- Unit tests for utilities: `npm test`
- End-to-end dictation flow: `npm run test:e2e`
- Accessibility sweep (axe via Playwright): `npm run test:e2e -- --project=accessibility`

_Status_: Commands queued for execution after dependencies are installed (`node_modules` not vendored in repo).

## Manual Validation
- Run Lighthouse or axe audit and capture zero critical accessibility violations.
- Toggle browser offline mode to ensure transcript fallback appears.
- Check `localStorage` for `les:state` key containing attempts and sentence metadata.
- Clear the `les:state` entry in DevTools and confirm the app reseeds defaults on next load.

## Troubleshooting
- **Speech synthesis unavailable**: Verify browser permissions and that at least one English voice is installed; fall back to transcript mode if disabled.
- **Shortcut triggers page reload**: Confirm keyboard listener is active and focus is within practice route; retry after refreshing application state.
- **Storage quota exceeded**: Export attempts first, remove `les:state` from Application → Storage, reload to reseed defaults, and re-import if needed.
