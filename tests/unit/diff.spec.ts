import { describe, expect, it } from "vitest";
import { diffSentence } from "../../lib/diff";

describe("diffSentence", () => {
  it("identifies exact matches", () => {
    const result = diffSentence("Practice makes perfect.", "Practice makes perfect.");
    expect(result).toEqual([{ type: "equal", value: "Practice makes perfect." }]);
  });

  it("detects insertions", () => {
    const result = diffSentence("Practice makes perfect.", "Practice really makes perfect.");
    expect(result.some((segment) => segment.type === "insert" && segment.value.includes("really"))).toBe(true);
  });

  it("detects deletions", () => {
    const result = diffSentence("Practice makes perfect.", "Practice perfect.");
    expect(result.some((segment) => segment.type === "delete" && segment.value === "makes")).toBe(true);
  });

  it("detects replacements with suggestion", () => {
    const result = diffSentence("Practice makes perfect.", "Practice make perfect.");
    const replace = result.find((segment) => segment.type === "replace");
    expect(replace).toBeDefined();
    expect(replace?.suggestion).toBe("makes");
  });
});
