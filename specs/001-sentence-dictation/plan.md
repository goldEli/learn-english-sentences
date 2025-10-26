# Implementation Plan: Sentence Dictation Management

**Branch**: `001-sentence-dictation` | **Date**: 2025-10-26 | **Spec**: [Specification](./spec.md)  
**Input**: Feature specification from `/specs/001-sentence-dictation/spec.md`

**Note**: Plan aligns with Constitution v1.0.0 and guides `/speckit.plan` execution through Phase 2.

## Summary

Launch the Learn English Sentences web app on Next.js with a typed, Tailwind-driven interface that stores learner attempts locally, enables speech-synth dictation with Cmd/Ctrl+R replay, and equips managers with CRUD controls over the sentence catalog while sustaining accessibility and offline resilience.

## Technical Context

**Language/Version**: TypeScript 5.x with Next.js (App Router)  
**Primary Dependencies**: React 18, Tailwind CSS, ESLint, Playwright  
**Storage**: Browser `localStorage` for learner progress and preferences  
**Testing**: Vitest or Jest for unit coverage; Playwright for end-to-end dictation flows  
**Target Platform**: Evergreen desktop and mobile browsers (Chromium, Firefox, WebKit)  
**Project Type**: Single Next.js web application  
**Performance Goals**: Dictation feedback < 100 ms; audio playback ready < 1 s  
**Constraints**: Offline-capable via persistent client storage; WCAG AA color contrast; no server-side persistence  
**Scale/Scope**: Individual learners with expandable sentence catalog

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Stack compliance: Next.js App Router with TypeScript `strict` (see Phase 0 setup tasks).
- [x] Tailwind alignment: Shared tokens + headless components defined in Phase 1 UI design.
- [x] Persistence plan: Versioned `les:` namespace for localStorage with migration path (Phase 1 data model).
- [x] Feedback loop: Diff highlighting, replay controls, and scoring strategy covered in Phase 1 contracts.
- [x] Accessibility commitment: Keyboard/ARIA/contrast validation built into Phase 2 implementation checklist and quickstart.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
app/
  (route groups, pages, and layout)
components/
lib/
styles/
public/
tests/
  e2e/
  unit/
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

- Next.js App Router using route groups: `app/(dictation)/practice`, `app/(dictation)/review`, `app/(admin)/sentences`.
- Shared logic in `lib/` (`diff`, `local-storage`, `speech`), reusable components under `components/`.
- Styling centralized via `styles/globals.css` and Tailwind config; tests split into `tests/unit` (Vitest) and `tests/e2e` (Playwright).

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

No violations anticipated; table remains unused.

## Phase 0 – Research

**Goals**
- Confirm SpeechSynthesis browser support strategy and Cmd/Ctrl+R shortcut parity.
- Finalize localStorage schema versioning + migration safeguards for the `les:` namespace.
- Identify diff/highlight approach suited for short sentences with punctuation sensitivity.
- Validate accessibility obligations (captioning, focus management) for audio-driven practice.

**Tasks**
1. Research SpeechSynthesis API capabilities and fallback patterns across Chromium, Firefox, WebKit.
2. Document keyboard shortcut alternatives for non-macOS platforms and discoverability guidelines.
3. Evaluate diff algorithms (character vs. word level) and pick approach balancing accuracy and performance.
4. Define localStorage schema structure, version key, and migration process.
5. Compile accessibility requirements—including captions, focus states, ARIA—for audio playback controls.

**Deliverable**: `research.md` capturing decisions, rationale, and alternatives for each topic with all open questions resolved.

## Phase 1 – Design & Contracts

**Prerequisite**: Phase 0 research complete.

**Data Model & Persistence**
- Model `Sentence`, `SentenceVersion`, `Attempt`, `UserRole` including validation rules, status transitions, and schema version metadata in `data-model.md`.
- Map `les:` localStorage structure (e.g., `les:attempts:v1`, `les:settings`) including migration strategy from prior versions.

**Contracts**
- Define REST-like endpoints or internal APIs for:
  - `GET /api/sentences` (listing for learners)
  - `POST /api/sentences`/`PATCH`/`DELETE` for manager CRUD
  - `POST /api/attempts` for persisting optional sync/export (if introduced later) noting current client-side storage
- Document playback/interaction contracts (e.g., event names, state transitions) inside `/contracts/interaction.md`.

**UX & Accessibility**
- Specify control layout for practice (play, replay, submit, diff display) and review surfaces with focus order diagrams.
- Detail keyboard shortcuts, alternative text prompts, and caption presentation referencing accessibility research.

**Outputs**
- `data-model.md`
- `/contracts/` directory (`openapi.yaml`, `interaction.md`)
- `quickstart.md` summarizing setup, testing, and manual verification steps.
- Run `.specify/scripts/bash/update-agent-context.sh codex` to register technologies in agent guidance.

## Phase 2 – Implementation Outline

**Goal**: Provide development-ready roadmap for `/speckit.tasks`.

**Areas**
1. **Project Setup**
   - Initialize Next.js app with strict TypeScript, Tailwind config, and lint/test scaffolding.
   - Create shared utility placeholders (`lib/local-storage.ts`, `lib/diff.ts`, `lib/speech.ts`).
2. **Learner Experience**
   - Build practice route with speech synthesis hook, replay controls, diff rendering, and persistence bridge.
   - Implement review route for history browsing, filtering, and playback.
3. **Manager Experience**
   - Develop sentences admin route with CRUD flow, validation messaging, version history surfacing.
4. **Shared Infrastructure**
   - Design tokens, headless UI components, error boundaries, offline messaging.
5. **Quality Gates**
   - Unit tests for diff/storage utilities, Playwright flows for practice/review/admin, accessibility linting.

Detailed tasks to be broken down in `/speckit.tasks` after Phase 1 artifacts are approved.

## Post-Design Constitution Review

- [x] Stack compliance reaffirmed: Documentation references only Next.js App Router + TypeScript strict usage.
- [x] Tailwind alignment: Data model and contracts note shared component primitives and token-driven styling.
- [x] Persistence plan: `les:state` schema, migrations, and fallback paths captured in research and data model.
- [x] Feedback loop: Interaction contract defines diff payload, replay events, and retry mechanics.
- [x] Accessibility commitment: Research and interaction contract include captions, shortcuts, aria-live messaging.
