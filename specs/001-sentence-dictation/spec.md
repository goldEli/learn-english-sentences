# Feature Specification: Sentence Dictation Management

**Feature Branch**: `001-sentence-dictation`  
**Created**: 2025-10-26  
**Status**: Draft  
**Input**: User description: "Allow users to manage English sentences (CRUD) and practice dictation via SpeechSynthesis with error highlighting and Cmd+R replay."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Guided Dictation Session (Priority: P1)

Learner starts a dictation session, listens to an English sentence generated through on-device speech synthesis, types what they heard, and receives instant, inline error highlighting with a Cmd+R keyboard shortcut to replay the prompt.

**Why this priority**: Dictation practice is the primary value proposition; without an accurate playback and feedback loop the product fails its core objective.

**Independent Test**: Launch a practice session, trigger playback, transcribe the sentence, submit the attempt, and confirm that audio replay, keyboard shortcut, and diff highlighting function without relying on sentence management capabilities.

**Acceptance Scenarios**:

1. **Given** a learner viewing an active sentence, **When** they press the play control or Cmd+R, **Then** the sentence audio restarts immediately and the prompt remains visible.
2. **Given** the learner submits their typed version, **When** the system evaluates the attempt, **Then** incorrect words are highlighted inline and the accuracy score is displayed without refreshing the page.
3. **Given** the learner completes the attempt, **When** they refresh the page, **Then** the most recent attempt details reappear, confirming persistence.

---

### User Story 2 - Manage Sentence Library (Priority: P2)

Content manager curates the English sentence catalog via a dedicated interface that supports creating, editing, archiving, and deleting entries with metadata such as difficulty and tags.

**Why this priority**: A sustainable practice experience requires up-to-date content; managers must maintain the sentence library without developer intervention.

**Independent Test**: Sign in as a content manager, add a new sentence, edit an existing one, archive a sentence, restore it, and confirm the practice experience reflects the changes without manual data manipulation.

**Acceptance Scenarios**:

1. **Given** a manager on the library screen, **When** they create a sentence with required fields, **Then** the new entry appears in the list with a unique identifier and default status.
2. **Given** a sentence that needs revision, **When** the manager updates its text or metadata, **Then** the change is saved, versioned, and displayed to learners in the next session.
3. **Given** a sentence marked for removal, **When** the manager archives or deletes it, **Then** the sentence is excluded from future sessions while preserving historical attempt data.

---

### User Story 3 - Review Attempt History (Priority: P3)

Learner reviews previous attempts, filters by sentence or accuracy, and replays audio to reinforce learning without redoing the full exercise.

**Why this priority**: Post-practice reflection helps learners notice recurring errors and track improvement over time.

**Independent Test**: With existing attempt history, open the review area, filter by a specific sentence, replay the audio, and observe the highlighted mistakes exactly as recorded during the original attempt.

**Acceptance Scenarios**:

1. **Given** stored attempts for multiple sentences, **When** the learner filters by accuracy threshold, **Then** only attempts below that threshold remain visible along with their timestamps.
2. **Given** a selected attempt, **When** the learner replays the audio or presses Cmd+R, **Then** the original sentence audio plays and the historical highlight remains unchanged.

### Edge Cases

- What happens if the device or browser does not support speech synthesis or denies audio playback permissions?
- How is the experience adjusted for learners on Windows keyboards where Cmd+R is not available?
- How are concurrent edits to the same sentence handled to avoid overwriting updates?
- What occurs when attempt storage reaches configured limits or becomes corrupted?
- How is accuracy reported when a sentence includes punctuation, numbers, or abbreviations?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The dictation interface MUST play each sentence via built-in speech synthesis and provide a visible text prompt fallback.
- **FR-002**: The system MUST capture learner input, compare it to the reference, and highlight insertions, deletions, and substitutions inline.
- **FR-003**: Learners MUST be able to replay the current sentence using both an on-screen control and the Cmd+R keyboard shortcut (with an equivalent shortcut for non-macOS keyboards).
- **FR-004**: Completed attempts MUST persist with sentence identifier, typed response, accuracy score, and timestamp, and reload automatically on return visits.
- **FR-005**: Learners MUST be able to browse past attempts, filter by sentence or accuracy range, and replay the original audio with historic highlighting intact.
- **FR-006**: Authorized managers MUST be able to create, edit, publish, archive, and delete sentence entries including metadata such as difficulty level, tags, and audio configuration.
- **FR-007**: Sentence changes MUST propagate to new practice sessions while preserving historical attempt data against prior versions.
- **FR-008**: The system MUST validate inputs (e.g., mandatory text, maximum length, duplicate detection) and display clear error messaging for both learners and managers.
- **FR-009**: When speech synthesis is unavailable, the system MUST notify the learner and provide an alternative (e.g., text-only mode) without blocking progress.

### Key Entities *(include if feature involves data)*

- **Sentence**: Canonical text, unique identifier, difficulty level, tags, optional custom voice or pronunciation notes, status (active, archived).
- **Attempt**: Learner identifier (or session id), sentence id, transcription text, accuracy metrics, highlight diff data, timestamp.
- **Sentence Version**: Snapshot of sentence content tied to attempts to ensure historical accuracy when sentences are edited.
- **User Role**: Distinguishes learners from content managers, granting access to library management versus practice screens.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 90% of learners complete a three-sentence session with audio playback available under two seconds per replay.
- **SC-002**: Error highlighting appears within 500 milliseconds of submission across supported devices during usability testing.
- **SC-003**: 100% of attempts recorded during QA persist after browser refresh and remain visible in the review history.
- **SC-004**: Content managers can perform all CRUD operations on the sentence library during acceptance testing without developer assistance, with validation errors resolved in under one minute.
- **SC-005**: Keyboard accessibility testing confirms that all primary actions (play, replay, submit, navigate sentences) are operable without a mouse.

## Assumptions

- Learners access the experience through modern desktop browsers capable of supporting speech synthesis; unsupported environments default to text prompts.
- Cmd+R shortcut is primarily for macOS; equivalent shortcuts (e.g., Ctrl+R) will be provided automatically for other operating systems.
- Authentication and role management systems already exist or will be delivered separately; this feature only leverages those capabilities.
- Audio assets are generated dynamically via speech synthesis and do not require pre-recorded files unless specified later.

## Dependencies

- User identification mechanism to associate attempts with learners.
- Authorization layer capable of distinguishing content managers from learners.
- Storage mechanism for sentences and attempts that adheres to existing data retention policies.
