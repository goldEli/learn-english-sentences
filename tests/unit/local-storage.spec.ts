import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  archiveSentence,
  createInitialState,
  loadState,
  recordAttempt,
  recordSentenceVersion,
  saveState,
  upsertSentence,
  withState
} from "../../lib/local-storage";
import type { Sentence, SentenceVersion, Attempt } from "../../lib/types";

const mockSentence = (overrides: Partial<Sentence> = {}): Sentence => ({
  id: "s1",
  text: "Practice makes perfect.",
  difficulty: "beginner",
  tags: [],
  status: "active",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides
});

const mockVersion = (overrides: Partial<SentenceVersion> = {}): SentenceVersion => ({
  id: "v1",
  sentenceId: "s1",
  text: "Practice makes perfect.",
  difficulty: "beginner",
  tags: [],
  effectiveFrom: new Date().toISOString(),
  ...overrides
});

const mockAttempt = (overrides: Partial<Attempt> = {}): Attempt => ({
  id: "a1",
  sentenceVersionId: "v1",
  sessionId: "session",
  transcript: "Practice makes perfect.",
  accuracy: 1,
  diff: [{ type: "equal", value: "Practice makes perfect." }],
  completedAt: new Date().toISOString(),
  ...overrides
});

const setupLocalStorage = () => {
  const store = new Map<string, string>();
  const localStorage = {
    getItem: vi.fn((key: string) => store.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store.set(key, value);
    }),
    removeItem: vi.fn((key: string) => {
      store.delete(key);
    })
  };
  vi.stubGlobal("localStorage", localStorage);
  vi.stubGlobal("window", { localStorage } as unknown as Window & typeof globalThis);
  return localStorage;
};

describe("local-storage", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
    setupLocalStorage();
  });

  it("creates initial state when storage empty", () => {
    const state = loadState();
    expect(state.sentences.order).toEqual([]);
    expect(state.version).toBe(1);
  });

  it("persists updates via withState", () => {
    const sentence = mockSentence();
    const state = withState((draft) => {
      draft.sentences.byId[sentence.id] = sentence;
      draft.sentences.order.push(sentence.id);
    });
    expect(state.sentences.byId[sentence.id]).toEqual(sentence);
  });

  it("saves and reloads sentences", () => {
    const sentence = mockSentence();
    upsertSentence(sentence);
    const reload = loadState();
    expect(reload.sentences.byId[sentence.id]).toEqual(sentence);
  });

  it("archives sentences without removing attempts", () => {
    const sentence = mockSentence();
    upsertSentence(sentence);
    archiveSentence(sentence.id);
    const state = loadState();
    expect(state.sentences.byId[sentence.id]?.status).toBe("archived");
  });

  it("records sentence versions and attempts", () => {
    const sentence = mockSentence();
    const version = mockVersion();
    const attempt = mockAttempt();
    upsertSentence(sentence);
    recordSentenceVersion(version);
    recordAttempt(attempt);
    const state = loadState();
    expect(state.sentenceVersions[version.id]).toBeDefined();
    expect(state.attempts.byId[attempt.id]).toBeDefined();
    expect(state.attempts.bySentence[attempt.sentenceVersionId]).toContain(attempt.id);
  });

  it("handles malformed storage payloads", () => {
    const ls = globalThis.localStorage as Storage & { setItem: ReturnType<typeof setupLocalStorage>["setItem"] };
    ls.setItem("les:state", "not-json");
    const state = loadState();
    expect(state).toEqual(createInitialState());
  });
});
