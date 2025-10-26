import type { DiffSegment } from "./types";

type MatrixCell = {
  cost: number;
  op: "equal" | "insert" | "delete";
};

const MIN_WORD_LENGTH_FOR_WORD_DIFF = 3;

export function diffSentence(expected: string, actual: string): DiffSegment[] {
  const expectedTokens = tokenize(expected);
  const actualTokens = tokenize(actual);

  const segments = diffTokens(expectedTokens, actualTokens);
  return mergeSegments(segments);
}

function tokenize(input: string): string[] {
  return input
    .trim()
    .split(/(\s+|\b)/)
    .filter((token) => token.length > 0 && !/^\s+$/.test(token));
}

function diffTokens(expected: string[], actual: string[]): DiffSegment[] {
  const rows = expected.length + 1;
  const cols = actual.length + 1;
  const matrix: MatrixCell[][] = Array.from({ length: rows }, () => []);

  for (let i = 0; i < rows; i += 1) {
    matrix[i][0] = { cost: i, op: "delete" };
  }
  for (let j = 0; j < cols; j += 1) {
    matrix[0][j] = { cost: j, op: "insert" };
  }

  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      if (expected[i - 1] === actual[j - 1]) {
        matrix[i][j] = { cost: matrix[i - 1][j - 1].cost, op: "equal" };
      } else {
        const del = matrix[i - 1][j].cost + 1;
        const ins = matrix[i][j - 1].cost + 1;
        const min = Math.min(del, ins, matrix[i - 1][j - 1].cost + 1);
        if (min === del) {
          matrix[i][j] = { cost: del, op: "delete" };
        } else if (min === ins) {
          matrix[i][j] = { cost: ins, op: "insert" };
        } else {
          matrix[i][j] = { cost: matrix[i - 1][j - 1].cost + 1, op: "equal" };
        }
      }
    }
  }

  const segments: DiffSegment[] = [];
  let i = expected.length;
  let j = actual.length;

  while (i > 0 || j > 0) {
    const cell = matrix[i][j];
    if (!cell) break;

    if (i > 0 && j > 0 && expected[i - 1] === actual[j - 1]) {
      segments.push({ type: "equal", value: expected[i - 1] });
      i -= 1;
      j -= 1;
      continue;
    }

    const delCost = i > 0 ? matrix[i - 1][j]?.cost ?? Number.MAX_SAFE_INTEGER : Number.MAX_SAFE_INTEGER;
    const insCost = j > 0 ? matrix[i][j - 1]?.cost ?? Number.MAX_SAFE_INTEGER : Number.MAX_SAFE_INTEGER;
    const diagCost = i > 0 && j > 0 ? matrix[i - 1][j - 1]?.cost ?? Number.MAX_SAFE_INTEGER : Number.MAX_SAFE_INTEGER;

    const min = Math.min(delCost, insCost, diagCost);
    if (min === diagCost && i > 0 && j > 0) {
      const expectedToken = expected[i - 1];
      const actualToken = actual[j - 1];
      segments.push(resolveReplacement(expectedToken, actualToken));
      i -= 1;
      j -= 1;
    } else if (min === delCost && i > 0) {
      segments.push({ type: "delete", value: expected[i - 1] });
      i -= 1;
    } else if (j > 0) {
      segments.push({ type: "insert", value: actual[j - 1] });
      j -= 1;
    }
  }

  segments.reverse();
  return segments;
}

function resolveReplacement(expected: string, actual: string): DiffSegment {
  if (expected.length >= MIN_WORD_LENGTH_FOR_WORD_DIFF && actual.length >= MIN_WORD_LENGTH_FOR_WORD_DIFF) {
    if (expected.toLowerCase() === actual.toLowerCase()) {
      return { type: "replace", value: actual, suggestion: expected };
    }
  }

  const charSegments = diffCharacters(expected, actual);
  if (charSegments.length === 1 && charSegments[0].type === "equal") {
    return { type: "equal", value: expected };
  }

  return { type: "replace", value: actual, suggestion: expected };
}

function diffCharacters(expected: string, actual: string): DiffSegment[] {
  if (expected === actual) {
    return [{ type: "equal", value: expected }];
  }

  // Basic character-level diff
  const matrix: number[][] = Array.from({ length: expected.length + 1 }, () => []);
  for (let i = 0; i <= expected.length; i += 1) {
    matrix[i][0] = i;
  }
  for (let j = 0; j <= actual.length; j += 1) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= expected.length; i += 1) {
    for (let j = 1; j <= actual.length; j += 1) {
      if (expected[i - 1] === actual[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + 1
        );
      }
    }
  }

  const segments: DiffSegment[] = [];
  let i = expected.length;
  let j = actual.length;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && expected[i - 1] === actual[j - 1]) {
      segments.push({ type: "equal", value: expected[i - 1] });
      i -= 1;
      j -= 1;
    } else if (i > 0 && (j === 0 || matrix[i - 1][j] <= matrix[i][j - 1])) {
      segments.push({ type: "delete", value: expected[i - 1] });
      i -= 1;
    } else if (j > 0 && (i === 0 || matrix[i][j - 1] < matrix[i - 1][j])) {
      segments.push({ type: "insert", value: actual[j - 1] });
      j -= 1;
    } else {
      segments.push({ type: "replace", value: actual[j - 1], suggestion: expected[i - 1] });
      i -= 1;
      j -= 1;
    }
  }

  return segments.reverse();
}

function mergeSegments(segments: DiffSegment[]): DiffSegment[] {
  if (segments.length === 0) return segments;
  const merged: DiffSegment[] = [segments[0]];

  for (let i = 1; i < segments.length; i += 1) {
    const prev = merged[merged.length - 1];
    const current = segments[i];

    if (current.type === prev.type && current.suggestion === prev.suggestion) {
      prev.value = concatenate(prev.value, current.value);
      continue;
    }

    merged.push({ ...current });
  }

  return merged;
}

function concatenate(left: string, right: string): string {
  if (!left) return right;
  if (!right) return left;
  const punctuation = /^[.,!?;:)]+$/;
  if (punctuation.test(right)) {
    return `${left}${right}`;
  }
  if (/^[('"`]/.test(right)) {
    return `${left}${right}`;
  }
  return `${left} ${right}`;
}
