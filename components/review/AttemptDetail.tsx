import type { Attempt, Sentence } from "../../lib/types";
import { DiffView } from "../dictation/DiffView";
import { Panel } from "../ui/Panel";

interface AttemptDetailProps {
  attempt?: Attempt;
  sentence?: Sentence;
}

export function AttemptDetail({ attempt, sentence }: AttemptDetailProps) {
  if (!attempt) {
    return (
      <Panel className="text-sm text-slate-400">Select an attempt to view details.</Panel>
    );
  }

  return (
    <Panel data-testid="attempt-detail" className="space-y-4">
      <header className="space-y-1">
        <h3 className="text-lg font-semibold text-white">Attempt details</h3>
        <p className="text-sm text-slate-400">
          Target: {sentence?.text ?? "Unknown"}
        </p>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Completed {new Date(attempt.completedAt).toLocaleString()} • Accuracy {Math.round(attempt.accuracy * 100)}%
        </p>
      </header>
      <DiffView segments={attempt.diff} />
    </Panel>
  );
}
