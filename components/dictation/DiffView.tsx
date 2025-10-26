import type { DiffSegment } from "../../lib/types";
import { twMerge } from "tailwind-merge";

interface DiffViewProps {
  segments: DiffSegment[];
}

const typeStyles: Record<DiffSegment["type"], string> = {
  equal: "text-slate-100",
  insert: "bg-success/20 text-success",
  delete: "bg-danger/20 text-danger line-through",
  replace: "bg-warning/20 text-warning"
};

export function DiffView({ segments }: DiffViewProps) {
  if (segments.length === 0) {
    return null;
  }

  return (
    <div
      data-testid="diff-view"
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Feedback</p>
      <div className="mt-2 flex flex-wrap gap-2 text-lg leading-relaxed">
        {segments.map((segment, index) => (
          <span
            key={`${segment.type}-${index}-${segment.value}`}
            className={twMerge(
              "rounded-lg px-2 py-1",
              typeStyles[segment.type]
            )}
          >
            {segment.value}
            {segment.type === "replace" && segment.suggestion ? (
              <span className="ml-2 text-xs text-slate-300/80">
                → {segment.suggestion}
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}
