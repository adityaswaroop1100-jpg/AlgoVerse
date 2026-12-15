import { createArrayItems } from "../runner";
import type {
  ArraySnapshotData,
  CodeLine,
  HighlightKind,
  StepSnapshot,
} from "../types";

// ===================== 1. KADANE'S ALGORITHM =====================
export const KADANE_CODE: CodeLine[] = [
  { line: 1, text: "function maxSubarray(nums):" },
  { line: 2, text: "  curr = nums[0]; best = nums[0]" },
  { line: 3, text: "  for i = 1 to n - 1:" },
  { line: 4, text: "    curr = max(nums[i], curr + nums[i])" },
  { line: 5, text: "    best = max(best, curr)" },
  { line: 6, text: "  return best" },
];

export function* kadanesGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  // Include negative dips so Kadane's reset behavior is visually obvious while respecting input.length
  const raw = input.some((v) => v < 0)
    ? input
    : input.map((v, i) => (i % 3 === 1 ? -Math.max(2, v % 12) : Math.max(1, v % 15)));
  const items = createArrayItems(raw);
  let curr = items[0].value;
  let best = items[0].value;
  let start = 0;
  let bestStart = 0;
  let bestEnd = 0;
  let ops = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: { 0: "active" },
    pointers: [{ index: 0, label: "i", tone: "cyan" }],
    codeLine: 2,
    note: `Start with curr = ${curr}, best = ${best} at index 0.`,
    detail: "Kadane's Algorithm decides at each step: extend the current subarray or start fresh.",
    metrics: { comparisons: ops, swaps: 0 },
  };

  for (let i = 1; i < items.length; i++) {
    ops++;
    const val = items[i].value;
    const extend = curr + val;
    if (val > extend) {
      curr = val;
      start = i;
    } else {
      curr = extend;
    }

    const hl: Record<number, HighlightKind> = {};
    for (let k = start; k <= i; k++) hl[k] = "active";
    hl[i] = "compare";

    yield {
      data: { kind: "array", items: [...items] },
      highlights: hl,
      pointers: [
        { index: start, label: "start", tone: "amber" },
        { index: i, label: "i", tone: "cyan" },
      ],
      codeLine: 4,
      note:
        val > extend
          ? `Index ${i} (${val}): previous sum was negative, so reset subarray to [${i}..${i}] (curr = ${curr}).`
          : `Index ${i} (${val}): extend subarray [${start}..${i}] -> curr = ${curr}.`,
      metrics: { comparisons: ops, swaps: 0 },
    };

    if (curr > best) {
      best = curr;
      bestStart = start;
      bestEnd = i;
    }
  }

  const finalHl: Record<number, HighlightKind> = {};
  for (let k = bestStart; k <= bestEnd; k++) finalHl[k] = "sorted";

  yield {
    data: { kind: "array", items: [...items] },
    highlights: finalHl,
    pointers: [
      { index: bestStart, label: "bestL", tone: "lime" },
      { index: bestEnd, label: "bestR", tone: "lime" },
    ],
    codeLine: 6,
    note: `Done! Maximum contiguous subarray [${bestStart}..${bestEnd}] has sum = ${best}.`,
    metrics: { comparisons: ops, swaps: 0 },
  };
}

// ===================== 2. SLIDING WINDOW =====================
export const SLIDING_WINDOW_CODE: CodeLine[] = [
  { line: 1, text: "function maxWindowSum(arr, k):" },
  { line: 2, text: "  windowSum = sum(arr[0..k-1]); best = windowSum" },
  { line: 3, text: "  for r = k to n - 1:" },
  { line: 4, text: "    windowSum += arr[r] - arr[r - k]" },
  { line: 5, text: "    best = max(best, windowSum)" },
  { line: 6, text: "  return best" },
];

