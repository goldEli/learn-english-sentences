"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import { Panel } from "../ui/Panel";
import type { SentenceFormValues } from "./useSentenceManager";

interface SentenceFormProps {
  initialValues?: SentenceFormValues;
  mode: "create" | "edit";
  onSubmit: (values: SentenceFormValues) => void;
  onCancel: () => void;
}

const defaultValues: SentenceFormValues = {
  text: "",
  difficulty: "beginner",
  tags: "",
  voiceHint: ""
};

export function SentenceForm({ initialValues, mode, onSubmit, onCancel }: SentenceFormProps) {
  const [values, setValues] = useState<SentenceFormValues>(initialValues ?? defaultValues);

  useEffect(() => {
    if (initialValues) {
      setValues(initialValues);
    }
  }, [initialValues]);

  const handleChange = <K extends keyof SentenceFormValues>(key: K, value: SentenceFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <Panel className="space-y-4">
      <h3 className="text-lg font-semibold text-white">
        {mode === "create" ? "Add new sentence" : "Edit sentence"}
      </h3>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label htmlFor="sentence-text" className="text-sm text-slate-200">
            Sentence text
          </label>
          <textarea
            id="sentence-text"
            required
            value={values.text}
            onChange={(event) => handleChange("text", event.target.value)}
            className="h-24 w-full rounded-xl border border-slate-700 bg-slate-900/70 p-3 text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="sentence-difficulty" className="text-sm text-slate-200">
              Difficulty
            </label>
            <select
              id="sentence-difficulty"
              value={values.difficulty}
              onChange={(event) => handleChange("difficulty", event.target.value as SentenceFormValues["difficulty"])}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 p-3 text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="sentence-voice" className="text-sm text-slate-200">
              Voice hint (optional)
            </label>
            <input
              id="sentence-voice"
              type="text"
              value={values.voiceHint ?? ""}
              onChange={(event) => handleChange("voiceHint", event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 p-3 text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
              placeholder="e.g., en-US-Wavenet-C"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="sentence-tags" className="text-sm text-slate-200">
            Tags (comma separated)
          </label>
          <input
            id="sentence-tags"
            type="text"
            value={values.tags}
            onChange={(event) => handleChange("tags", event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/70 p-3 text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
            placeholder="pronunciation, listening"
          />
        </div>
        <div className="flex items-center justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {mode === "create" ? "Save sentence" : "Update sentence"}
          </Button>
        </div>
      </form>
    </Panel>
  );
}
