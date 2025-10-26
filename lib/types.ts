export type Difficulty = "beginner" | "intermediate" | "advanced";
export type SentenceStatus = "active" | "archived";

export interface Sentence {
  id: string;
  text: string;
  difficulty: Difficulty;
  tags: string[];
  voiceHint?: string;
  status: SentenceStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SentenceVersion {
  id: string;
  sentenceId: string;
  text: string;
  difficulty: Difficulty;
  tags: string[];
  voiceHint?: string;
  effectiveFrom: string;
}

export type DiffSegmentType = "equal" | "insert" | "delete" | "replace";

export interface DiffSegment {
  type: DiffSegmentType;
  value: string;
  suggestion?: string;
}

export interface Attempt {
  id: string;
  sentenceVersionId: string;
  learnerId?: string;
  sessionId: string;
  transcript: string;
  accuracy: number;
  diff: DiffSegment[];
  completedAt: string;
}

export interface Settings {
  preferredVoice?: string;
  playbackRate?: number;
  lastSentenceId?: string;
}

export interface LesState {
  version: number;
  sentences: {
    byId: Record<string, Sentence>;
    order: string[];
  };
  sentenceVersions: Record<string, SentenceVersion>;
  attempts: {
    byId: Record<string, Attempt>;
    bySentence: Record<string, string[]>;
  };
  settings: Settings;
}
