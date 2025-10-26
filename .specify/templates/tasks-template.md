---

description: "Task list template for feature implementation"
---

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Include Playwright scenarios for core dictation journeys when requested. Unit tests may use Vitest/Jest.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

<!-- 
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.
  
  The /speckit.tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/
  
  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment
  
  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Next.js + Tailwind workspace and shared tooling.

- [ ] T001 Scaffold Next.js App Router project with TypeScript `strict` enabled
- [ ] T002 Install Tailwind CSS, configure `tailwind.config.ts`, and add base styles
- [ ] T003 [P] Configure ESLint/Prettier and Vitest/Jest to match repository standards

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [ ] T004 Implement shared sentence data provider (static JSON or CMS integration)
- [ ] T005 [P] Build `lib/local-storage.ts` helpers with schema versioning and guards
- [ ] T006 [P] Set up audio playback utilities with graceful fallback messaging
- [ ] T007 Create shared Tailwind component primitives (buttons, cards, feedback chips)
- [ ] T008 Configure accessibility testing script (axe/Pa11y) for CI
- [ ] T009 Establish environmental configuration pattern (e.g., feature flags via `next.config.js`)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - [Title] (Priority: P1) 🎯 MVP

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T010 [P] [US1] Playwright flow: start dictation, submit attempt, verify feedback in `tests/e2e/dictation.spec.ts`
- [ ] T011 [P] [US1] Unit test for diff algorithm in `tests/unit/diff.spec.ts`

### Implementation for User Story 1

- [ ] T012 [P] [US1] Build dictation screen in `app/(dictation)/practice/page.tsx`
- [ ] T013 [P] [US1] Implement diff/highlight utility in `lib/diff.ts`
- [ ] T014 [US1] Wire audio playback hook in `lib/useAudioPrompt.ts`
- [ ] T015 [US1] Persist attempts via `lib/local-storage.ts` and hydrate on load
- [ ] T016 [US1] Add error states and retry controls for failed audio/compare actions
- [ ] T017 [US1] Ensure WCAG AA contrast and keyboard navigation on dictation controls

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - [Title] (Priority: P2)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T018 [P] [US2] Playwright regression for review workflow in `tests/e2e/review.spec.ts`
- [ ] T019 [P] [US2] Unit test for `localStorage` migrations in `tests/unit/storage.spec.ts`

### Implementation for User Story 2

- [ ] T020 [P] [US2] Build review layout in `app/(dictation)/review/page.tsx`
- [ ] T021 [US2] Surface attempt analytics (accuracy, attempts count) in `components/AttemptSummary.tsx`
- [ ] T022 [US2] Implement playback reuse using `lib/useAudioPrompt.ts`
- [ ] T023 [US2] Integrate review filters without mutating stored attempts

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - [Title] (Priority: P3)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T024 [P] [US3] Unit test for catalog import utility in `tests/unit/catalog.spec.ts`
- [ ] T025 [P] [US3] Playwright smoke test for catalog management actions

### Implementation for User Story 3

- [ ] T026 [P] [US3] Build catalog editor UI in `app/(admin)/catalog/page.tsx`
- [ ] T027 [US3] Create content schema and validation in `lib/catalog.ts`
- [ ] T028 [US3] Wire import/export actions respecting existing attempt data

**Checkpoint**: All user stories should now be independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] TXXX [P] Documentation updates in docs/
- [ ] TXXX Code cleanup and refactoring
- [ ] TXXX Performance optimization across all stories
- [ ] TXXX [P] Additional unit tests (if requested) in `tests/unit/`
- [ ] TXXX Security hardening
- [ ] TXXX Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Utilities before screens
- Screens before shared layouts/navigation
- Data wiring before polish states
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for [endpoint] in tests/contract/test_[name].py"
Task: "Integration test for [user journey] in tests/integration/test_[name].py"

# Launch all models for User Story 1 together:
Task: "Create [Entity1] model in src/models/[entity1].py"
Task: "Create [Entity2] model in src/models/[entity2].py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
