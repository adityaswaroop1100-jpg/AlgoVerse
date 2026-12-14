export type ScenarioGroupId =
  | "arrays-and-hashing"
  | "strings"
  | "linked-lists"
  | "stack-queue-heap"
  | "trees"
  | "graphs"
  | "dynamic-programming"
  | "greedy-and-intervals"
  | "backtracking"
  | "searching-math-bits"
  | "fundamentals";

export interface ScenarioGroupMeta {
  id: ScenarioGroupId;
  partLabel: string;
  name: string;
  range: [number, number];
  intro: string;
  accent: string;
  accentSoft: string;
}

export const SCENARIO_GROUPS: ScenarioGroupMeta[] = [
  {
    id: "arrays-and-hashing",
    partLabel: "Part B-1",
    name: "Arrays and Hashing",
    range: [1, 18],
    intro:
      "The most universal group. Master hash maps, two pointers, prefix sums and sorting tricks; they reappear in nearly every other group.",
    accent: "#0F766E",
    accentSoft: "rgba(15, 118, 110, 0.10)",
  },
  {
    id: "strings",
    partLabel: "Part B-2",
    name: "Strings",
    range: [19, 29],
    intro:
      "Sliding windows, frequency counts, stacks for nesting, and pattern search.",
    accent: "#4338CA",
    accentSoft: "rgba(67, 56, 202, 0.10)",
  },
  {
    id: "linked-lists",
    partLabel: "Part B-3",
    name: "Linked Lists",
    range: [30, 43],
    intro:
      "Pointer manipulation under tight space limits. Draw every problem.",
    accent: "#0369A1",
    accentSoft: "rgba(3, 105, 161, 0.10)",
  },
  {
    id: "stack-queue-heap",
    partLabel: "Part B-4",
    name: "Stack, Queue and Heap",
    range: [44, 52],
    intro:
      "Monotonic stacks, deques and heaps turn many O(n^2) ideas into O(n) or O(n log n).",
    accent: "#7C3AED",
    accentSoft: "rgba(124, 58, 237, 0.10)",
  },
  {
    id: "trees",
    partLabel: "Part B-5",
    name: "Trees",
    range: [53, 66],
    intro:
      "Recursion on structure. Decide what each call returns before writing code.",
    accent: "#15803D",
    accentSoft: "rgba(21, 128, 61, 0.10)",
  },
  {
    id: "graphs",
    partLabel: "Part B-6",
    name: "Graphs",
    range: [67, 79],
    intro:
      "BFS, DFS, topological sort, shortest paths, union-find and MST. Recognise the graph hidden in the story.",
    accent: "#1D4ED8",
    accentSoft: "rgba(29, 78, 216, 0.10)",
  },
  {
    id: "dynamic-programming",
    partLabel: "Part B-7",
    name: "Dynamic Programming",
    range: [80, 93],
    intro:
      "Define the state, the transition and the base case. Always ask: what was the last decision?",
    accent: "#B45309",
    accentSoft: "rgba(180, 83, 9, 0.10)",
  },
  {
    id: "greedy-and-intervals",
    partLabel: "Part B-8",
    name: "Greedy and Intervals",
    range: [94, 98],
    intro: "Sort first, then prove (or test) that the local choice is safe.",
    accent: "#C2410C",
    accentSoft: "rgba(194, 65, 12, 0.10)",
  },
  {
    id: "backtracking",
    partLabel: "Part B-9",
    name: "Backtracking",
    range: [99, 103],
    intro: "Choose, explore, undo. Prune as early as possible.",
    accent: "#BE123C",
    accentSoft: "rgba(190, 18, 60, 0.10)",
  },
  {
    id: "searching-math-bits",
    partLabel: "Part B-10",
    name: "Searching, Math and Bits",
    range: [104, 112],
    intro: "Binary search in disguise, number theory staples and XOR tricks.",
    accent: "#0284C7",
    accentSoft: "rgba(2, 132, 199, 0.10)",
  },
  {
    id: "fundamentals",
    partLabel: "Part B-11",
    name: "Fundamentals for Screening Rounds",
    range: [113, 120],
    intro:
      "Basic questions common in campus screening and service-company style rounds.",
    accent: "#475569",
    accentSoft: "rgba(71, 85, 105, 0.10)",
  },
];

export const SCENARIO_GROUP_MAP: Record<ScenarioGroupId, ScenarioGroupMeta> =
  SCENARIO_GROUPS.reduce(
    (acc, g) => {
      acc[g.id] = g;
      return acc;
    },
    {} as Record<ScenarioGroupId, ScenarioGroupMeta>
  );
