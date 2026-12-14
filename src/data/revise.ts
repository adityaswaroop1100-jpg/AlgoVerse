export interface FlowchartNode {
  id: string;
  question?: string;
  options?: { label: string; nextId: string }[];
  result?: {
    title: string;
    slug: string;
    complexity: string;
    why: string;
  };
}

export const DECISION_FLOWCHART: Record<string, FlowchartNode> = {
  start: {
    id: "start",
    question: "What kind of problem are you solving?",
    options: [
      { label: "Ordering / Sorting data", nextId: "sort-q1" },
      { label: "Finding a target or threshold", nextId: "search-q1" },
      { label: "Shortest paths, networks, or dependencies", nextId: "graph-q1" },
      { label: "Optimization (max value / min cost)", nextId: "opt-q1" },
    ],
  },
  "sort-q1": {
    id: "sort-q1",
    question: "Is the array nearly sorted or very small (n < 30)?",
    options: [
      { label: "Yes — nearly sorted / tiny", nextId: "res-insertion" },
      { label: "No — large dataset (n > 1,000)", nextId: "sort-q2" },
    ],
  },
  "sort-q2": {
    id: "sort-q2",
    question: "Do you need guaranteed O(n log n) AND stability?",
    options: [
      { label: "Yes — stability & worst-case guarantee", nextId: "res-merge" },
      { label: "No — fastest in-place average speed", nextId: "res-quick" },
    ],
  },
  "search-q1": {
    id: "search-q1",
    question: "Is the data sorted or does the answer follow a monotonic True/False pattern?",
    options: [
      { label: "Yes — sorted or monotonic", nextId: "res-binary" },
      { label: "No — unsorted, need repeated O(1) lookups", nextId: "res-hash" },
    ],
  },
  "graph-q1": {
    id: "graph-q1",
    question: "What are you computing on the graph?",
    options: [
      { label: "Shortest path from a source", nextId: "graph-q2" },
      { label: "Connect all nodes with minimum total edge cost", nextId: "res-kruskal" },
      { label: "Order tasks with prerequisites (DAG)", nextId: "res-topo" },
    ],
  },
  "graph-q2": {
    id: "graph-q2",
    question: "What do the edge weights look like?",
    options: [
      { label: "All edges have equal weight (unweighted)", nextId: "res-bfs" },
      { label: "All weights are non-negative (>= 0)", nextId: "res-dijkstra" },
      { label: "Some weights are negative", nextId: "res-bellman" },
    ],
  },
  "opt-q1": {
    id: "opt-q1",
    question: "Does a local greedy choice always stay optimal (e.g., divisible items or unweighted intervals)?",
    options: [
      { label: "Yes — greedy choice property holds", nextId: "res-activity" },
      { label: "No — overlapping subproblems / 0-1 choices", nextId: "res-knapsack" },
    ],
  },

  // Result leaf nodes
  "res-insertion": {
    id: "res-insertion",
    result: {
      title: "Insertion Sort",
      slug: "insertion-sort",
      complexity: "O(n) best · O(1) space",
      why: "Adaptive linear performance on nearly sorted data, stable, and zero memory overhead.",
    },
  },
  "res-merge": {
    id: "res-merge",
    result: {
      title: "Merge Sort",
      slug: "merge-sort",
      complexity: "O(n log n) guaranteed · O(n) space",
      why: "Stable divide-and-conquer sort with zero O(n²) worst-case surprises.",
    },
  },
  "res-quick": {
    id: "res-quick",
    result: {
      title: "Quick Sort",
      slug: "quick-sort",
      complexity: "O(n log n) avg · O(log n) space",
      why: "In-place with great cache locality — use randomized pivot to avoid worst-case O(n²).",
    },
  },
  "res-binary": {
    id: "res-binary",
    result: {
      title: "Binary Search",
      slug: "binary-search",
      complexity: "O(log n) time · O(1) space",
      why: "Eliminates half the search space on every step for sorted arrays or monotonic predicates.",
    },
  },
  "res-hash": {
    id: "res-hash",
    result: {
      title: "Hash Tables",
      slug: "hash-tables",
      complexity: "O(1) avg lookup · O(n) space",
      why: "Turns O(n) repeated scans into constant-time lookups and frequency counts.",
    },
  },
  "res-bfs": {
    id: "res-bfs",
    result: {
      title: "Breadth-First Search (BFS)",
      slug: "bfs",
      complexity: "O(V + E) time · O(V) space",
      why: "Level-by-level FIFO queue guarantees the minimum number of hops in unweighted graphs.",
    },
  },
  "res-dijkstra": {
    id: "res-dijkstra",
    result: {
      title: "Dijkstra's Algorithm",
      slug: "dijkstra",
      complexity: "O((V + E) log V) time",
      why: "Greedy min-heap relaxation settles shortest paths optimally whenever all weights >= 0.",
    },
  },
  "res-bellman": {
    id: "res-bellman",
    result: {
      title: "Bellman-Ford",
      slug: "bellman-ford",
      complexity: "O(VE) time · O(V) space",
      why: "Handles negative edge weights safely and detects negative-weight cycles.",
    },
  },
  "res-kruskal": {
    id: "res-kruskal",
    result: {
      title: "Kruskal's Algorithm (MST)",
      slug: "kruskal",
      complexity: "O(E log E) time",
      why: "Sorts edges and uses Union-Find to connect all vertices with minimum total weight.",
    },
  },
  "res-topo": {
    id: "res-topo",
    result: {
      title: "Topological Sort",
      slug: "topological-sort",
      complexity: "O(V + E) time",
      why: "Linearizes prerequisites in a DAG and detects circular dependencies.",
    },
  },
  "res-activity": {
    id: "res-activity",
    result: {
      title: "Activity Selection (Greedy)",
      slug: "activity-selection",
      complexity: "O(n log n) time",
      why: "Sorting by earliest finish time leaves maximum room for remaining choices.",
    },
  },
  "res-knapsack": {
    id: "res-knapsack",
    result: {
      title: "0/1 Knapsack (Dynamic Programming)",
      slug: "knapsack-01",
      complexity: "O(nW) time · O(W) space",
      why: "Caches overlapping take/skip subproblems to find the exact global optimum.",
    },
  },
};

