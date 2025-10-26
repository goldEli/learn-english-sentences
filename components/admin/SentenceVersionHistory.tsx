import type { SentenceVersion } from "../../lib/types";
import { Panel } from "../ui/Panel";
import { formatDistanceToNow } from "date-fns";

interface SentenceVersionHistoryProps {
  versions: SentenceVersion[];
}

export function SentenceVersionHistory({ versions }: SentenceVersionHistoryProps) {
  if (versions.length === 0) {
    return null;
  }

  return (
    <Panel className="space-y-3">
      <h3 className="text-lg font-semibold text-white">Version history</h3>
      <ol className="space-y-3 text-sm text-slate-300">
        {versions.map((version) => (
          <li key={version.id} className="rounded-xl border border-slate-800/60 bg-slate-900/70 p-3">
            <p className="text-slate-100">{version.text}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-500">
              <span>{version.difficulty}</span>
              {version.tags.length > 0 ? <span>{version.tags.join(", ")}</span> : null}
              <span>{formatDistanceToNow(new Date(version.effectiveFrom), { addSuffix: true })}</span>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
