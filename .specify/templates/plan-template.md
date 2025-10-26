# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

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

- [ ] Stack compliance: Plan keeps delivery inside the Next.js App Router with TypeScript `strict` mode.
- [ ] Tailwind alignment: Components reuse Tailwind utility patterns and shared tokens defined in `tailwind.config.ts`.
- [ ] Persistence plan: `localStorage` keys, schema versioning, and migration strategy are documented.
- [ ] Feedback loop: Dictation flow includes immediate error highlighting and retry guidance.
- [ ] Accessibility commitment: Keyboard navigation, semantic markup, and WCAG AA checks are accounted for in the plan.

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

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