export function* slidingWindowGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const k = Math.min(3, Math.max(2, Math.floor(items.length / 3)));
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += items[i].value;
  let best = windowSum;
  let bestStart = 0;
  let ops = 0;

  const initHl: Record<number, HighlightKind> = {};
  for (let i = 0; i < k; i++) initHl[i] = "active";

  yield {
    data: { kind: "array", items: [...items] },
    highlights: initHl,
    pointers: [
      { index: 0, label: "L", tone: "amber" },
      { index: k - 1, label: "R", tone: "cyan" },
    ],
    codeLine: 2,
    note: `Initial window [0..${k - 1}] sum = ${windowSum}.`,
    detail: "Sliding Window slides in O(1) per step by adding the incoming right element and subtracting the outgoing left element.",
    metrics: { comparisons: ops, swaps: 0 },
  };

  for (let r = k; r < items.length; r++) {
    ops++;
    const l = r - k + 1;
    windowSum += items[r].value - items[r - k].value;
    if (windowSum > best) {
      best = windowSum;
      bestStart = l;
    }

    const hl: Record<number, HighlightKind> = {};
    hl[r - k] = "eliminated";
    for (let i = l; i <= r; i++) hl[i] = "active";
    hl[r] = "compare";

    yield {
      data: { kind: "array", items: [...items] },
      highlights: hl,
      pointers: [
        { index: l, label: "L", tone: "amber" },
        { index: r, label: "R", tone: "cyan" },
      ],
      codeLine: 4,
      note: `Slide to [${l}..${r}]: +${items[r].value} - ${items[r - k].value} -> windowSum = ${windowSum}, best = ${best}.`,
      metrics: { comparisons: ops, swaps: 0 },
    };
  }

  const doneHl: Record<number, HighlightKind> = {};
  for (let i = bestStart; i < bestStart + k; i++) doneHl[i] = "sorted";

  yield {
    data: { kind: "array", items: [...items] },
    highlights: doneHl,
    pointers: [
      { index: bestStart, label: "bestL", tone: "lime" },
      { index: bestStart + k - 1, label: "bestR", tone: "lime" },
    ],
    codeLine: 6,
    note: `Done! Best window of size ${k} is [${bestStart}..${bestStart + k - 1}] with sum = ${best}.`,
    metrics: { comparisons: ops, swaps: 0 },
  };
}

// ===================== 3. TWO POINTERS =====================
export const TWO_POINTERS_CODE: CodeLine[] = [
  { line: 1, text: "function twoSumSorted(arr, target):" },
  { line: 2, text: "  l = 0; r = n - 1" },
  { line: 3, text: "  while l < r:" },
  { line: 4, text: "    sum = arr[l] + arr[r]" },
  { line: 5, text: "    if sum == target: return [l, r]" },
  { line: 6, text: "    if sum < target: l++ else r--" },
];

export function* twoPointersGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const sorted = [...input].sort((a, b) => a - b);
  const items = createArrayItems(sorted);
  let l = 0;
  let r = items.length - 1;
  const pickA = Math.min(1, items.length - 1);
  const pickB = Math.max(pickA + 1, items.length - 2);
  const target = (items[pickA]?.value ?? 0) + (items[pickB]?.value ?? 0);
  let ops = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: { [l]: "compare", [r]: "compare" },
    pointers: [
      { index: l, label: "L", tone: "cyan" },
      { index: r, label: "R", tone: "amber" },
    ],
    codeLine: 2,
    note: `Find pair summing to target = ${target} in sorted array.`,
    detail: "Because the array is sorted, sum < target means move L right; sum > target means move R left.",
    metrics: { comparisons: ops, swaps: 0 },
  };

  while (l < r) {
    ops++;
    const sum = items[l].value + items[r].value;
    if (sum === target) {
      yield {
        data: { kind: "array", items: [...items] },
        highlights: { [l]: "found", [r]: "found" },
        pointers: [
          { index: l, label: "L", tone: "lime" },
          { index: r, label: "R", tone: "lime" },
        ],
        codeLine: 5,
        note: `Found! arr[${l}] (${items[l].value}) + arr[${r}] (${items[r].value}) == ${target}.`,
        metrics: { comparisons: ops, swaps: 0 },
      };
      return;
    }

    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [l]: "compare", [r]: "compare" },
      pointers: [
        { index: l, label: "L", tone: "cyan" },
        { index: r, label: "R", tone: "amber" },
      ],
      codeLine: 6,
      note:
        sum < target
          ? `sum = ${sum} < ${target} -> move L right.`
          : `sum = ${sum} > ${target} -> move R left.`,
      metrics: { comparisons: ops, swaps: 0 },
    };

    if (sum < target) l++;
    else r--;
  }
}

// ===================== 4. DUTCH NATIONAL FLAG =====================
export const DNF_CODE: CodeLine[] = [
  { line: 1, text: "function sort012(arr):" },
  { line: 2, text: "  low = 0; mid = 0; high = n - 1" },
  { line: 3, text: "  while mid <= high:" },
  { line: 4, text: "    if arr[mid] == 0: swap(low++, mid++)" },
  { line: 5, text: "    elif arr[mid] == 1: mid++" },
  { line: 6, text: "    else: swap(mid, high--)" },
];

