"use client";

import { useEffect, useMemo, useState } from "react";
import { AttemptHistory, type AttemptWithSentence, type ReviewFilters } from "../../../components/review/AttemptHistory";
import { AttemptDetail } from "../../../components/review/AttemptDetail";
import { AttemptStats } from "../../../components/review/AttemptStats";
import { ReplayControl } from "../../../components/review/ReplayControl";
import { AttemptExport } from "../../../components/review/AttemptExport";
import { buildSeedSentences } from "../../../lib/catalog";
import {
  getActiveSentences,
  getAllAttempts,
  getSentenceByVersion,
  loadOrSeed
} from "../../../lib/local-storage";
import type { LesState, Sentence } from "../../../lib/types";

interface ReviewSnapshot {
  attempts: AttemptWithSentence[];
  sentences: Sentence[];
}

const defaultFilters: ReviewFilters = {
  sentenceId: null,
  minAccuracy: null
};

export default function ReviewPage() {
  const [snapshot, setSnapshot] = useState<ReviewSnapshot>({ attempts: [], sentences: [] });
  const [filters, setFilters] = useState<ReviewFilters>(defaultFilters);
  const [selected, setSelected] = useState<AttemptWithSentence | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const state = loadOrSeed(buildSeedSentences());
    setSnapshot(buildSnapshot(state));
  }, []);

  const filteredAttempts = useMemo(() => {
    return snapshot.attempts.filter(({ attempt, sentence }) => {
      if (filters.sentenceId && sentence?.id !== filters.sentenceId) {
        return false;
      }
      if (typeof filters.minAccuracy === "number" && attempt.accuracy * 100 < filters.minAccuracy) {
        return false;
      }
      return true;
    });
  }, [filters.minAccuracy, filters.sentenceId, snapshot.attempts]);

  useEffect(() => {
    if (filteredAttempts.length === 0) {
      setSelected(null);
      return;
    }
    if (!selected || !filteredAttempts.some((item) => item.attempt.id === selected.attempt.id)) {
      setSelected(filteredAttempts[0]);
    }
  }, [filteredAttempts, selected]);

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Review</p>
        <h1 className="text-3xl font-semibold text-white">Reflect on your progress</h1>
        <p className="max-w-2xl text-slate-300">
          Filter attempts, replay audio, and spot trends to focus your next practice session.
        </p>
      </header>
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <AttemptHistory
            attempts={filteredAttempts}
            sentences={snapshot.sentences}
            filters={filters}
            onFilterChange={setFilters}
            onSelect={(item) => setSelected(item)}
          />
          <AttemptDetail attempt={selected?.attempt} sentence={selected?.sentence} />
        </div>
        <div className="space-y-6">
          <AttemptStats attempts={filteredAttempts.map((item) => item.attempt)} />
          {selected ? (
            <ReplayControl text={selected.sentence?.text ?? ""} voiceHint={selected.sentence?.voiceHint} />
          ) : null}
          <AttemptExport attempts={filteredAttempts} />
        </div>
      </div>
    </section>
  );
}

function buildSnapshot(state: LesState): ReviewSnapshot {
  const sentences = Object.values(state.sentences.byId);
  const attempts = getAllAttempts(state).map((attempt) => ({
    attempt,
    sentence: getSentenceByVersion(state, attempt.sentenceVersionId)
  }));
  const active = getActiveSentences(state);
  const archive = sentences.filter((s) => s.status === "archived");
  const merged = [...active, ...archive].reduce<Sentence[]>((acc, sentence) => {
    if (!acc.some((item) => item.id === sentence.id)) {
      acc.push(sentence);
    }
    return acc;
  }, []);

  return {
    attempts,
    sentences: merged
  };
}
