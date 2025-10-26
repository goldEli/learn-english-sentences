"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { buildSeedSentences } from "../../lib/catalog";
import {
  createInitialState,
  deleteSentence,
  generateId,
  getSentenceVersions,
  loadOrSeed,
  restoreSentence,
  withState
} from "../../lib/local-storage";
import type { LesState, Sentence } from "../../lib/types";

export interface SentenceFormValues {
  id?: string;
  text: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string;
  voiceHint?: string;
}

export function useSentenceManager() {
  const [state, setState] = useState<LesState>(createInitialState());
  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seeded = loadOrSeed(buildSeedSentences());
    setState(seeded);
  }, []);

  const sentences = useMemo(() => {
    return state.sentences.order
      .map((id) => state.sentences.byId[id])
      .filter((sentence): sentence is Sentence => Boolean(sentence))
      .filter((sentence) => (showArchived ? true : sentence.status === "active"));
  }, [showArchived, state.sentences.byId, state.sentences.order]);

  const upsert = useCallback((values: SentenceFormValues) => {
    const now = new Date().toISOString();
    const sentence: Sentence = {
      id: values.id ?? generateId("sentence"),
      text: values.text.trim(),
      difficulty: values.difficulty,
      tags: values.tags
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean),
      voiceHint: values.voiceHint?.trim() || undefined,
      status: values.id ? state.sentences.byId[values.id]?.status ?? "active" : "active",
      createdAt: values.id ? state.sentences.byId[values.id]?.createdAt ?? now : now,
      updatedAt: now
    };

    const next = withState((draft) => {
      draft.sentences.byId[sentence.id] = sentence;
      if (!draft.sentences.order.includes(sentence.id)) {
        draft.sentences.order.push(sentence.id);
      }
      const versionId = generateId("version");
      draft.sentenceVersions[versionId] = {
        id: versionId,
        sentenceId: sentence.id,
        text: sentence.text,
        difficulty: sentence.difficulty,
        tags: [...sentence.tags],
        voiceHint: sentence.voiceHint,
        effectiveFrom: now
      };
    });

    setState(next);
    return sentence;
  }, [state.sentences.byId]);

  const archive = useCallback((sentenceId: string) => {
    const next = withState((draft) => {
      const sentence = draft.sentences.byId[sentenceId];
      if (!sentence) return;
      sentence.status = "archived";
      sentence.updatedAt = new Date().toISOString();
    });
    setState(next);
  }, []);

  const restore = useCallback((sentenceId: string) => {
    const next = restoreSentence(sentenceId);
    setState(next);
  }, []);

  const hardDelete = useCallback((sentenceId: string) => {
    const next = deleteSentence(sentenceId);
    setState(next);
  }, []);

  const versions = useCallback(
    (sentenceId: string) => getSentenceVersions(state, sentenceId),
    [state]
  );

  const toggleShowArchived = useCallback(() => setShowArchived((value) => !value), []);

  return {
    state,
    sentences,
    showArchived,
    toggleShowArchived,
    upsert,
    archive,
    restore,
    hardDelete,
    versions
  };
}
