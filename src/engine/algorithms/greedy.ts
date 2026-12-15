import type {
  CodeLine,
  DPSnapshotData,
  GraphSnapshotData,
  StepSnapshot,
} from "../types";

// ===================== ACTIVITY SELECTION =====================
export const ACTIVITY_CODE: CodeLine[] = [
  { line: 1, text: "sort activities by finish time ascending" },
  { line: 2, text: "pick first activity; lastEnd = act[0].end" },
  { line: 3, text: "for act in rest: if act.start >= lastEnd: select(act)" },
];

export function* activitySelectionGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const allActs = [
    { id: "A1", s: 1, e: 3 },
    { id: "A2", s: 2, e: 5 },
    { id: "A3", s: 4, e: 6 },
    { id: "A4", s: 5, e: 8 },
    { id: "A5", s: 7, e: 9 },
    { id: "A6", s: 8, e: 11 },
    { id: "A7", s: 10, e: 12 },
    { id: "A8", s: 11, e: 14 },
  ];
  const count = Math.max(3, Math.min(allActs.length, input?.length ?? 5));
  const acts = allActs.slice(0, count);
  const status: (string | null)[] = acts.map(() => "?");
  let lastEnd = -1;

  for (let i = 0; i < acts.length; i++) {
    const a = acts[i];
    const ok = a.s >= lastEnd;
    status[i] = ok ? "PICK" : "SKIP";
    if (ok) lastEnd = a.e;

    yield {
      data: {
        kind: "dp",
        rowLabels: ["Interval", "Decision"],
        colLabels: acts.map((x) => x.id),
        table: [acts.map((x) => `[${x.s},${x.e}]`), [...status]],
        activeCell: [1, i],
      },
      highlights: {},
      pointers: [],
      codeLine: i === 0 ? 2 : 3,
      note: ok
        ? `Pick ${a.id} [${a.s}, ${a.e}]: starts at ${a.s} >= lastEnd -> new lastEnd = ${a.e}!`
        : `Skip ${a.id} [${a.s}, ${a.e}]: overlaps with previous end time ${lastEnd}.`,
      detail: "Sorting by earliest finish time leaves maximum room for future non-overlapping activities.",
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }
}

// ===================== HUFFMAN CODING =====================
export const HUFFMAN_CODE: CodeLine[] = [
  { line: 1, text: "push all (freq, char) into min-heap" },
  { line: 2, text: "while heap.size > 1:" },
  { line: 3, text: "  a, b = pop two smallest nodes" },
  { line: 4, text: "  merge(a, b) with freq a + b and push back" },
];

export function* huffmanCodingGenerator(): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  yield {
    data: {
      kind: "graph",
      nodes: [
        { id: "D", label: "D:5", x: 110, y: 230 },
        { id: "C", label: "C:9", x: 210, y: 230 },
        { id: "B", label: "B:13", x: 320, y: 230 },
        { id: "A", label: "A:45", x: 430, y: 230 },
      ],
      edges: [],
      structureName: "Priority Queue",
      structureItems: ["D:5", "C:9", "B:13", "A:45"],
    },
    highlights: { D: "active", C: "active" },
    pointers: [],
    codeLine: 3,
    note: "Pop two lowest-frequency symbols D(5) and C(9) to merge first.",
    detail: "Merging rarest symbols earliest pushes them deepest in the tree, giving frequent symbols shorter bit codes.",
    metrics: { comparisons: 1, swaps: 0 },
  };

  yield {
    data: {
      kind: "graph",
      nodes: [
        { id: "DC", label: "14", x: 160, y: 150 },
        { id: "D", label: "D:5", x: 110, y: 235 },
        { id: "C", label: "C:9", x: 210, y: 235 },
        { id: "B", label: "B:13", x: 320, y: 150 },
        { id: "A", label: "A:45", x: 430, y: 150 },
      ],
      edges: [
        { from: "DC", to: "D", weight: 0, state: "path" },
        { from: "DC", to: "C", weight: 1, state: "path" },
      ],
      structureName: "Priority Queue",
      structureItems: ["B:13", "DC:14", "A:45"],
    },
    highlights: { DC: "sorted", B: "active" },
    pointers: [],
    codeLine: 4,
    note: "Merged D(5)+C(9) -> internal node 14. Next pop B(13) and 14!",
    metrics: { comparisons: 2, swaps: 1 },
  };

  yield {
    data: {
      kind: "graph",
      nodes: [
        { id: "ROOT", label: "72", x: 300, y: 45 },
        { id: "BDC", label: "27", x: 200, y: 120 },
        { id: "A", label: "A:45", x: 410, y: 120 },
        { id: "DC", label: "14", x: 145, y: 195 },
        { id: "B", label: "B:13", x: 260, y: 195 },
        { id: "D", label: "D:5", x: 95, y: 265 },
        { id: "C", label: "C:9", x: 195, y: 265 },
      ],
      edges: [
        { from: "ROOT", to: "BDC", weight: 0, state: "path" },
        { from: "ROOT", to: "A", weight: 1, state: "path" },
        { from: "BDC", to: "DC", weight: 0, state: "path" },
        { from: "BDC", to: "B", weight: 1, state: "path" },
        { from: "DC", to: "D", weight: 0, state: "path" },
        { from: "DC", to: "C", weight: 1, state: "path" },
      ],
      structureName: "Priority Queue",
      structureItems: ["A = 1 (1 bit)", "B = 01 (2 bits)", "D = 000", "C = 001"],
    },
    highlights: { ROOT: "sorted", A: "sorted", B: "sorted", C: "sorted", D: "sorted" },
    pointers: [],
    codeLine: 4,
    note: "Optimal Prefix-Free Tree built! Frequent A(45) gets a 1-bit code ('1').",
    metrics: { comparisons: 3, swaps: 2 },
  };
}

