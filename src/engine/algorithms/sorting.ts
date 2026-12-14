import { createArrayItems } from "../runner";
import type {
  ArraySnapshotData,
  CodeLine,
  HighlightKind,
  StepSnapshot,
} from "../types";

// ===================== SELECTION SORT =====================
export const SELECTION_SORT_CODE: CodeLine[] = [
  { line: 1, text: "function selectionSort(arr):" },
  { line: 2, text: "  for i = 0 to n - 2:" },
  { line: 3, text: "    minIdx = i" },
  { line: 4, text: "    for j = i + 1 to n - 1:" },
  { line: 5, text: "      if arr[j] < arr[minIdx]: minIdx = j" },
  { line: 6, text: "    if minIdx != i: swap(arr[i], arr[minIdx])" },
  { line: 7, text: "  return arr" },
];

export function* selectionSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const n = items.length;
  let comparisons = 0;
  let swaps = 0;

  const sortedPrefix = (
    end: number,
    extra: Record<number, HighlightKind> = {}
  ) => {
    const h: Record<number, HighlightKind> = {};
    for (let k = 0; k < end; k++) h[k] = "sorted";
    return { ...h, ...extra };
  };

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Starting Selection Sort on ${n} elements.`,
    detail:
      "Selection Sort grows a sorted left prefix by scanning the entire unsorted suffix for its minimum value and placing it with at most one swap per pass.",
    metrics: { comparisons, swaps },
  };

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    yield {
      data: { kind: "array", items: [...items] },
      highlights: sortedPrefix(i, { [minIdx]: "pivot" }),
      pointers: [
        { label: "i", index: i, tone: "violet" },
        { label: "min", index: minIdx, tone: "amber" },
      ],
      codeLine: 3,
      note: `Pass ${i + 1}: assume minimum is ${items[minIdx].value} at index ${i}.`,
      detail: `We will scan indices ${i + 1}..${n - 1} to see if any smaller value exists.`,
      metrics: { comparisons, swaps },
    };

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const smaller = items[j].value < items[minIdx].value;
      yield {
        data: { kind: "array", items: [...items] },
        highlights: sortedPrefix(i, { [minIdx]: "pivot", [j]: "compare" }),
        pointers: [
          { label: "min", index: minIdx, tone: "amber" },
          { label: "j", index: j, tone: "cyan" },
        ],
        codeLine: 5,
        note: `Compare ${items[j].value} with current min ${items[minIdx].value}.`,
        detail: smaller
          ? `${items[j].value} < ${items[minIdx].value} — update minIdx to ${j}!`
          : `${items[j].value} >= ${items[minIdx].value} — keep current min.`,
        metrics: { comparisons, swaps },
      };
      if (smaller) minIdx = j;
    }

    if (minIdx !== i) {
      swaps++;
      [items[i], items[minIdx]] = [items[minIdx], items[i]];
      yield {
        data: { kind: "array", items: [...items], swappingPair: [i, minIdx] },
        highlights: sortedPrefix(i, { [i]: "swap", [minIdx]: "swap" }),
        pointers: [
          { label: "i", index: i, tone: "pink" },
          { label: "min", index: minIdx, tone: "pink" },
        ],
        codeLine: 6,
        note: `Swap minimum ${items[i].value} directly into index ${i}.`,
        detail: `Selection Sort performs at most n - 1 swaps total — great when memory writes are costly.`,
        metrics: { comparisons, swaps },
      };
    }
  }

  yield {
    data: { kind: "array", items: [...items] },
    highlights: sortedPrefix(n),
    pointers: [],
    codeLine: 7,
    note: `Sorted! Completed in ${comparisons} comparisons and only ${swaps} swaps.`,
    detail: "Notice how few swaps Selection Sort used compared to Bubble Sort.",
    metrics: { comparisons, swaps },
  };
}

// ===================== MERGE SORT =====================
export const MERGE_SORT_CODE: CodeLine[] = [
  { line: 1, text: "function mergeSort(arr, l, r):" },
  { line: 2, text: "  if l >= r: return" },
  { line: 3, text: "  mid = (l + r) // 2" },
  { line: 4, text: "  mergeSort(arr, l, mid)" },
  { line: 5, text: "  mergeSort(arr, mid + 1, r)" },
  { line: 6, text: "  merge(arr, l, mid, r)" },
];

export function* mergeSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const n = items.length;
  let comparisons = 0;
  let swaps = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Starting Merge Sort (Divide & Conquer) on ${n} elements.`,
    detail:
      "Merge Sort recursively splits the array into halves until size 1, then merges sorted halves in O(n) per level -> guaranteed O(n log n).",
    metrics: { comparisons, swaps },
  };

  function* sortRange(
    l: number,
    r: number
  ): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);

    const splitHl: Record<number, HighlightKind> = {};
    for (let k = l; k <= mid; k++) splitHl[k] = "active";
    for (let k = mid + 1; k <= r; k++) splitHl[k] = "frontier";

    yield {
      data: { kind: "array", items: [...items] },
      highlights: splitHl,
      pointers: [
        { label: "L", index: l, tone: "violet" },
        { label: "mid", index: mid, tone: "amber" },
        { label: "R", index: r, tone: "cyan" },
      ],
      codeLine: 3,
      note: `Split [${l}..${r}] into [${l}..${mid}] and [${mid + 1}..${r}].`,
      detail: "Each split halves the subproblem size, giving log2(n) recursion depth.",
      metrics: { comparisons, swaps },
    };

    yield* sortRange(l, mid);
    yield* sortRange(mid + 1, r);

    // Merge step
    const left = items.slice(l, mid + 1);
    const right = items.slice(mid + 1, r + 1);
    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      comparisons++;
      if (left[i].value <= right[j].value) {
        items[k] = left[i++];
      } else {
        items[k] = right[j++];
      }
      swaps++;
      yield {
        data: { kind: "array", items: [...items] },
        highlights: { [k]: "compare" },
        pointers: [{ label: "write", index: k, tone: "cyan" }],
        codeLine: 6,
        note: `Merging [${l}..${r}]: placed ${items[k].value} at index ${k}.`,
        detail: "Comparing the front elements of both sorted halves picks the smaller one in O(1), keeping the sort stable.",
        metrics: { comparisons, swaps },
      };
      k++;
    }
    while (i < left.length) {
      items[k] = left[i++];
      swaps++;
      k++;
    }
    while (j < right.length) {
      items[k] = right[j++];
      swaps++;
      k++;
    }

    const mergedHl: Record<number, HighlightKind> = {};
    for (let idx = l; idx <= r; idx++) mergedHl[idx] = "sorted";
    yield {
      data: { kind: "array", items: [...items] },
      highlights: mergedHl,
      pointers: [
        { label: "L", index: l, tone: "lime" },
        { label: "R", index: r, tone: "lime" },
      ],
      codeLine: 6,
      note: `Merged subarray [${l}..${r}] is now sorted.`,
      detail: `Subarray [${l}..${r}] is in ascending order and ready to merge upward.`,
      metrics: { comparisons, swaps },
    };
  }

  yield* sortRange(0, n - 1);

  const allSorted: Record<number, HighlightKind> = {};
  for (let k = 0; k < n; k++) allSorted[k] = "sorted";
  yield {
    data: { kind: "array", items: [...items] },
    highlights: allSorted,
    pointers: [],
    codeLine: 6,
    note: `Merge Sort complete in ${comparisons} comparisons and ${swaps} writes!`,
    detail: "Guaranteed O(n log n) even on reverse-sorted inputs.",
    metrics: { comparisons, swaps },
  };
}

