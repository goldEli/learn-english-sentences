# Tasks: Sentence Dictation Management

**Input**: Design documents from `/specs/001-sentence-dictation/`  
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Unit coverage via Vitest; Playwright flows for dictation, review, and admin (per constitution feedback loop + accessibility gates).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline tooling.

- [x] T001 Scaffold Next.js App Router project with TypeScript strict mode in `package.json`
- [x] T002 Configure Tailwind CSS tokens and base layers in `tailwind.config.ts`
- [x] T003 Add global styles and reset classes aligned with design tokens in `styles/globals.css`
- [x] T004 Set up ESLint + Prettier with repository rules in `eslint.config.mjs`
- [x] T005 Configure Vitest and Playwright runners in `vitest.config.ts` and `playwright.config.ts`

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core utilities and shared components required before user story work.

- [x] T006 Create shared domain types for sentences, attempts, and diff segments in `lib/types.ts`
- [x] T007 Implement versioned localStorage adapter with guards in `lib/local-storage.ts`
- [x] T008 [P] Author unit tests covering load/save/migration paths in `tests/unit/local-storage.spec.ts`
- [x] T009 Implement word-level diff utility with punctuation sensitivity in `lib/diff.ts`
- [x] T010 [P] Write unit tests for diff scenarios (insert/delete/replace) in `tests/unit/diff.spec.ts`
- [x] T011 Create speech synthesis hook with fallback detection in `lib/useSpeechSynthesis.ts`
- [x] T012 [P] Build headless UI primitives (Button, Panel, Toast) with Tailwind variants in `components/ui/`
- [x] T013 Establish accessibility helpers (`aria-live`, focus traps) in `lib/a11y.ts`
- [x] T014 Seed shared constants for keyboard shortcuts and key mapping in `lib/keyboard.ts`

**Checkpoint**: Sentences can be diffed, stored, and played back at utility level with tests passing.

## Phase 3: User Story 1 – Guided Dictation Session (Priority: P1) 🎯 MVP

**Goal**: Learner practices sentences with speech playback, Cmd/Ctrl+R replay, diff highlighting, and persistence.

**Independent Test**: Launch `/practice`, replay audio via button and shortcut, submit transcription, observe inline highlights, reload to confirm attempt persists.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

- [x] T015 [P] [US1] Record Playwright flow for practice journey in `tests/e2e/practice.spec.ts`

### Implementation for User Story 1

- [x] T016 [US1] Create practice route layout and loader in `app/(dictation)/practice/page.tsx`
- [x] T017 [P] [US1] Implement `PracticeSession` component integrating speech hook and local storage in `components/dictation/PracticeSession.tsx`
- [x] T018 [P] [US1] Render diff highlights using utility output in `components/dictation/DiffView.tsx`
- [x] T019 [US1] Wire Cmd/Ctrl+R keyboard shortcut handling with aria announcements in `components/dictation/ReplayShortcut.tsx`
- [x] T020 [US1] Persist attempts via adapter and surface accuracy summary in `lib/local-storage.ts` and `components/dictation/AttemptSummary.tsx`
- [x] T021 [US1] Add error and offline fallback states for missing audio in `components/dictation/ErrorFallback.tsx`
- [x] T022 [US1] Document manual QA for practice flow updates in `specs/001-sentence-dictation/quickstart.md`

**Checkpoint**: Practice flow fully functional with persistence and accessibility guardrails.

## Phase 4: User Story 2 – Manage Sentence Library (Priority: P2)

**Goal**: Managers perform CRUD with version tracking and validation on sentence catalog.

**Independent Test**: Navigate to `/admin/sentences`, create/edit/archive sentences, observe version history and learner-facing updates without manual data edits.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [x] T023 [P] [US2] Add Playwright coverage for sentence CRUD lifecycle in `tests/e2e/admin-sentences.spec.ts`

### Implementation for User Story 2

- [x] T024 [US2] Build admin sentences route with loader and guards in `app/(admin)/sentences/page.tsx`
- [x] T025 [P] [US2] Develop reusable sentence form with validation messaging in `components/admin/SentenceForm.tsx`
- [x] T026 [P] [US2] Implement sentence table with filters, status badges, and actions in `components/admin/SentenceTable.tsx`
- [x] T027 [US2] Hook CRUD operations to local adapter + optimistic UI state in `lib/local-storage.ts` and `components/admin/useSentenceManager.ts`
- [x] T028 [US2] Record version snapshots on edits and expose viewer in `components/admin/SentenceVersionHistory.tsx`
- [x] T029 [US2] Surface confirmation modals for archive/delete with accessibility support in `components/ui/Modal.tsx`
- [x] T030 [US2] Update `contracts/openapi.yaml` example payloads aligned with implementation choices

**Checkpoint**: Managers can manage catalogue end-to-end with validations satisfied.

## Phase 5: User Story 3 – Review Attempt History (Priority: P3)

**Goal**: Learners inspect past attempts, filter by accuracy, and replay audio with historic diff.

**Independent Test**: Visit `/review`, filter attempts below accuracy threshold, replay stored audio, verify highlights match original attempt.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [x] T031 [P] [US3] Create Playwright review regression covering filters and replay in `tests/e2e/review.spec.ts`

### Implementation for User Story 3

- [x] T032 [US3] Implement review route layout and loader in `app/(dictation)/review/page.tsx`
- [x] T033 [P] [US3] Build attempt list with filter controls in `components/review/AttemptHistory.tsx`
- [x] T034 [P] [US3] Render historic diff and playback UI in `components/review/AttemptDetail.tsx`
- [x] T035 [US3] Add analytics summary (accuracy trends, counts) in `components/review/AttemptStats.tsx`
- [x] T036 [US3] Ensure replay shortcut reuses shared handler without mutating stored diff in `components/review/ReplayControl.tsx`
- [x] T037 [US3] Provide export/download option for attempts (CSV/JSON) in `components/review/AttemptExport.tsx`

**Checkpoint**: Review experience delivers actionable insights without re-running practice flow.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final quality gates and documentation updates.

- [x] T038 [P] Refresh accessibility audit scripts and capture results in `docs/a11y-report.md`
- [x] T039 [P] Tune Tailwind theme tokens for contrast compliance in `tailwind.config.ts`
- [x] T040 Validate offline fallback and quota reset procedure in `specs/001-sentence-dictation/quickstart.md`
- [x] T041 [P] Add release notes summarizing feature rollout in `docs/release-notes.md`
- [x] T042 Run `npm run lint` + `npm test` + `npm run test:e2e` and document outcomes in `specs/001-sentence-dictation/quickstart.md`

---

## Dependencies & Execution Order

- **Story Dependencies**: US1 (Practice) must ship first → US2 (Admin) depends on foundational utilities → US3 (Review) depends on attempt persistence from US1.
- **Phase Dependencies**: Setup → Foundational → US1 → US2 → US3 → Polish.

## Parallel Opportunities

- T008, T010, T012 (tests/components) can proceed concurrently after T007/T009 definitions.
- Within US1, T017 and T018 can run in parallel once T016 exists.
- US2 form/table tasks (T025, T026) can run simultaneously after route shell (T024).
- US3 components (T033, T034) parallelize following route setup (T032).

## Implementation Strategy

1. Deliver MVP with US1 complete, ensuring replay, diff, and persistence meet constitutional gates.  
2. Layer in US2 to unlock catalog management, re-running foundation tests to confirm no regressions.  
3. Add US3 review experience and export tooling, keeping storage schema stable.  
4. Finish with polish tasks, holistic testing, and documentation sign-off before release.
