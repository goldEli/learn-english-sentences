import { nanoid } from "nanoid";
import type { Attempt, LesState, Sentence, SentenceVersion, Settings } from "./types";

const STORAGE_KEY = "les:state";
const CURRENT_VERSION = 1;

type Migration = (state: unknown) => LesState;

const migrations: Record<number, Migration> = {
  1: (state) => {
    if (isLesState(state)) {
      return state;
    }
    return createInitialState();
  }
};

export function createInitialState(): LesState {
  return {
    version: CURRENT_VERSION,
    sentences: { byId: {}, order: [] },
    sentenceVersions: {},
    attempts: { byId: {}, bySentence: {} },
    settings: {}
  };
}

export function loadState(): LesState {
  if (typeof window === "undefined") {
    return createInitialState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw);
    const migrated = migrate(parsed);
    return migrated;
  } catch (error) {
    console.warn("Failed to load localStorage state", error);
    return createInitialState();
  }
}

export function saveState(state: LesState): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save localStorage state", error);
  }
}

export function withState(updater: (draft: LesState) => void): LesState {
  const state = loadState();
  const draft: LesState = structuredClone(state);
  updater(draft);
  draft.version = CURRENT_VERSION;
  saveState(draft);
  return draft;
}

export function loadOrSeed(defaultSentences: Sentence[]): LesState {
  let state = loadState();
  if (Object.keys(state.sentences.byId).length === 0 && defaultSentences.length > 0) {
    state = withState((draft) => {
      defaultSentences.forEach((sentence) => {
        draft.sentences.byId[sentence.id] = sentence;
        if (!draft.sentences.order.includes(sentence.id)) {
          draft.sentences.order.push(sentence.id);
        }
        const version: SentenceVersion = {
          id: generateId("version"),
          sentenceId: sentence.id,
          text: sentence.text,
          difficulty: sentence.difficulty,
          tags: sentence.tags,
          voiceHint: sentence.voiceHint,
          effectiveFrom: sentence.createdAt
        };
        draft.sentenceVersions[version.id] = version;
      });
    });
  }
  return state;
}

export function getActiveSentences(state: LesState): Sentence[] {
  return state.sentences.order
    .map((id) => state.sentences.byId[id])
    .filter((sentence): sentence is Sentence => Boolean(sentence) && sentence.status === "active");
}

export function getAttemptsForSentence(state: LesState, sentenceVersionId: string): Attempt[] {
  const attemptIds = state.attempts.bySentence[sentenceVersionId] ?? [];
  return attemptIds.map((id) => state.attempts.byId[id]).filter((attempt): attempt is Attempt => Boolean(attempt));
}

export function getLatestSentenceVersion(
  state: LesState,
  sentenceId: string
): SentenceVersion | undefined {
  const versions = Object.values(state.sentenceVersions).filter(
    (version) => version.sentenceId === sentenceId
  );
  if (versions.length === 0) return undefined;
  return versions.sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom))[0];
}

export function getSentenceVersions(state: LesState, sentenceId: string): SentenceVersion[] {
  return Object.values(state.sentenceVersions)
    .filter((version) => version.sentenceId === sentenceId)
    .sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom));
}

export function getAllAttempts(state: LesState): Attempt[] {
  return Object.values(state.attempts.byId).sort((a, b) => b.completedAt.localeCompare(a.completedAt));
}

export function getSentenceByVersion(state: LesState, sentenceVersionId: string): Sentence | undefined {
  const version = state.sentenceVersions[sentenceVersionId];
  if (!version) return undefined;
  return state.sentences.byId[version.sentenceId];
}

export function upsertSentence(sentence: Sentence): LesState {
  return withState((draft) => {
    draft.sentences.byId[sentence.id] = sentence;
    if (!draft.sentences.order.includes(sentence.id)) {
      draft.sentences.order.push(sentence.id);
    }
  });
}

export function archiveSentence(sentenceId: string): LesState {
  return withState((draft) => {
    const sentence = draft.sentences.byId[sentenceId];
    if (!sentence) return;
    sentence.status = "archived";
  });
}

export function restoreSentence(sentenceId: string): LesState {
  return withState((draft) => {
    const sentence = draft.sentences.byId[sentenceId];
    if (!sentence) return;
    sentence.status = "active";
    sentence.updatedAt = new Date().toISOString();
  });
}

export function deleteSentence(sentenceId: string): LesState {
  return withState((draft) => {
    delete draft.sentences.byId[sentenceId];
    draft.sentences.order = draft.sentences.order.filter((id) => id !== sentenceId);
  });
}

export function recordSentenceVersion(version: SentenceVersion): LesState {
  return withState((draft) => {
    draft.sentenceVersions[version.id] = version;
  });
}

export function recordAttempt(attempt: Attempt): LesState {
  return withState((draft) => {
    draft.attempts.byId[attempt.id] = attempt;
    const list = draft.attempts.bySentence[attempt.sentenceVersionId] ?? [];
    draft.attempts.bySentence[attempt.sentenceVersionId] = [attempt.id, ...list];
  });
}

export function updateSettings(update: Partial<Settings>): LesState {
  return withState((draft) => {
    draft.settings = {
      ...draft.settings,
      ...update
    };
  });
}

function migrate(state: unknown): LesState {
  if (!state || typeof state !== "object") {
    return createInitialState();
  }
  const version = typeof (state as { version?: unknown }).version === "number"
    ? (state as { version: number }).version
    : 0;

  if (version === CURRENT_VERSION) {
    return migrations[CURRENT_VERSION](state);
  }

  let cursor = state;
  for (let target = version + 1; target <= CURRENT_VERSION; target += 1) {
    const migration = migrations[target];
    cursor = migration(cursor);
  }

  return cursor as LesState;
}

function isLesState(value: unknown): value is LesState {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<LesState>;
  return (
    typeof state.version === "number" &&
    typeof state.sentences === "object" &&
    typeof state.sentenceVersions === "object" &&
    typeof state.attempts === "object"
  );
}

export function generateId(prefix: string): string {
  return `${prefix}_${nanoid(12)}`;
}
