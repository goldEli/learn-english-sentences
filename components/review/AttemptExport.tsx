"use client";

import type { Attempt, Sentence } from "../../lib/types";
import { Button } from "../ui/Button";

interface AttemptExportProps {
  attempts: Array<{ attempt: Attempt; sentence?: Sentence }>;
}

export function AttemptExport({ attempts }: AttemptExportProps) {
  const download = (format: "json" | "csv") => {
    if (attempts.length === 0) return;
    const now = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `attempts-${now}.${format}`;

    const payload = format === "json" ? buildJson(attempts) : buildCsv(attempts);
    const blob = new Blob([payload], { type: format === "json" ? "application/json" : "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => download("json")}>Download JSON</Button>
      <Button variant="ghost" onClick={() => download("csv")}>Download CSV</Button>
    </div>
  );
}

function buildJson(attempts: Array<{ attempt: Attempt; sentence?: Sentence }>) {
  return JSON.stringify(
    attempts.map(({ attempt, sentence }) => ({
      id: attempt.id,
      sentence: sentence?.text ?? "",
      accuracy: attempt.accuracy,
      transcript: attempt.transcript,
      completedAt: attempt.completedAt,
      diff: attempt.diff
    })),
    null,
    2
  );
}

function buildCsv(attempts: Array<{ attempt: Attempt; sentence?: Sentence }>) {
  const header = "id,sentence,accuracy,transcript,completedAt";
  const rows = attempts.map(({ attempt, sentence }) => {
    const escapedTranscript = attempt.transcript.replace(/"/g, '""');
    const escapedSentence = (sentence?.text ?? "").replace(/"/g, '""');
    return `"${attempt.id}","${escapedSentence}",${Math.round(attempt.accuracy * 100)},"${escapedTranscript}","${attempt.completedAt}"`;
  });
  return [header, ...rows].join("\n");
}
