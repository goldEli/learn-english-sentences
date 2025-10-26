import type { Sentence } from "./types";
import { generateId } from "./local-storage";

const seedSentences = [
  "Listening improves your pronunciation.",
  "Practice with intention each day.",
  "Small habits create lasting change."
];

export function buildSeedSentences(): Sentence[] {
  const now = new Date().toISOString();
  return seedSentences.map((text, index) => ({
    id: generateId(`seed-${index}`),
    text,
    difficulty: index === 0 ? "beginner" : index === 1 ? "intermediate" : "advanced",
    tags: [index === 0 ? "listening" : index === 1 ? "routine" : "motivation"],
    voiceHint: undefined,
    status: "active",
    createdAt: now,
    updatedAt: now
  }));
}