// ===================== QUICK SORT =====================
export const QUICK_SORT_CODE: CodeLine[] = [
  { line: 1, text: "function quickSort(arr, lo, hi):" },
  { line: 2, text: "  if lo >= hi: return" },
  { line: 3, text: "  p = partition(arr, lo, hi) // pivot = arr[hi]" },
  { line: 4, text: "  quickSort(arr, lo, p - 1)" },
  { line: 5, text: "  quickSort(arr, p + 1, hi)" },
];

export function* quickSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const n = items.length;
  const locked = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  const hlWithLocked = (extra: Record<number, HighlightKind> = {}) => {
    const h: Record<number, HighlightKind> = {};
    for (const idx of locked) h[idx] = "sorted";
    return { ...h, ...extra };
  };

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Starting Quick Sort (Lomuto Partition) on ${n} elements.`,
    detail:
      "Each partition chooses a pivot, places smaller items to its left and larger items to its right, locking the pivot in its final position.",
    metrics: { comparisons, swaps },
  };

  function* qs(
    lo: number,
    hi: number
  ): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
    if (lo > hi) return;
    if (lo === hi) {
      locked.add(lo);
      return;
    }

    const pivotVal = items[hi].value;
    let i = lo;

    yield {
      data: { kind: "array", items: [...items] },
      highlights: hlWithLocked({ [hi]: "pivot" }),
      pointers: [
        { label: "i", index: i, tone: "violet" },
        { label: "pivot", index: hi, tone: "amber" },
      ],
      codeLine: 3,
      note: `Partition [${lo}..${hi}] using pivot = ${pivotVal}.`,
      detail: `Everything <= ${pivotVal} will move left of boundary i.`,
      metrics: { comparisons, swaps },
    };

    for (let j = lo; j < hi; j++) {
      comparisons++;
      yield {
        data: { kind: "array", items: [...items] },
        highlights: hlWithLocked({ [hi]: "pivot", [j]: "compare" }),
        pointers: [
          { label: "i", index: i, tone: "violet" },
          { label: "j", index: j, tone: "cyan" },
          { label: "pivot", index: hi, tone: "amber" },
        ],
        codeLine: 3,
        note: `Compare ${items[j].value} with pivot ${pivotVal}.`,
        detail:
          items[j].value <= pivotVal
            ? `${items[j].value} <= ${pivotVal} -> move it into the left partition.`
            : `${items[j].value} > ${pivotVal} -> leave it on the right side.`,
        metrics: { comparisons, swaps },
      };

      if (items[j].value <= pivotVal) {
        if (i !== j) {
          swaps++;
          [items[i], items[j]] = [items[j], items[i]];
          yield {
            data: { kind: "array", items: [...items], swappingPair: [i, j] },
            highlights: hlWithLocked({ [hi]: "pivot", [i]: "swap", [j]: "swap" }),
            pointers: [
              { label: "i", index: i, tone: "pink" },
              { label: "j", index: j, tone: "pink" },
            ],
            codeLine: 3,
            note: `Swapped ${items[i].value} and ${items[j].value}.`,
            metrics: { comparisons, swaps },
          };
        }
        i++;
      }
    }

    if (i !== hi) {
      swaps++;
      [items[i], items[hi]] = [items[hi], items[i]];
    }
    locked.add(i);

    yield {
      data: { kind: "array", items: [...items] },
      highlights: hlWithLocked(),
      pointers: [{ label: "locked", index: i, tone: "lime" }],
      codeLine: 3,
      note: `Pivot ${pivotVal} is now locked at its final index ${i}!`,
      detail: `All elements left of ${i} are <= ${pivotVal} and all elements right of ${i} are > ${pivotVal}.`,
      metrics: { comparisons, swaps },
    };

    yield* qs(lo, i - 1);
    yield* qs(i + 1, hi);
  }

  yield* qs(0, n - 1);

  for (let k = 0; k < n; k++) locked.add(k);
  yield {
    data: { kind: "array", items: [...items] },
    highlights: hlWithLocked(),
    pointers: [],
    codeLine: 5,
    note: `Quick Sort complete in ${comparisons} comparisons and ${swaps} swaps!`,
    detail: "In-place with O(log n) average recursion depth.",
    metrics: { comparisons, swaps },
  };
}

// ===================== HEAP SORT =====================
export const HEAP_SORT_CODE: CodeLine[] = [
  { line: 1, text: "function heapSort(arr):" },
  { line: 2, text: "  buildMaxHeap(arr)" },
  { line: 3, text: "  for end = n - 1 down to 1:" },
  { line: 4, text: "    swap(arr[0], arr[end])" },
  { line: 5, text: "    siftDown(arr, 0, end)" },
];

export function* heapSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const n = items.length;
  const locked = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  const hl = (extra: Record<number, HighlightKind> = {}) => {
    const h: Record<number, HighlightKind> = {};
    for (const idx of locked) h[idx] = "sorted";
    return { ...h, ...extra };
  };

  function* siftDown(
    root: number,
    size: number
  ): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
    let curr = root;
    while (2 * curr + 1 < size) {
      let largest = curr;
      const left = 2 * curr + 1;
      const right = 2 * curr + 2;
      comparisons++;
      if (items[left].value > items[largest].value) largest = left;
      if (right < size) {
        comparisons++;
        if (items[right].value > items[largest].value) largest = right;
      }
      if (largest === curr) break;
      swaps++;
      [items[curr], items[largest]] = [items[largest], items[curr]];
      yield {
        data: { kind: "array", items: [...items], swappingPair: [curr, largest] },
        highlights: hl({ [curr]: "swap", [largest]: "swap" }),
        pointers: [
          { label: "parent", index: curr, tone: "violet" },
          { label: "child", index: largest, tone: "pink" },
        ],
        codeLine: 5,
        note: `Sift down: swapped ${items[curr].value} above ${items[largest].value} to preserve max-heap.`,
        detail: "In a max-heap, every parent node at index i must be >= its children at 2i+1 and 2i+2.",
        metrics: { comparisons, swaps },
      };
      curr = largest;
    }
  }

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 2,
    note: `Building a Max-Heap in-place on ${n} elements.`,
    detail: "Bottom-up heapify takes only O(n) time!",
    metrics: { comparisons, swaps },
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* siftDown(i, n);
  }

  for (let end = n - 1; end > 0; end--) {
    swaps++;
    [items[0], items[end]] = [items[end], items[0]];
    locked.add(end);
    yield {
      data: { kind: "array", items: [...items], swappingPair: [0, end] },
      highlights: hl({ [0]: "active" }),
      pointers: [
        { label: "root", index: 0, tone: "cyan" },
        { label: "locked", index: end, tone: "lime" },
      ],
      codeLine: 4,
      note: `Extracted max ${items[end].value} to index ${end}; shrinking heap to size ${end}.`,
      detail: "Swapping the heap root to the end locks the largest remaining item with O(1) extra space.",
      metrics: { comparisons, swaps },
    };
    yield* siftDown(0, end);
  }

  locked.add(0);
  yield {
    data: { kind: "array", items: [...items] },
    highlights: hl(),
    pointers: [],
    codeLine: 5,
    note: `Heap Sort finished in ${comparisons} comparisons and ${swaps} swaps!`,
    detail: "Guaranteed O(n log n) worst-case time AND O(1) extra space.",
    metrics: { comparisons, swaps },
  };
}

// ===================== COUNTING SORT =====================
export const COUNTING_SORT_CODE: CodeLine[] = [
  { line: 1, text: "function countingSort(arr):" },
  { line: 2, text: "  count = array of zeros (size max(arr) + 1)" },
  { line: 3, text: "  for x in arr: count[x] += 1" },
  { line: 4, text: "  rebuild arr in order from count buckets" },
];

export function* countingSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  let comparisons = 0;
  let swaps = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 2,
    note: "Counting Sort tallies frequencies without comparing any two elements!",
    detail: "Because it avoids pairwise comparisons, it breaks the O(n log n) lower bound when the value range k is small.",
    metrics: { comparisons, swaps },
  };

  const buckets = new Map<number, typeof items>();
  for (let i = 0; i < items.length; i++) {
    const val = items[i].value;
    const list = buckets.get(val) ?? [];
    list.push(items[i]);
    buckets.set(val, list);
    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [i]: "active" },
      pointers: [{ label: "count++", index: i, tone: "cyan" }],
      codeLine: 3,
      note: `Tally value ${val} into bucket[${val}] (count = ${list.length}).`,
      metrics: { comparisons, swaps },
    };
  }

  const sortedKeys = Array.from(buckets.keys()).sort((a, b) => a - b);
  let writeIdx = 0;
  const output = [...items];
  const sortedHl: Record<number, HighlightKind> = {};

  for (const key of sortedKeys) {
    for (const item of buckets.get(key)!) {
      output[writeIdx] = item;
      sortedHl[writeIdx] = "sorted";
      swaps++;
      yield {
        data: { kind: "array", items: [...output] },
        highlights: { ...sortedHl, [writeIdx]: "compare" },
        pointers: [{ label: "out", index: writeIdx, tone: "lime" }],
        codeLine: 4,
        note: `Write ${item.value} directly from bucket[${key}] to index ${writeIdx}.`,
        detail: "Zero element comparisons needed — pure O(n + k) linear time!",
        metrics: { comparisons, swaps },
      };
      writeIdx++;
    }
  }

  yield {
    data: { kind: "array", items: [...output] },
    highlights: sortedHl,
    pointers: [],
    codeLine: 4,
    note: `Counting Sort complete with 0 comparisons and ${swaps} bucket placements!`,
    metrics: { comparisons, swaps },
  };
}

// ===================== RADIX SORT =====================
export const RADIX_SORT_CODE: CodeLine[] = [
  { line: 1, text: "function radixSort(arr):" },
  { line: 2, text: "  for exp = 1, 10, 100 ... while max // exp > 0:" },
  { line: 3, text: "    stableCountingSortByDigit(arr, exp)" },
];

export function* radixSortGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  let items = createArrayItems(input);
  const maxVal = Math.max(...items.map((i) => i.value), 1);
  let swaps = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Radix Sort sorts digit by digit from ones place up to the highest digit.",
    detail: "Each digit pass is stable, so ties preserve order from previous digits.",
    metrics: { comparisons: 0, swaps },
  };

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const placeName = exp === 1 ? "ones" : exp === 10 ? "tens" : `${exp}s`;
    const buckets: (typeof items)[] = Array.from({ length: 10 }, () => []);
    for (const item of items) {
      const digit = Math.floor(item.value / exp) % 10;
      buckets[digit].push(item);
    }
    items = buckets.flat();
    swaps += items.length;

    const hl: Record<number, HighlightKind> = {};
    items.forEach((_, idx) => (hl[idx] = "compare"));
    yield {
      data: { kind: "array", items: [...items] },
      highlights: hl,
      pointers: [],
      codeLine: 3,
      note: `Completed stable pass by the ${placeName} digit (exp = ${exp}).`,
      detail: `Array is now ordered by its last ${String(exp).length} digit(s).`,
      metrics: { comparisons: 0, swaps },
    };
  }

  const allSorted: Record<number, HighlightKind> = {};
  items.forEach((_, idx) => (allSorted[idx] = "sorted"));
  yield {
    data: { kind: "array", items: [...items] },
    highlights: allSorted,
    pointers: [],
    codeLine: 3,
    note: "Radix Sort complete in O(d(n + b)) time with 0 element comparisons!",
    metrics: { comparisons: 0, swaps },
  };
}
