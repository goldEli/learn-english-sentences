"use client";

import type { Sentence } from "../../lib/types";
import { Button } from "../ui/Button";
import { Panel } from "../ui/Panel";

interface SentenceTableProps {
  sentences: Sentence[];
  showArchived: boolean;
  onToggleArchived: () => void;
  onEdit: (sentence: Sentence) => void;
  onArchive: (sentence: Sentence) => void;
  onRestore: (sentence: Sentence) => void;
  onDelete: (sentence: Sentence) => void;
}

export function SentenceTable({
  sentences,
  showArchived,
  onToggleArchived,
  onEdit,
  onArchive,
  onRestore,
  onDelete
}: SentenceTableProps) {
  return (
    <Panel className="space-y-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white">Sentence catalog</h2>
          <p className="text-sm text-slate-400">
            {sentences.length} {showArchived ? "total" : "active"} sentence{sentences.length === 1 ? "" : "s"}
          </p>
        </div>
        <Button variant="ghost" onClick={onToggleArchived} aria-label={showArchived ? "Hide archived" : "Show archived"}>
          {showArchived ? "Hide archived" : "Show archived"}
        </Button>
      </header>
      {sentences.length === 0 ? (
        <p className="text-sm text-slate-400">No sentences yet. Add your first sentence to get started.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-200">
            <thead className="uppercase text-slate-400">
              <tr>
                <th className="px-4 py-2 text-left">Sentence</th>
                <th className="px-4 py-2 text-left">Difficulty</th>
                <th className="px-4 py-2 text-left">Tags</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {sentences.map((sentence) => (
                <tr key={sentence.id} className="align-top">
                  <td className="px-4 py-3 text-slate-100">{sentence.text}</td>
                  <td className="px-4 py-3 capitalize text-slate-300">{sentence.difficulty}</td>
                  <td className="px-4 py-3 text-slate-300">{sentence.tags.join(", ")}</td>
                  <td className="px-4 py-3">
                    <span className={statusClasses[sentence.status]}>{sentence.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        onClick={() => onEdit(sentence)}
                        aria-label="Edit sentence"
                      >
                        Edit
                      </Button>
                      {sentence.status === "active" ? (
                        <Button
                          variant="ghost"
                          onClick={() => onArchive(sentence)}
                          aria-label="Archive sentence"
                        >
                          Archive
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          onClick={() => onRestore(sentence)}
                          aria-label="Restore sentence"
                        >
                          Restore
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        onClick={() => onDelete(sentence)}
                        aria-label="Delete sentence"
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

const statusClasses: Record<Sentence["status"], string> = {
  active: "rounded-full bg-success/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-success",
  archived: "rounded-full bg-warning/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-warning"
};
