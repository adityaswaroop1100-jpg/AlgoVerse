import { createArrayItems } from "../runner";
import type {
  ArraySnapshotData,
  CodeLine,
  HighlightKind,
  StepSnapshot,
} from "../types";

export const INSERTION_SORT_PSEUDOCODE: CodeLine[] = [
  { line: 1, text: "function insertionSort(arr):" },
  { line: 2, text: "  for i = 1 to n - 1:" },
  { line: 3, text: "    key = arr[i], j = i - 1" },
  { line: 4, text: "    while j >= 0 and arr[j] > key:" },
  { line: 5, text: "      swap(arr[j], arr[j + 1])" },
  { line: 6, text: "      j = j - 1" },
  { line: 7, text: "  return arr" },
];

export function* insertionSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const n = items.length;
  let comparisons = 0;
  let swaps = 0;

  const prefixSorted = (
    upto: number,
    extra: Record<number, HighlightKind> = {}
  ): Record<number, HighlightKind> => {
    const map: Record<number, HighlightKind> = {};
    for (let k = 0; k <= upto; k++) map[k] = "sorted";
    return { ...map, ...extra };
  };

  yield {
    data: { kind: "array", items: [...items] },
    highlights: { 0: "sorted" },
    pointers: [{ label: "sorted", index: 0, tone: "lime" }],
    codeLine: 1,
    note: `Starting Insertion Sort. Index 0 (${items[0]?.value}) is trivially sorted.`,
    detail:
      "Think of sorting playing cards in your hand: we grow a sorted prefix on the left, inserting each new card into its exact slot.",
    metrics: { comparisons, swaps },
  };

  for (let i = 1; i < n; i++) {
    let j = i;
    const keyVal = items[i].value;

    yield {
      data: { kind: "array", items: [...items] },
      highlights: prefixSorted(i - 1, { [i]: "active" }),
      pointers: [{ label: "key", index: i, tone: "violet" }],
      codeLine: 3,
      note: `Pick key = ${keyVal} at index ${i} to insert into the sorted left half.`,
      detail: `Elements [0..${i - 1}] are already sorted. We slide ${keyVal} leftward until it meets an element <= ${keyVal}.`,
      metrics: { comparisons, swaps },
    };

    while (j > 0) {
      comparisons++;
      yield {
        data: { kind: "array", items: [...items] },
        highlights: prefixSorted(i, {
          [j - 1]: "compare",
          [j]: "active",
        }),
        pointers: [
          { label: "j-1", index: j - 1, tone: "cyan" },
          { label: "key", index: j, tone: "violet" },
        ],
        codeLine: 4,
        note: `Compare ${items[j - 1].value} with key ${items[j].value}.`,
        detail:
          items[j - 1].value > items[j].value
            ? `${items[j - 1].value} > ${items[j].value}, so ${items[j - 1].value} shifts right to make room.`
            : `${items[j - 1].value} <= ${items[j].value} — found the exact insertion spot!`,
        metrics: { comparisons, swaps },
      };

      if (items[j - 1].value > items[j].value) {
        swaps++;
        [items[j - 1], items[j]] = [items[j], items[j - 1]];

        yield {
          data: {
            kind: "array",
            items: [...items],
            swappingPair: [j - 1, j],
          },
          highlights: prefixSorted(i, {
            [j - 1]: "swap",
            [j]: "swap",
          }),
          pointers: [{ label: "key", index: j - 1, tone: "pink" }],
          codeLine: 5,
          note: `Shift ${items[j].value} right; key ${keyVal} moves to index ${j - 1}.`,
          detail: `Moving key ${keyVal} left keeps the partial array sorted on both sides of the insertion point.`,
          metrics: { comparisons, swaps },
        };
        j--;
      } else {
        break;
      }
    }
  }

  yield {
    data: { kind: "array", items: [...items] },
    highlights: prefixSorted(n - 1),
    pointers: [],
    codeLine: 7,
    note: `Done! Insertion Sort finished in ${comparisons} comparisons and ${swaps} shifts.`,
    detail:
      "Notice how fast Insertion Sort is on 'Nearly Sorted' inputs — almost O(n)!",
    metrics: { comparisons, swaps },
  };
}
