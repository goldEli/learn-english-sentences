"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import type { Attempt, Sentence } from "../../lib/types";
import { Button } from "../ui/Button";

export interface ReviewFilters {
  sentenceId: string | null;
  minAccuracy: number | null;
}

export interface AttemptWithSentence {
  attempt: Attempt;
  sentence?: Sentence;
}

interface AttemptHistoryProps {
  attempts: AttemptWithSentence[];
  sentences: Sentence[];
  filters: ReviewFilters;
  onFilterChange: (filters: ReviewFilters) => void;
  onSelect: (attempt: AttemptWithSentence) => void;
}

export function AttemptHistory({ attempts, sentences, filters, onFilterChange, onSelect }: AttemptHistoryProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onFilterChange(localFilters);
  };

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">Attempt history</h2>
        <span className="text-sm text-slate-400">{attempts.length} result{attempts.length === 1 ? "" : "s"}</span>
      </header>
      <form className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 md:grid-cols-3" onSubmit={handleSubmit}>
        <label className="space-y-2 text-sm text-slate-200">
          <span>Sentence</span>
          <select
            value={localFilters.sentenceId ?? ""}
            onChange={(event) => setLocalFilters((prev) => ({ ...prev, sentenceId: event.target.value || null }))}
            className="rounded-xl border border-slate-700 bg-slate-950/60 p-3 text-sm text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
          >
            <option value="">All sentences</option>
            {sentences.map((sentence) => (
              <option key={sentence.id} value={sentence.id}>
                {sentence.text.slice(0, 60)}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          <span>Minimum accuracy (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            value={localFilters.minAccuracy ?? ""}
            onChange={(event) => {
              const value = event.target.value;
              setLocalFilters((prev) => ({ ...prev, minAccuracy: value ? Number(value) : null }));
            }}
            className="rounded-xl border border-slate-700 bg-slate-950/60 p-3 text-sm text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
            aria-label="Minimum accuracy"
          />
        </label>
        <div className="flex items-end justify-end">
          <Button type="submit" className="w-full md:w-auto">
            Apply filters
          </Button>
        </div>
      </form>
      <ul className="space-y-3">
        {attempts.map((item) => (
          <li key={item.attempt.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">{item.sentence?.text ?? "Unknown sentence"}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  {new Date(item.attempt.completedAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-success">
                  {Math.round(item.attempt.accuracy * 100)}%
                </span>
                <Button variant="secondary" onClick={() => onSelect(item)} aria-label="Open attempt details">
                  Inspect
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