export interface ComplexityRow {
  slug: string;
  name: string;
  family: string;
  best: string;
  average: string;
  worst: string;
  space: string;
  rank: number; // numeric rank for clean sorting
}

export const COMPLEXITY_TABLE_ROWS: ComplexityRow[] = [
  { slug: "hash-tables", name: "Hash Table Lookup", family: "Hashing", best: "O(1)", average: "O(1)", worst: "O(n)", space: "O(n)", rank: 1 },
  { slug: "binary-search", name: "Binary Search", family: "Searching", best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(1)", rank: 2 },
  { slug: "linear-search", name: "Linear Search", family: "Searching", best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)", rank: 3 },
  { slug: "bfs", name: "BFS / DFS", family: "Graphs", best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)", space: "O(V)", rank: 4 },
  { slug: "merge-sort", name: "Merge Sort", family: "Sorting", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)", rank: 5 },
  { slug: "quick-sort", name: "Quick Sort", family: "Sorting", best: "O(n log n)", average: "O(n log n)", worst: "O(n²)", space: "O(log n)", rank: 6 },
  { slug: "heap-sort", name: "Heap Sort", family: "Sorting", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(1)", rank: 5 },
  { slug: "dijkstra", name: "Dijkstra (Min-Heap)", family: "Graphs", best: "O((V+E) log V)", average: "O((V+E) log V)", worst: "O((V+E) log V)", space: "O(V)", rank: 7 },
  { slug: "insertion-sort", name: "Insertion Sort", family: "Sorting", best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)", rank: 8 },
  { slug: "bubble-sort", name: "Bubble Sort", family: "Sorting", best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)", rank: 8 },
  { slug: "selection-sort", name: "Selection Sort", family: "Sorting", best: "O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)", rank: 9 },
  { slug: "knapsack-01", name: "0/1 Knapsack", family: "DP", best: "O(nW)", average: "O(nW)", worst: "O(nW)", space: "O(W)", rank: 10 },
  { slug: "floyd-warshall", name: "Floyd-Warshall", family: "Graphs", best: "O(V³)", average: "O(V³)", worst: "O(V³)", space: "O(V²)", rank: 11 },
  { slug: "n-queens", name: "N-Queens", family: "Backtracking", best: "O(N!)", average: "O(N!)", worst: "O(N!)", space: "O(N)", rank: 12 },
];
