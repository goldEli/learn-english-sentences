"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { DiffView } from "./DiffView";
import { ReplayShortcut } from "./ReplayShortcut";
import { AttemptSummary } from "./AttemptSummary";
import { ErrorFallback } from "./ErrorFallback";
import { Button } from "../ui/Button";
import { Panel } from "../ui/Panel";
import { diffSentence } from "../../lib/diff";
import {
  generateId,
  getActiveSentences,
  getAttemptsForSentence,
  getLatestSentenceVersion,
  loadOrSeed,
  recordAttempt,
  updateSettings
} from "../../lib/local-storage";
import { buildSeedSentences } from "../../lib/catalog";
import { useSpeechSynthesis } from "../../lib/useSpeechSynthesis";
import type { Attempt, DiffSegment, LesState, Sentence } from "../../lib/types";
import { useAriaAnnouncer } from "../../lib/a11y";

interface PracticeSnapshot {
  state: LesState;
  sentence: Sentence | null;
  versionId: string | null;
}

export function PracticeSession() {
  const [snapshot, setSnapshot] = useState<PracticeSnapshot | null>(null);
  const [input, setInput] = useState("");
  const [diff, setDiff] = useState<DiffSegment[]>([]);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [sentenceId, setSentenceId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const announce = useAriaAnnouncer();

  const speech = useSpeechSynthesis({ text: "" });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seeded = loadOrSeed(buildSeedSentences());
    const active = getActiveSentences(seeded);
    let targetId = sentenceId ?? seeded.settings.lastSentenceId ?? null;
    if (targetId) {
      const present = seeded.sentences.byId[targetId];
      if (!present || present.status !== "active") {
        targetId = null;
      }
    }
    if (!targetId && active.length > 0) {
      targetId = active[0].id;
    }
    const chosen = targetId ? seeded.sentences.byId[targetId] ?? null : null;
    const version = chosen ? getLatestSentenceVersion(seeded, chosen.id) : null;
    const history = version ? getAttemptsForSentence(seeded, version.id) : [];
    if (chosen) {
      speech.setOptions({ text: chosen.text, voiceHint: chosen.voiceHint });
    }
    setAttempts(history);
    setSnapshot({ state: seeded, sentence: chosen, versionId: version?.id ?? null });
    if (!sentenceId && chosen) {
      setSentenceId(chosen.id);
    }
    setLoading(false);
  }, [sentenceId, speech]);

  const expectedWords = useMemo(() => {
    return snapshot?.sentence ? wordCount(snapshot.sentence.text) : 0;
  }, [snapshot?.sentence]);

  const handleReplay = useCallback(() => {
    if (!snapshot?.sentence) return;
    speech.play({ text: snapshot.sentence.text, voiceHint: snapshot.sentence.voiceHint });
  }, [snapshot?.sentence, speech]);

  const handleRetry = useCallback(() => {
    setInput("");
    setDiff([]);
    setAccuracy(null);
    handleReplay();
  }, [handleReplay]);

  const handleSubmit = useCallback(() => {
    if (!snapshot?.sentence || !snapshot.versionId) {
      return;
    }
    const trimmed = input.trim();
    if (!trimmed) {
      announce("Please type what you heard before checking.");
      return;
    }

    const diffResult = diffSentence(snapshot.sentence.text, trimmed);
    const computedAccuracy = computeAccuracy(expectedWords, diffResult);
    const attempt: Attempt = {
      id: generateId("attempt"),
      sentenceVersionId: snapshot.versionId,
      sessionId: "device",
      transcript: trimmed,
      accuracy: computedAccuracy,
      diff: diffResult,
      completedAt: new Date().toISOString()
    };

    const nextState = recordAttempt(attempt);
    updateSettings({ lastSentenceId: snapshot.sentence.id });
    const history = getAttemptsForSentence(nextState, snapshot.versionId);
    setSnapshot({
      state: nextState,
      sentence: snapshot.sentence,
      versionId: snapshot.versionId
    });
    setDiff(diffResult);
    setAttempts(history);
    setAccuracy(computedAccuracy);
    announce(`Answer submitted. Accuracy ${Math.round(computedAccuracy * 100)} percent.`);
  }, [announce, expectedWords, input, snapshot]);

  const handleNextSentence = useCallback(() => {
    if (!snapshot?.state || !snapshot.sentence) return;
    const active = getActiveSentences(snapshot.state);
    if (active.length === 0) return;
    const position = active.findIndex((item) => item.id === snapshot.sentence?.id);
    const next = active[(position + 1) % active.length];
    setSentenceId(next.id);
    setInput("");
    setDiff([]);
    setAccuracy(null);
  }, [snapshot]);

  if (loading) {
    return <p className="text-sm text-slate-400">Preparing your practice session…</p>;
  }

  if (!snapshot?.sentence) {
    return <ErrorFallback title="No sentences" message="Add sentences in the admin area before practising." />;
  }

  const speechError = !speech.supportsSpeech || Boolean(speech.error);

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <Panel className="space-y-4">
          <header className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Sentence</p>
              <h2 className="text-xl font-semibold text-white">{snapshot.sentence.text}</h2>
            </div>
            <Button variant="secondary" onClick={handleNextSentence} aria-label="Next sentence">
              Next ➜
            </Button>
          </header>
          <div className="space-y-3">
            <ReplayShortcut onReplay={handleReplay} onRetry={handleRetry} />
            {speechError ? (
              <ErrorFallback
                title="Audio unavailable"
                message={speech.error ?? "Your browser blocked speech synthesis. Use the text prompt above."}
              />
            ) : (
              <Button onClick={handleReplay} variant="primary" className="w-full" aria-label="Play sentence">
                Play sentence
              </Button>
            )}
            <label className="block text-sm text-slate-200" htmlFor="dictation-input">
              Type what you heard
            </label>
            <textarea
              id="dictation-input"
              aria-label="Type what you heard"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="h-40 w-full rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-base text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
            <div className="flex items-center gap-3">
              <Button onClick={handleSubmit} aria-label="Check answer">
                Check answer
              </Button>
              <Button variant="ghost" onClick={handleRetry}>
                Retry ↺
              </Button>
            </div>
          </div>
        </Panel>
        <DiffView segments={diff} />
      </div>
      <AttemptSummary attempts={attempts} accuracy={accuracy} />
    </div>
  );
}

function computeAccuracy(expectedWords: number, segments: DiffSegment[]): number {
  if (expectedWords === 0) return 0;
  const errorWords = segments.reduce((count, segment) => {
    if (segment.type === "equal") return count;
    const tokens = segment.value.split(/\s+/).filter(Boolean).length;
    return count + (tokens === 0 ? 1 : tokens);
  }, 0);
  return Math.max(0, 1 - errorWords / expectedWords);
}

function wordCount(input: string): number {
  return input.trim().split(/\s+/).filter(Boolean).length;
}