// ===================== FRACTIONAL KNAPSACK =====================
export const FRAC_KNAP_CODE: CodeLine[] = [
  { line: 1, text: "sort items by value/weight ratio descending" },
  { line: 2, text: "for item in items: take full item if it fits, else take fraction" },
];

export function* fractionalKnapsackGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const allItems = [
    { name: "Gold", w: 10, v: 60, ratio: 6 },
    { name: "Silver", w: 20, v: 100, ratio: 5 },
    { name: "Bronze", w: 30, v: 120, ratio: 4 },
    { name: "Copper", w: 15, v: 45, ratio: 3 },
    { name: "Iron", w: 25, v: 50, ratio: 2 },
    { name: "Tin", w: 10, v: 10, ratio: 1 },
  ];
  const count = Math.max(3, Math.min(allItems.length, input?.length ?? 3));
  const items = allItems.slice(0, count);
  let rem = 50;
  let total = 0;
  const taken: (string | null)[] = items.map(() => null);

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (rem >= it.w) {
      rem -= it.w;
      total += it.v;
      taken[i] = `100% (+${it.v})`;
    } else {
      const frac = rem / it.w;
      const gain = Math.round(it.v * frac);
      total += gain;
      taken[i] = `${Math.round(frac * 100)}% (+${gain})`;
      rem = 0;
    }

    yield {
      data: {
        kind: "dp",
        rowLabels: ["Ratio (v/w)", "Weight", "Taken"],
        colLabels: items.map((x) => x.name),
        table: [
          items.map((x) => x.ratio),
          items.map((x) => x.w),
          [...taken],
        ],
        activeCell: [2, i],
      },
      highlights: {},
      pointers: [],
      codeLine: 2,
      note: `Greedy picks ${it.name} (ratio ${it.ratio}): ${taken[i]}. Total value = ${total}, remaining cap = ${rem}.`,
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }
}

// ===================== JOB SEQUENCING =====================
export const JOB_SEQ_CODE: CodeLine[] = [
  { line: 1, text: "sort jobs by profit descending" },
  { line: 2, text: "for job in jobs: place in latest free slot <= job.deadline" },
];

export function* jobSequencingGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const allJobs = [
    { id: "J1", profit: 100, dead: 2 },
    { id: "J2", profit: 60, dead: 1 },
    { id: "J3", profit: 40, dead: 2 },
    { id: "J4", profit: 20, dead: 3 },
    { id: "J5", profit: 15, dead: 3 },
    { id: "J6", profit: 10, dead: 2 },
  ];
  const count = Math.max(3, Math.min(allJobs.length, input?.length ?? 4));
  const jobs = allJobs.slice(0, count);
  const slots: (string | null)[] = [null, null, null];
  let profit = 0;

  for (let i = 0; i < jobs.length; i++) {
    const j = jobs[i];
    let placed = -1;
    for (let s = Math.min(3, j.dead) - 1; s >= 0; s--) {
      if (slots[s] === null) {
        slots[s] = `${j.id}($${j.profit})`;
        profit += j.profit;
        placed = s;
        break;
      }
    }

    yield {
      data: {
        kind: "dp",
        rowLabels: ["Schedule"],
        colLabels: ["Slot 1", "Slot 2", "Slot 3"],
        table: [[...slots]],
        activeCell: placed >= 0 ? [0, placed] : undefined,
      },
      highlights: {},
      pointers: [],
      codeLine: 2,
      note:
        placed >= 0
          ? `Place ${j.id} (profit ${j.profit}, deadline ${j.dead}) in latest free Slot ${placed + 1}. Total = ${profit}.`
          : `Skip ${j.id} (profit ${j.profit}, deadline ${j.dead}) — all slots <= ${j.dead} are full.`,
      metrics: { comparisons: i + 1, swaps: placed >= 0 ? 1 : 0 },
    };
  }
}