export function* dutchNationalFlagGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const normalized = input.every((v) => v === 0 || v === 1 || v === 2)
    ? [...input]
    : input.map((v) => Math.abs(Math.round(v)) % 3);
  const items = createArrayItems(normalized);
  let low = 0;
  let mid = 0;
  let high = items.length - 1;
  let swaps = 0;
  let ops = 0;

  while (mid <= high) {
    ops++;
    const val = items[mid].value;
    if (val === 0) {
      [items[low], items[mid]] = [items[mid], items[low]];
      swaps++;
      yield {
        data: { kind: "array", items: [...items], swappingPair: [low, mid] },
        highlights: { [low]: "swap", [mid]: "swap" },
        pointers: [
          { index: low, label: "low", tone: "lime" },
          { index: mid, label: "mid", tone: "cyan" },
          { index: high, label: "high", tone: "amber" },
        ],
        codeLine: 4,
        note: `arr[mid] == 0: swap low (${low}) & mid (${mid}), advance both.`,
        metrics: { comparisons: ops, swaps },
      };
      low++;
      mid++;
    } else if (val === 1) {
      yield {
        data: { kind: "array", items: [...items] },
        highlights: { [mid]: "compare" },
        pointers: [
          { index: low, label: "low", tone: "lime" },
          { index: mid, label: "mid", tone: "cyan" },
          { index: high, label: "high", tone: "amber" },
        ],
        codeLine: 5,
        note: `arr[mid] == 1: already in middle region, advance mid.`,
        metrics: { comparisons: ops, swaps },
      };
      mid++;
    } else {
      [items[mid], items[high]] = [items[high], items[mid]];
      swaps++;
      yield {
        data: { kind: "array", items: [...items], swappingPair: [mid, high] },
        highlights: { [mid]: "swap", [high]: "swap" },
        pointers: [
          { index: low, label: "low", tone: "lime" },
          { index: mid, label: "mid", tone: "cyan" },
          { index: high, label: "high", tone: "amber" },
        ],
        codeLine: 6,
        note: `arr[mid] == 2: swap mid (${mid}) & high (${high}), shrink high.`,
        metrics: { comparisons: ops, swaps },
      };
      high--;
    }
  }

  const doneHl: Record<number, HighlightKind> = {};
  for (let i = 0; i < items.length; i++) doneHl[i] = "sorted";
  yield {
    data: { kind: "array", items: [...items] },
    highlights: doneHl,
    pointers: [],
    codeLine: 3,
    note: `Done! 0s, 1s, and 2s partitioned in a single O(N) pass with ${swaps} swaps.`,
    metrics: { comparisons: ops, swaps },
  };
}

// ===================== 5. UNION-FIND (DISJOINT SET UNION) =====================
export const UNION_FIND_CODE: CodeLine[] = [
  { line: 1, text: "function find(x):" },
  { line: 2, text: "  if parent[x] != x: parent[x] = find(parent[x])" },
  { line: 3, text: "  return parent[x]" },
  { line: 4, text: "function union(a, b):" },
  { line: 5, text: "  ra = find(a); rb = find(b)" },
  { line: 6, text: "  if ra != rb: parent[rb] = ra" },
];

export function* unionFindGenerator(
  input?: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const n = Math.max(4, Math.min(12, input?.length ?? 7));
  const parent = Array.from({ length: n }, (_, i) => i);
  const opsList: [number, number][] = [];
  for (let i = 0; i + 1 < n; i += 2) {
    opsList.push([i, i + 1]);
  }
  for (let i = 1; i + 2 < n; i += 2) {
    opsList.push([i, i + 2]);
  }

  const find = (x: number): number => {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  };

  yield {
    data: { kind: "array", items: createArrayItems(parent) },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Each node i starts as its own root: parent[i] = i.",
    detail: "Bars show each element's current parent/root ID after Union-by-rank + Path Compression.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  let step = 0;
  for (const [a, b] of opsList) {
    step++;
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[rb] = ra;
    // Compress for clean visualization
    for (let i = 0; i < parent.length; i++) find(i);

    yield {
      data: { kind: "array", items: createArrayItems(parent) },
      highlights: { [a]: "active", [b]: "compare", [ra]: "sorted" },
      pointers: [
        { index: a, label: "a", tone: "cyan" },
        { index: b, label: "b", tone: "amber" },
      ],
      codeLine: 6,
      note: `union(${a}, ${b}): merged root ${rb} into root ${ra}.`,
      metrics: { comparisons: step, swaps: step },
    };
  }
}

// ===================== 6. MONOTONIC STACK =====================
export const MONOTONIC_STACK_CODE: CodeLine[] = [
  { line: 1, text: "function nextGreater(nums):" },
  { line: 2, text: "  stack = []; ans = [-1] * n" },
  { line: 3, text: "  for i = 0 to n - 1:" },
  { line: 4, text: "    while stack and nums[i] > nums[stack[-1]]:" },
  { line: 5, text: "      ans[stack.pop()] = nums[i]" },
  { line: 6, text: "    stack.push(i)" },
];

export function* monotonicStackGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const stack: number[] = [];
  const ans = new Array(items.length).fill(-1);
  let ops = 0;

  for (let i = 0; i < items.length; i++) {
    while (stack.length > 0 && items[i].value > items[stack[stack.length - 1]].value) {
      ops++;
      const popped = stack.pop()!;
      ans[popped] = items[i].value;
      yield {
        data: { kind: "array", items: [...items] },
        highlights: { [popped]: "found", [i]: "compare" },
        pointers: [
          { index: popped, label: "resolved", tone: "lime" },
          { index: i, label: "i", tone: "cyan" },
        ],
        codeLine: 5,
        note: `${items[i].value} > ${items[popped].value}: Next Greater for index ${popped} is ${items[i].value}!`,
        metrics: { comparisons: ops, swaps: 0 },
      };
    }
    stack.push(i);
    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [i]: "active" },
      pointers: [{ index: i, label: "push", tone: "amber" }],
      codeLine: 6,
      note: `Push index ${i} (${items[i].value}) onto decreasing monotonic stack.`,
      metrics: { comparisons: ops, swaps: 0 },
    };
  }
}

