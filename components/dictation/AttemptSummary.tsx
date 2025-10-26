import type { Attempt } from "../../lib/types";
import { formatDistanceToNow } from "date-fns";

interface AttemptSummaryProps {
  attempts: Attempt[];
  accuracy: number | null;
}

export function AttemptSummary({ attempts, accuracy }: AttemptSummaryProps) {
  const lastAttempt = attempts[0];
  return (
    <section data-testid="attempt-summary" className="space-y-3">
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Progress</h2>
        {typeof accuracy === "number" ? (
          <p className="text-sm text-slate-300">
            Last accuracy: <span className="font-semibold text-success">{Math.round(accuracy * 100)}%</span>
          </p>
        ) : null}
      </header>
      {attempts.length === 0 ? (
        <p className="text-sm text-slate-400">Complete a sentence to start tracking your progress.</p>
      ) : (
        <ul className="grid gap-2">
          {attempts.slice(0, 5).map((attempt) => (
            <li key={attempt.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>{Math.round(attempt.accuracy * 100)}% accuracy</span>
                <span className="text-xs text-slate-500">
                  {formatDistanceToNow(new Date(attempt.completedAt), { addSuffix: true })}
                </span>
              </div>
              <p className="mt-2 text-slate-200/90">{attempt.transcript}</p>
            </li>
          ))}
        </ul>
      )}
      {lastAttempt ? (
        <p className="text-xs text-slate-500">
          Saved at {new Date(lastAttempt.completedAt).toLocaleTimeString()}. Attempts persist on this device.
        </p>
      ) : null}
    </section>
  );
}
