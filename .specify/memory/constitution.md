<!--
Sync Impact Report
Version change: 0.0.0 → 1.0.0
Modified principles:
- `PRINCIPLE_1_NAME` → Typed Next.js Foundation
- `PRINCIPLE_2_NAME` → Tailwind-Led Interface Consistency
- `PRINCIPLE_3_NAME` → Persistent Dictation Progress
- `PRINCIPLE_4_NAME` → Feedback-Centric Practice Loop
- `PRINCIPLE_5_NAME` → Accessible Learning for All
Added sections:
- Product Guardrails
- Delivery Workflow
Removed sections:
- None
Templates requiring updates:
- ✅ .specify/templates/plan-template.md
- ✅ .specify/templates/spec-template.md
- ✅ .specify/templates/tasks-template.md
- ✅ .specify/templates/checklist-template.md
- ✅ .specify/templates/agent-file-template.md
Follow-up TODOs:
- None
-->

# Learn English Sentences Constitution

## Core Principles

### Typed Next.js Foundation
- All product surfaces MUST ship inside a single Next.js App Router project with TypeScript `strict` mode enabled. JavaScript-only modules are not permitted.
- Shared types for prompts, attempts, and settings MUST live in `lib/types.ts` and be imported by both server and client modules to prevent drift.
- Build output MUST remain static-export friendly; any server-only feature requires documented justification and an agreed deployment plan.

**Rationale**: A narrow, type-safe stack keeps the codebase maintainable, accelerates onboarding, and protects against runtime regressions.

### Tailwind-Led Interface Consistency
- Tailwind CSS MUST supply all styling. Utility classes and component-level variants come from `tailwind.config.ts`; third-party CSS frameworks are disallowed.
- Reusable UI primitives MUST be implemented as headless components under `components/` and consumed via props rather than duplicating markup.
- Visual changes MUST include updated design tokens plus contrast verification evidence captured in the related spec or pull request.

**Rationale**: Standardised styling ensures the learning experience feels cohesive and reduces rework across features.

### Persistent Dictation Progress
- Learner progress, preferences, and attempt history MUST persist in `localStorage` using keys prefixed with `les:` and a versioned schema recorded in `lib/local-storage.ts`.
- All read/write operations MUST guard against unavailable storage (private mode, quota exceeded) and fall back to in-memory state with clear user messaging.
- Storage migrations MUST include automated scripts or documented steps to transform existing data without data loss.

**Rationale**: Local persistence is the backbone of the offline-first experience; protecting that data preserves learner trust.

### Feedback-Centric Practice Loop
- Each dictation submission MUST generate immediate, word-level feedback highlighting insertions, deletions, and substitutions.
- Learners MUST have controls to replay prompts, review previous attempts, and retry sentences without page reloads.
- Diff algorithms and scoring thresholds MUST be deterministic and covered by unit tests prior to release.

**Rationale**: Rapid, actionable feedback is how learners improve; ambiguity erodes the product’s educational value.

### Accessible Learning for All
- All interactive controls MUST be reachable and operable via keyboard, with visible focus states and ARIA labels for audio, submission, and review actions.
- Color usage MUST maintain WCAG AA contrast for text and interactive elements, verified with tooling (axe, Lighthouse) attached to pull requests.
- Audio prompts MUST provide synchronized text captions or transcripts and degrade gracefully when playback is unavailable.

**Rationale**: Language learners have diverse abilities and contexts; accessible design keeps the experience inclusive.

## Product Guardrails
- The MVP MUST include practice, review, and sentence management surfaces implemented as Next.js routes under `app/(dictation)` and `app/(admin)`.
- Sentences MUST be sourced from a version-controlled JSON (or Markdown) catalog checked into the repository, with any remote sync documented before adoption.
- Audio assets MUST live in `public/audio` (or a documented CDN strategy) and reference declarative metadata; missing files MUST fail gracefully.
- Feature specs MUST document how new content, audio, or UX changes uphold the core principles before development begins.

## Delivery Workflow
- Every feature begins with `/speckit.plan` referencing the Constitution Check list; authors MUST resolve all unchecked items prior to implementation.
- Specs MUST map user stories to principle compliance—stack, styling, persistence, feedback, accessibility—and cite planned unit plus Playwright coverage.
- Pull requests MUST include evidence of `npm run lint`, relevant tests, accessibility audit output, and manual persistence verification.
- Quarterly, or after major releases, the team MUST run a self-audit and log whether constitution updates are required before further work proceeds.

## Governance
- This constitution supersedes other project guidance; conflicts MUST be resolved by aligning work with the currently ratified version.
- Amendments require a documented pull request summarizing proposed changes, an updated Sync Impact Report, and maintainer approval.
- Versioning follows semantic rules: MAJOR for principle changes or removals, MINOR for new principles or sections, PATCH for clarifications.
- Compliance reviews occur at feature planning, before merging substantive PRs, and during quarterly audits; non-compliance blocks release until resolved.

**Version**: 1.0.0 | **Ratified**: 2025-10-26 | **Last Amended**: 2025-10-26
