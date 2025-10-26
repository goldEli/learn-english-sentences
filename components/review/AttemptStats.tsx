import { Panel } from "../ui/Panel";
import type { Attempt } from "../../lib/types";

interface AttemptStatsProps {
  attempts: Attempt[];
}

export function AttemptStats({ attempts }: AttemptStatsProps) {
  if (attempts.length === 0) {
    return (
      <Panel className="text-sm text-slate-400">No attempts recorded yet.</Panel>
    );
  }

  const accuracyValues = attempts.map((attempt) => attempt.accuracy);
  const average = accuracyValues.reduce((sum, value) => sum + value, 0) / attempts.length;
  const best = Math.max(...accuracyValues);
  const worst = Math.min(...accuracyValues);

  return (
    <Panel className="grid gap-4 md:grid-cols-3">
      <StatCard label="Attempts" value={attempts.length.toString()} description="Stored on this device" />
      <StatCard label="Average accuracy" value={`${Math.round(average * 100)}%`} description="Across visible attempts" />
      <StatCard label="Range" value={`${Math.round(worst * 100)}% – ${Math.round(best * 100)}%`} description="Lowest to highest" />
    </Panel>
  );
}

function StatCard({ label, value, description }: { label: string; value: string; description: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}
