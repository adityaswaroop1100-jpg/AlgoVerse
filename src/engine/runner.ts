import type {
  AlgorithmGenerator,
  ArrayItem,
  InputPresetId,
  SnapshotData,
  StepSnapshot,
} from "./types";

/**
 * Assigns stable IDs to each element so Framer Motion `layout`
 * smoothly animates swaps and shifts at 60fps.
 */
export function createArrayItems(values: number[]): ArrayItem[] {
  return values.map((value, idx) => ({
    id: `el-${idx}-${value}`,
    value,
  }));
}

/**
 * Consumes any AlgorithmGenerator into an indexable timeline array so
 * <StepPlayer/> can scrub, step backward/forward, and jump instantaneously.
 */
export function collectSteps<TInput, TData extends SnapshotData>(
  generatorFn: AlgorithmGenerator<TInput, TData>,
  input: TInput,
  maxSteps = 4000
): { steps: StepSnapshot<TData>[]; truncated: boolean } {
  const steps: StepSnapshot<TData>[] = [];
  const iterator = generatorFn(input);

  for (let i = 0; i < maxSteps; i++) {
    const next = iterator.next();
    if (next.done) {
      return { steps, truncated: false };
    }
    steps.push(next.value);
  }

  return { steps, truncated: true };
}

export function generatePresetInput(
  preset: InputPresetId,
  size = 8
): number[] {
  switch (preset) {
    case "sorted":
      return Array.from({ length: size }, (_, i) => 12 + i * 11);
    case "reversed":
      return Array.from({ length: size }, (_, i) => 12 + (size - 1 - i) * 11);
    case "nearlySorted": {
      const arr = Array.from({ length: size }, (_, i) => 14 + i * 10);
      if (size >= 4) {
        [arr[1], arr[2]] = [arr[2], arr[1]];
        [arr[size - 2], arr[size - 1]] = [arr[size - 1], arr[size - 2]];
      }
      return arr;
    }
    case "duplicates": {
      const palette = [18, 42, 65, 29, 42, 84, 18, 65, 29, 84];
      return Array.from(
        { length: size },
        (_, i) => palette[i % palette.length]
      );
    }
    case "random":
    default:
      return Array.from(
        { length: size },
        () => Math.floor(Math.random() * 85) + 12
      );
  }
}

export function parseCustomArrayInput(raw: string): {
  values: number[];
  error?: string;
} {
  const tokens = raw
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length < 2) {
    return { values: [], error: "Enter at least 2 numbers separated by commas." };
  }
  if (tokens.length > 20) {
    return {
      values: [],
      error: "Keep arrays to 20 elements or fewer for crisp visualization.",
    };
  }

  const values: number[] = [];
  for (const token of tokens) {
    const num = Number(token);
    if (!Number.isFinite(num)) {
      return { values: [], error: `"${token}" is not a valid number.` };
    }
    if (num < 1 || num > 999) {
      return {
        values: [],
        error: "Use numbers between 1 and 999.",
      };
    }
    values.push(Math.round(num));
  }

  return { values };
}
