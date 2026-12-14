import { createArrayItems } from "../runner";
import type {
  ArraySnapshotData,
  CodeLine,
  HighlightKind,
  StepSnapshot,
} from "../types";

export const BUBBLE_SORT_PSEUDOCODE: CodeLine[] = [
  { line: 1, text: "function bubbleSort(arr):" },
  { line: 2, text: "  for pass = 0 to n - 2:" },
  { line: 3, text: "    swapped = false" },
  { line: 4, text: "    for j = 0 to n - 2 - pass:" },
  { line: 5, text: "      if arr[j] > arr[j + 1]:" },
  { line: 6, text: "        swap(arr[j], arr[j + 1])" },
  { line: 7, text: "        swapped = true" },
  { line: 8, text: "    if not swapped: break // early exit" },
  { line: 9, text: "  return arr" },
];

export function* bubbleSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const n = items.length;
  const sortedIndices = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  const buildHighlights = (
    extra: Record<number, HighlightKind> = {}
  ): Record<number, HighlightKind> => {
    const map: Record<number, HighlightKind> = {};
    for (const idx of sortedIndices) {
      map[idx] = "sorted";
    }
    return { ...map, ...extra };
  };

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Starting Bubble Sort on ${n} elements.`,
    detail:
      "Bubble Sort repeatedly sweeps left-to-right, comparing adjacent pairs and bubbling the largest unsorted value to the right end of the array on each pass.",
    metrics: { comparisons, swaps },
  };

  for (let pass = 0; pass < n - 1; pass++) {
    let swapped = false;

    yield {
      data: { kind: "array", items: [...items] },
      highlights: buildHighlights(),
      pointers: [{ label: "end", index: n - 1 - pass, tone: "violet" }],
      codeLine: 2,
      note: `Pass ${pass + 1}: bubbling largest unsorted element to index ${n - 1 - pass}.`,
      detail: `After ${pass} completed pass(es), the last ${pass} element(s) are locked in their final sorted positions. We only scan up to index ${n - 1 - pass}.`,
      metrics: { comparisons, swaps },
    };

    for (let j = 0; j < n - 1 - pass; j++) {
      comparisons++;
      const left = items[j];
      const right = items[j + 1];

      yield {
        data: { kind: "array", items: [...items] },
        highlights: buildHighlights({
          [j]: "compare",
          [j + 1]: "compare",
        }),
        pointers: [
          { label: "j", index: j, tone: "cyan" },
          { label: "j+1", index: j + 1, tone: "amber" },
        ],
        codeLine: 5,
        note: `Compare ${left.value} and ${right.value}: ${
          left.value > right.value ? "out of order -> swap!" : "already in order."
        }`,
        detail:
          left.value > right.value
            ? `${left.value} > ${right.value}, so the larger element needs to move right by one slot.`
            : `${left.value} <= ${right.value}, so we keep them in place and advance j.`,
        metrics: { comparisons, swaps },
      };

      if (left.value > right.value) {
        swaps++;
        swapped = true;
        [items[j], items[j + 1]] = [items[j + 1], items[j]];

        yield {
          data: {
            kind: "array",
            items: [...items],
            swappingPair: [j, j + 1],
          },
          highlights: buildHighlights({
            [j]: "swap",
            [j + 1]: "swap",
          }),
          pointers: [
            { label: "j", index: j, tone: "pink" },
            { label: "j+1", index: j + 1, tone: "pink" },
          ],
          codeLine: 6,
          note: `Swapped ${left.value} and ${right.value}.`,
          detail: `Swapping adjacent elements restores local order and pushes ${left.value} one step closer to its final home.`,
          metrics: { comparisons, swaps },
        };
      }
    }

    sortedIndices.add(n - 1 - pass);

    if (!swapped) {
      for (let k = 0; k < n; k++) sortedIndices.add(k);
      yield {
        data: { kind: "array", items: [...items] },
        highlights: buildHighlights(),
        pointers: [],
        codeLine: 8,
        note: `Zero swaps in Pass ${pass + 1} — early exit! Array is already sorted.`,
        detail:
          "The early-exit flag (`swapped === false`) lets Bubble Sort finish in O(n) time on already-sorted inputs instead of doing redundant passes.",
        metrics: { comparisons, swaps },
      };
      return;
    }

    yield {
      data: { kind: "array", items: [...items] },
      highlights: buildHighlights(),
      pointers: [{ label: "locked", index: n - 1 - pass, tone: "lime" }],
      codeLine: 2,
      note: `Pass ${pass + 1} complete: ${items[n - 1 - pass].value} is now locked at index ${n - 1 - pass}.`,
      detail: `Because we always bubble the maximum value rightward, index ${n - 1 - pass} is guaranteed to hold its final value.`,
      metrics: { comparisons, swaps },
    };
  }

  for (let k = 0; k < n; k++) sortedIndices.add(k);

  yield {
    data: { kind: "array", items: [...items] },
    highlights: buildHighlights(),
    pointers: [],
    codeLine: 9,
    note: `Done! Sorted in ${comparisons} comparisons and ${swaps} swaps.`,
    detail:
      "Every element is now in its final ascending position. Try switching presets (Sorted vs Reversed) to see how dramatically the step count changes!",
    metrics: { comparisons, swaps },
  };
}
