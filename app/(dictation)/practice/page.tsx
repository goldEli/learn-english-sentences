import type { Metadata } from "next";
import { PracticeSession } from "../../../components/dictation/PracticeSession";

export const metadata: Metadata = {
  title: "Practice Dictation",
  description: "Listen, transcribe, and get instant feedback."
};

export default function PracticePage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Practice</p>
        <h1 className="text-3xl font-semibold text-white">Guided dictation session</h1>
        <p className="max-w-2xl text-slate-300">
          Hear the prompt, transcribe what you heard, and compare your attempt with
          instant highlights. Use Cmd+R on macOS or Ctrl+R on Windows to replay without
          leaving the keyboard.
        </p>
      </header>
      <PracticeSession />
    </section>
  );
}
