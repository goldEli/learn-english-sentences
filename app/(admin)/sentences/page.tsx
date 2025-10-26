"use client";

import { useMemo, useState } from "react";
import type { Sentence } from "../../../lib/types";
import { Button } from "../../../components/ui/Button";
import { SentenceForm } from "../../../components/admin/SentenceForm";
import { SentenceTable } from "../../../components/admin/SentenceTable";
import { SentenceVersionHistory } from "../../../components/admin/SentenceVersionHistory";
import { Modal } from "../../../components/ui/Modal";
import type { SentenceFormValues } from "../../../components/admin/useSentenceManager";
import { useSentenceManager } from "../../../components/admin/useSentenceManager";

export default function SentenceAdminPage() {
  const manager = useSentenceManager();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Sentence | null>(null);
  const [confirmArchive, setConfirmArchive] = useState<Sentence | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Sentence | null>(null);
  const [selection, setSelection] = useState<Sentence | null>(null);

  const versions = useMemo(() => (selection ? manager.versions(selection.id) : []), [manager, selection]);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleEdit = (sentence: Sentence) => {
    setEditing(sentence);
    setSelection(sentence);
    setFormOpen(true);
  };

  const handleSubmit = (values: SentenceFormValues) => {
    const saved = manager.upsert({ ...values, id: editing?.id });
    setSelection(saved);
    setFormOpen(false);
  };

  const handleArchive = (sentence: Sentence) => {
    setConfirmArchive(sentence);
  };

  const handleDelete = (sentence: Sentence) => {
    setConfirmDelete(sentence);
  };

  const formValues = editing
    ? {
        id: editing.id,
        text: editing.text,
        difficulty: editing.difficulty,
        tags: editing.tags.join(", "),
        voiceHint: editing.voiceHint
      }
    : undefined;

  return (
    <section className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Admin</p>
          <h1 className="text-3xl font-semibold text-white">Manage sentence catalog</h1>
          <p className="max-w-2xl text-slate-300">
            Curate sentences, adjust metadata, and keep practice content current without depending on releases.
          </p>
        </div>
        <Button onClick={openCreate} aria-label="Add sentence">
          Add sentence
        </Button>
      </header>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <SentenceTable
            sentences={manager.sentences}
            showArchived={manager.showArchived}
            onToggleArchived={manager.toggleShowArchived}
            onEdit={handleEdit}
            onArchive={handleArchive}
            onRestore={(sentence) => {
              manager.restore(sentence.id);
              setSelection(sentence);
            }}
            onDelete={handleDelete}
          />
        </div>
        <div className="space-y-6">
          {formOpen ? (
            <SentenceForm
              initialValues={formValues}
              mode={editing ? "edit" : "create"}
              onSubmit={handleSubmit}
              onCancel={() => {
                setFormOpen(false);
                setEditing(null);
              }}
            />
          ) : selection ? (
            <SentenceVersionHistory versions={versions} />
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-700 p-6 text-sm text-slate-400">
              Select a sentence to inspect its version history.
            </p>
          )}
        </div>
      </div>

      <Modal
        open={Boolean(confirmArchive)}
        title="Archive sentence"
        description="Archived sentences are hidden from learners but attempts remain intact."
        confirmLabel="Confirm archive"
        onConfirm={() => {
          if (confirmArchive) {
            manager.archive(confirmArchive.id);
            if (selection?.id === confirmArchive.id) {
              setSelection(confirmArchive);
            }
          }
          setConfirmArchive(null);
        }}
        onCancel={() => setConfirmArchive(null)}
      />

      <Modal
        open={Boolean(confirmDelete)}
        title="Delete sentence"
        description="Deleting removes the sentence from the catalog. Attempts will continue referencing existing versions."
        confirmLabel="Delete sentence"
        tone="danger"
        onConfirm={() => {
          if (confirmDelete) {
            manager.hardDelete(confirmDelete.id);
            if (selection?.id === confirmDelete.id) {
              setSelection(null);
            }
          }
          setConfirmDelete(null);
        }}
        onCancel={() => setConfirmDelete(null)}
      />
    </section>
  );
}
