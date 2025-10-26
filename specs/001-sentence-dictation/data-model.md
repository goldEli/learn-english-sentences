# Data Model – Sentence Dictation Management

## Overview

The application stores sentence catalog metadata and learner attempts entirely on the client via a versioned `les:state` localStorage payload. Optional server contracts mirror these structures for future sync without altering core schemas.

## Entities

### Sentence
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `id` | string (UUID) | required, unique | Generated client-side for new entries; preserved across edits. |
| `text` | string | required, 1–280 chars | Trimmed; no duplicate text within active catalog. |
| `difficulty` | enum (`beginner`, `intermediate`, `advanced`) | required | Defaults to `beginner`. |
| `tags` | string[] | optional, max 10 items | Lowercase slugs used for filtering. |
| `voiceHint` | string | optional | Browser voice URI or label suggestion. |
| `status` | enum (`active`, `archived`) | required | Controls availability in practice queue. |
| `createdAt` | ISO datetime | required | UTC timestamp when added. |
| `updatedAt` | ISO datetime | required | Updated on each edit. |

**Relationships**
- One `Sentence` links to many `SentenceVersion` records via `sentenceId`.

**Validation Rules**
- `text` must differ from all other active sentences (case-insensitive).
- `tags` entries limited to 24 characters.
- `voiceHint` must match available voices list when provided (validated at runtime).

### SentenceVersion
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `id` | string (UUID) | required, unique | New version per edit impacting learner content. |
| `sentenceId` | string | required | Foreign key to `Sentence.id`. |
| `text` | string | required | Snapshot of sentence text. |
| `difficulty` | enum | required | Mirrors `Sentence.difficulty` at time of capture. |
| `tags` | string[] | optional | Mirrors `Sentence.tags`. |
| `voiceHint` | string | optional | Mirrors voice configuration. |
| `effectiveFrom` | ISO datetime | required | Timestamp version becomes active. |

**State Transitions**
- When a sentence is edited, a new `SentenceVersion` is appended and marked active; previous versions remain for historical attempt mapping.

### Attempt
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `id` | string (UUID) | required | Unique per attempt. |
| `sentenceVersionId` | string | required | References `SentenceVersion.id`. |
| `learnerId` | string | optional | Present if learner authentication available; fallback to `sessionId`. |
| `sessionId` | string | required | Random ID representing current device session. |
| `transcript` | string | required | Learner-entered text. |
| `accuracy` | number (0–1) | required | Rounded to two decimals. |
| `diff` | DiffSegment[] | required | Array describing insertions/deletions/substitutions. |
| `completedAt` | ISO datetime | required | Local timestamp at submission. |

**DiffSegment**
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `type` | enum (`equal`, `insert`, `delete`, `replace`) | required | Guides highlight rendering. |
| `value` | string | required | Text fragment involved. |

**Validation Rules**
- `accuracy` computed, not user-editable.
- `transcript` trimmed, limited to 500 characters.
- `diff` must align with `SentenceVersion.text` tokens.

### Settings (optional)
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `preferredVoice` | string | optional | Last selected voice URI. |
| `playbackRate` | number (0.5–2.0) | optional | Default 1.0. |
| `lastSentenceId` | string | optional | Resume focus. |

## Storage Layout

```json
{
  "version": 1,
  "sentences": {
    "byId": { "<sentenceId>": Sentence },
    "order": ["<sentenceId>", "..."]
  },
  "sentenceVersions": { "<versionId>": SentenceVersion },
  "attempts": {
    "byId": { "<attemptId>": Attempt },
    "bySentence": { "<sentenceId>": ["<attemptId>", "..."] }
  },
  "settings": Settings
}
```

- Namespaced under key `les:state`.
- Migration pipeline upgrades payload sequentially (e.g., v1 ➜ v2) using pure functions.
- Guard rails: corrupted payload triggers reset with confirmation to preserve UX.

## Derived Data & Relationships
- Attempt history for review UI aggregates `attempts.bySentence[sentenceId]` sorted by `completedAt`.
- Practice queue uses `sentences.order` combined with status filters to select next prompt.
- Sentence deletion toggles status to `archived`; attempts remain linked via `sentenceVersionId`.

## Validation & Error Handling
- CRUD interface prevents deletion of active sentences without confirmation; archived sentences can be restored (status change).
- LocalStorage writes wrapped in try/catch; quota errors escalate to user message and fallback to in-memory cache.
- Schema validator executes on startup; failures trigger `version` downgrade path or reset with backup copy stored in memory.
