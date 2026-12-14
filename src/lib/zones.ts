export type ZoneId =
  | "sorting"
  | "searching"
  | "graphs"
  | "trees"
  | "dp"
  | "greedy"
  | "backtracking"
  | "hashing";

export interface ZoneMeta {
  id: ZoneId;
  name: string;
  tagline: string;
  accent: string;
  accentSoft: string;
  icon:
    | "ArrowUpDown"
    | "Search"
    | "Network"
    | "GitBranch"
    | "Grid3X3"
    | "Coins"
    | "Compass"
    | "Hash";
  order: number;
  algorithms: string[];
}

export const ZONES: ZoneMeta[] = [
  {
    id: "sorting",
    name: "Sorting Valley",
    tagline: "Order chaos with comparisons, partitions, and merges.",
    accent: "#0F766E",
    accentSoft: "rgba(15, 118, 110, 0.10)",
    icon: "ArrowUpDown",
    order: 1,
    algorithms: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort",
      "Quick Sort",
    ],
  },
  {
    id: "searching",
    name: "Search Springs",
    tagline: "Halve the search space and pinpoint answers in O(log n).",
    accent: "#1D4ED8",
    accentSoft: "rgba(29, 78, 216, 0.10)",
    icon: "Search",
    order: 2,
    algorithms: ["Linear Search", "Binary Search", "Lower/Upper Bound"],
  },
  {
    id: "graphs",
    name: "Graph City",
    tagline: "Navigate networks, shortest paths, and minimum spanning roads.",
    accent: "#0369A1",
    accentSoft: "rgba(3, 105, 161, 0.10)",
    icon: "Network",
    order: 3,
    algorithms: ["BFS", "DFS", "Dijkstra", "Bellman-Ford", "Kruskal"],
  },
  {
    id: "trees",
    name: "Tree Forest",
    tagline: "Traverse hierarchies, balance BSTs, and query ranges fast.",
    accent: "#15803D",
    accentSoft: "rgba(21, 128, 61, 0.10)",
    icon: "GitBranch",
    order: 4,
    algorithms: ["Traversals", "BST Ops", "AVL Rotations", "Heap"],
  },
  {
    id: "dp",
    name: "DP Dungeon",
    tagline: "Cache overlapping subproblems and turn exponential into polynomial.",
    accent: "#B45309",
    accentSoft: "rgba(180, 83, 9, 0.10)",
    icon: "Grid3X3",
    order: 5,
    algorithms: ["0/1 Knapsack", "LCS", "LIS", "Coin Change"],
  },
  {
    id: "greedy",
    name: "Greedy Bazaar",
    tagline: "Make locally optimal choices that prove globally unbeatable.",
    accent: "#C2410C",
    accentSoft: "rgba(194, 65, 12, 0.10)",
    icon: "Coins",
    order: 6,
    algorithms: ["Activity Selection", "Fractional Knapsack", "Huffman"],
  },
  {
    id: "backtracking",
    name: "Backtracking Maze",
    tagline: "Explore decision trees, prune dead ends, and backtrack cleanly.",
    accent: "#BE123C",
    accentSoft: "rgba(190, 18, 60, 0.10)",
    icon: "Compass",
    order: 7,
    algorithms: ["N-Queens", "Sudoku Solver", "Subsets & Permutations"],
  },
  {
    id: "hashing",
    name: "Hashing Harbor",
    tagline: "Map keys to O(1) lookups with collision-proof tables.",
    accent: "#4338CA",
    accentSoft: "rgba(67, 56, 202, 0.10)",
    icon: "Hash",
    order: 8,
    algorithms: ["Hash Table Chaining", "Open Addressing", "Two-Sum Pattern"],
  },
];

export const ZONE_MAP: Record<ZoneId, ZoneMeta> = ZONES.reduce(
  (acc, zone) => {
    acc[zone.id] = zone;
    return acc;
  },
  {} as Record<ZoneId, ZoneMeta>
);
