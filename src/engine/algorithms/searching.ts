import { createArrayItems } from "../runner";
import type {
  ArraySnapshotData,
  CodeLine,
  HighlightKind,
  StepSnapshot,
} from "../types";

// ===================== LINEAR SEARCH =====================
export const LINEAR_SEARCH_CODE: CodeLine[] = [
  { line: 1, text: "function linearSearch(arr, target):" },
  { line: 2, text: "  for i = 0 to n - 1:" },
  { line: 3, text: "    if arr[i] == target: return i" },
  { line: 4, text: "  return -1" },
];

export function* linearSearchGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const target = items[Math.min(items.length - 2, Math.floor(items.length * 0.65))]?.value ?? items[0].value;
  let comparisons = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Searching for target = ${target} sequentially from index 0.`,
    detail: "Linear Search works on unsorted data because it checks every element one by one.",
    metrics: { comparisons, swaps: 0 },
  };

  for (let i = 0; i < items.length; i++) {
    comparisons++;
    const hit = items[i].value === target;
    const hl: Record<number, HighlightKind> = {};
    for (let k = 0; k < i; k++) hl[k] = "eliminated";
    hl[i] = hit ? "found" : "compare";

    yield {
      data: { kind: "array", items: [...items] },
      highlights: hl,
      pointers: [{ label: hit ? "found!" : "i", index: i, tone: hit ? "lime" : "cyan" }],
      codeLine: 3,
      note: hit
        ? `Found target ${target} at index ${i} after ${comparisons} comparisons!`
        : `Index ${i} holds ${items[i].value} != ${target} -> move right.`,
      metrics: { comparisons, swaps: 0 },
    };

    if (hit) return;
  }
}

// ===================== BINARY SEARCH =====================
export const BINARY_SEARCH_CODE: CodeLine[] = [
  { line: 1, text: "function binarySearch(sortedArr, target):" },
  { line: 2, text: "  low = 0, high = n - 1" },
  { line: 3, text: "  while low <= high:" },
  { line: 4, text: "    mid = (low + high) // 2" },
  { line: 5, text: "    if arr[mid] == target: return mid" },
  { line: 6, text: "    if arr[mid] < target: low = mid + 1" },
  { line: 7, text: "    else: high = mid - 1" },
  { line: 8, text: "  return -1" },
];

export function* binarySearchGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const sorted = [...input].sort((a, b) => a - b);
  const items = createArrayItems(sorted);
  const target = items[Math.floor(items.length * 0.7)]?.value ?? items[0].value;
  let low = 0;
  let high = items.length - 1;
  let comparisons = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [
      { label: "low", index: low, tone: "violet" },
      { label: "high", index: high, tone: "amber" },
    ],
    codeLine: 2,
    note: `Binary Search on sorted array for target = ${target}.`,
    detail: "Each probe eliminates half of the remaining candidates, finishing in O(log n).",
    metrics: { comparisons, swaps: 0 },
  };

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons++;
    const hl: Record<number, HighlightKind> = {};
    for (let k = 0; k < items.length; k++) {
      if (k < low || k > high) hl[k] = "eliminated";
    }
    const val = items[mid].value;
    hl[mid] = val === target ? "found" : "compare";

    yield {
      data: { kind: "array", items: [...items] },
      highlights: hl,
      pointers: [
        { label: "low", index: low, tone: "violet" },
        { label: "mid", index: mid, tone: val === target ? "lime" : "cyan" },
        { label: "high", index: high, tone: "amber" },
      ],
      codeLine: val === target ? 5 : val < target ? 6 : 7,
      note:
        val === target
          ? `Found ${target} at index ${mid} in just ${comparisons} comparison(s)!`
          : val < target
            ? `arr[${mid}] = ${val} < ${target} -> discard left half (low = ${mid + 1}).`
            : `arr[${mid}] = ${val} > ${target} -> discard right half (high = ${mid - 1}).`,
      detail:
        val === target
          ? "Notice how quickly halving shrinks the search space compared to Linear Search."
          : "Because the array is sorted, every element on the discarded side is guaranteed not to match.",
      metrics: { comparisons, swaps: 0 },
    };

    if (val === target) return;
    if (val < target) low = mid + 1;
    else high = mid - 1;
  }
}

// ===================== JUMP SEARCH =====================
export const JUMP_SEARCH_CODE: CodeLine[] = [
  { line: 1, text: "function jumpSearch(sortedArr, target):" },
  { line: 2, text: "  step = floor(sqrt(n)), prev = 0" },
  { line: 3, text: "  while arr[min(step, n) - 1] < target: jump forward" },
  { line: 4, text: "  linear scan inside [prev .. min(step, n) - 1]" },
];

export function* jumpSearchGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const sorted = [...input].sort((a, b) => a - b);
  const items = createArrayItems(sorted);
  const n = items.length;
  const target = items[Math.max(1, n - 2)].value;
  const block = Math.max(2, Math.floor(Math.sqrt(n)));
  let prev = 0;
  let curr = block;
  let comparisons = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [{ label: "prev", index: 0, tone: "violet" }],
    codeLine: 2,
    note: `Jump Search for target = ${target} using block size √n = ${block}.`,
    metrics: { comparisons, swaps: 0 },
  };

  while (prev < n && items[Math.min(curr, n) - 1].value < target) {
    comparisons++;
    const probe = Math.min(curr, n) - 1;
    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [probe]: "compare" },
      pointers: [{ label: "jump", index: probe, tone: "amber" }],
      codeLine: 3,
      note: `Jump to index ${probe} (${items[probe].value} < ${target}) -> skip entire block!`,
      metrics: { comparisons, swaps: 0 },
    };
    prev = curr;
    curr += block;
  }

  for (let i = prev; i < Math.min(curr, n); i++) {
    comparisons++;
    const hit = items[i].value === target;
    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [i]: hit ? "found" : "compare" },
      pointers: [{ label: hit ? "found" : "scan", index: i, tone: hit ? "lime" : "cyan" }],
      codeLine: 4,
      note: hit
        ? `Found ${target} at index ${i} in ${comparisons} checks!`
        : `Linear scan inside block: arr[${i}] = ${items[i].value}.`,
      metrics: { comparisons, swaps: 0 },
    };
    if (hit) return;
  }
}

// ===================== INTERPOLATION SEARCH =====================
export const INTERPOLATION_SEARCH_CODE: CodeLine[] = [
  { line: 1, text: "function interpolationSearch(arr, target):" },
  { line: 2, text: "  pos = lo + ((target - arr[lo]) * (hi - lo)) // (arr[hi] - arr[lo])" },
  { line: 3, text: "  if arr[pos] == target: return pos" },
  { line: 4, text: "  narrow [lo..hi] around pos" },
];

export function* interpolationSearchGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const sorted = [...input].sort((a, b) => a - b);
  const items = createArrayItems(sorted);
  const target = items[Math.floor(items.length * 0.75)]?.value ?? items[0].value;
  let lo = 0;
  let hi = items.length - 1;
  let comparisons = 0;

  while (
    lo <= hi &&
    target >= items[lo].value &&
    target <= items[hi].value
  ) {
    const denom = items[hi].value - items[lo].value;
    const pos =
      denom === 0
        ? lo
        : lo + Math.floor(((target - items[lo].value) * (hi - lo)) / denom);
    comparisons++;
    const hit = items[pos].value === target;

    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [pos]: hit ? "found" : "compare" },
      pointers: [
        { label: "lo", index: lo, tone: "violet" },
        { label: "est", index: pos, tone: hit ? "lime" : "cyan" },
        { label: "hi", index: hi, tone: "amber" },
      ],
      codeLine: hit ? 3 : 2,
      note: hit
        ? `Proportional jump landed directly on ${target} at index ${pos} (${comparisons} probe)!`
        : `Estimated pos = ${pos} (value ${items[pos].value}) vs target ${target}.`,
      detail: "On uniformly distributed sorted numbers, Interpolation Search averages O(log log n).",
      metrics: { comparisons, swaps: 0 },
    };

    if (hit) return;
    if (items[pos].value < target) lo = pos + 1;
    else hi = pos - 1;
  }
}