// ===================== 7. QUICKSELECT (KTH SMALLEST) =====================
export const QUICKSELECT_CODE: CodeLine[] = [
  { line: 1, text: "function quickselect(arr, l, r, k):" },
  { line: 2, text: "  p = partition(arr, l, r)" },
  { line: 3, text: "  if p == k: return arr[p]" },
  { line: 4, text: "  if p < k: return quickselect(arr, p + 1, r, k)" },
  { line: 5, text: "  else: return quickselect(arr, l, p - 1, k)" },
];

export function* quickselectGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const items = createArrayItems(input);
  const k = Math.floor(items.length / 2); // Find median (kth smallest)
  let l = 0;
  let r = items.length - 1;
  let ops = 0;
  let swaps = 0;

  while (l <= r) {
    const pivotVal = items[r].value;
    let store = l;
    for (let j = l; j < r; j++) {
      ops++;
      if (items[j].value <= pivotVal) {
        if (store !== j) {
          [items[store], items[j]] = [items[j], items[store]];
          swaps++;
        }
        store++;
      }
    }
    [items[store], items[r]] = [items[r], items[store]];
    swaps++;

    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [store]: store === k ? "found" : "pivot" },
      pointers: [{ index: store, label: "pivot", tone: "amber" }],
      codeLine: 2,
      note: `Pivot ${pivotVal} settled at index ${store} (target k = ${k}).`,
      metrics: { comparisons: ops, swaps },
    };

    if (store === k) {
      yield {
        data: { kind: "array", items: [...items] },
        highlights: { [k]: "sorted" },
        pointers: [{ index: k, label: `k=${k}`, tone: "lime" }],
        codeLine: 3,
        note: `Found! The ${k + 1}-th smallest element is ${items[k].value} at index ${k}.`,
        metrics: { comparisons: ops, swaps },
      };
      return;
    }
    if (store < k) l = store + 1;
    else r = store - 1;
  }
}

// ===================== 8. BIT MANIPULATION (XOR SINGLE NUMBER) =====================
export const BIT_XOR_CODE: CodeLine[] = [
  { line: 1, text: "function singleNumber(nums):" },
  { line: 2, text: "  ans = 0" },
  { line: 3, text: "  for x in nums:" },
  { line: 4, text: "    ans ^= x  // duplicates cancel: x ^ x = 0" },
  { line: 5, text: "  return ans" },
];

export function* bitManipulationGenerator(
  input: number[]
): Generator<StepSnapshot<ArraySnapshotData>, void, unknown> {
  const arr =
    input.length >= 5 && input.length % 2 === 1
      ? input
      : [4, 1, 2, 1, 2, 7, 4];
  const items = createArrayItems(arr);
  let acc = 0;

  yield {
    data: { kind: "array", items: [...items] },
    highlights: {},
    pointers: [],
    codeLine: 2,
    note: "Initialize XOR accumulator ans = 0. Equal pairs cancel out (x ^ x = 0).",
    metrics: { comparisons: 0, swaps: 0 },
  };

  for (let i = 0; i < items.length; i++) {
    const x = items[i].value;
    acc ^= x;
    yield {
      data: { kind: "array", items: [...items] },
      highlights: { [i]: "active" },
      pointers: [{ index: i, label: "x", tone: "cyan" }],
      codeLine: 4,
      note: `ans = ans ^ ${x} -> ${acc} (binary ${acc.toString(2).padStart(4, "0")}).`,
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }

  const singleIdx = items.findIndex((it) => it.value === acc);
  yield {
    data: { kind: "array", items: [...items] },
    highlights: singleIdx >= 0 ? { [singleIdx]: "found" } : {},
    pointers:
      singleIdx >= 0
        ? [{ index: singleIdx, label: "unique", tone: "lime" }]
        : [],
    codeLine: 5,
    note: `Done! Every duplicate cancelled out, leaving unique element = ${acc}.`,
    metrics: { comparisons: items.length, swaps: 0 },
  };
}
