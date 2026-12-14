export type QuestionFormat =
  | "single-choice"
  | "multi-select"
  | "dry-run"
  | "output-prediction";

export interface PracticeQuestion {
  id: string;
  format: QuestionFormat;
  topic: string;
  companyTag?: string;
  prompt: string;
  codeSnippet?: string;
  options?: string[];
  correctIndices?: number[];
  /** For dry-run table fill: user enters comma-separated array or cell values */
  dryRunCells?: string[];
  correctCells?: string[];
  /** For output-prediction */
  expectedOutput?: string;
  explanation: string;
}

export interface PracticeSuite {
  id: string;
  mode: "exam" | "placement" | "mock";
  title: string;
  subtitle: string;
  topics: string[];
  estimatedMinutes: number;
  timeLimitSeconds: number;
  xpPerCorrect: number;
  questions: PracticeQuestion[];
}

export const PRACTICE_SUITES: PracticeSuite[] = [
  {
    id: "exam-sorting-graphs",
    mode: "exam",
    title: "University Exam Essentials",
    subtitle: "Dry-run tables, pseudocode tracing, and complexity theory asked in semester papers.",
    topics: ["Bubble Sort", "Insertion Sort", "Merge Sort", "BFS & DFS", "Dijkstra"],
    estimatedMinutes: 6,
    timeLimitSeconds: 360,
    xpPerCorrect: 20,
    questions: [
      {
        id: "ex-1",
        format: "dry-run",
        topic: "Bubble Sort",
        prompt:
          "Fill in the 4 elements of array [7, 2, 5, 1] immediately after Pass 1 of Bubble Sort.",
        dryRunCells: ["Index 0", "Index 1", "Index 2", "Index 3"],
        correctCells: ["2", "5", "1", "7"],
        explanation:
          "Pass 1 compares (7,2)->swap [2,7,5,1], (7,5)->swap [2,5,7,1], (7,1)->swap [2,5,1,7]. The largest value 7 bubbles to index 3.",
      },
      {
        id: "ex-2",
        format: "single-choice",
        topic: "Insertion Sort",
        prompt:
          "On an already sorted array of n elements, how many comparisons does Insertion Sort make?",
        options: ["n - 1", "n(n - 1) / 2", "n log n", "n²"],
        correctIndices: [0],
        explanation:
          "Each of the n - 1 keys compares once with its immediate left neighbor, sees arr[j] <= key, and exits the while loop immediately -> n - 1 comparisons.",
      },
      {
        id: "ex-3",
        format: "output-prediction",
        topic: "BFS Traversal",
        prompt:
          "Starting from node A, neighbors are visited in alphabetical order. What is the exact BFS visit order (comma-separated, e.g. A,B,C,D)?",
        codeSnippet: `Graph adjacency list:
A: [B, C]
B: [D]
C: [D, E]
D: []
E: []`,
        expectedOutput: "A,B,C,D,E",
        explanation:
          "Level 0: A. Level 1: B, C. Pop B -> enqueue D. Pop C -> D already visited, enqueue E. Result: A,B,C,D,E.",
      },
      {
        id: "ex-4",
        format: "multi-select",
        topic: "Sorting Properties",
        prompt: "Select ALL sorting algorithms that are STABLE in their standard textbook implementation.",
        options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Merge Sort"],
        correctIndices: [0, 1, 3],
        explanation:
          "Bubble Sort, Insertion Sort, and Merge Sort preserve relative order of equal keys. Standard in-place Quick Sort swaps across partitions and is not stable.",
      },
    ],
  },
  {
    id: "placement-patterns",
    mode: "placement",
    title: "Placement Pattern Sprint",
    subtitle: "Timed company-tagged MCQs and pattern recognition from real coding assessments.",
    topics: ["Binary Search", "Greedy vs DP", "Graph Shortest Paths", "Hashing"],
    estimatedMinutes: 5,
    timeLimitSeconds: 300,
    xpPerCorrect: 25,
    questions: [
      {
        id: "pl-1",
        format: "single-choice",
        topic: "Shortest Paths",
        companyTag: "Amazon · Google",
        prompt:
          "A directed graph has positive AND negative edge weights (no negative cycles). Which algorithm guarantees correct single-source shortest paths?",
        options: [
          "Dijkstra with Min-Heap",
          "Bellman-Ford",
          "Breadth-First Search",
          "Prim's Algorithm",
        ],
        correctIndices: [1],
        explanation:
          "Dijkstra fails on negative edges; Bellman-Ford relaxes all edges V - 1 times and handles negative weights accurately.",
      },
      {
        id: "pl-2",
        format: "multi-select",
        topic: "Complexity Analysis",
        companyTag: "Microsoft · Flipkart",
        prompt: "Select ALL algorithms that guarantee O(n log n) in the WORST case.",
        options: ["Merge Sort", "Heap Sort", "Quick Sort (fixed last pivot)", "Insertion Sort"],
        correctIndices: [0, 1],
        explanation:
          "Both Merge Sort and Heap Sort guarantee O(n log n) worst-case time. Fixed-pivot Quick Sort degrades to O(n²) on sorted arrays.",
      },
      {
        id: "pl-3",
        format: "output-prediction",
        topic: "Binary Search",
        companyTag: "TCS · Infosys",
        prompt:
          "What index does binarySearch([10, 20, 30, 40, 50, 60, 70], 50) return?",
        codeSnippet: `low = 0, high = 6
mid = (0 + 6) // 2  # 3 -> arr[3] = 40 < 50
low = mid + 1       # 4
mid = (4 + 6) // 2  # 5 -> arr[5] = 60 > 50
high = mid - 1      # 4
mid = (4 + 4) // 2  # ?`,
        expectedOutput: "4",
        explanation: "At low = 4, high = 4, mid = 4 and arr[4] = 50, so it returns 4.",
      },
      {
        id: "pl-4",
        format: "single-choice",
        topic: "Greedy vs DP",
        companyTag: "Adobe · Atlassian",
        prompt:
          "Coin denominations are [1, 3, 4] and target amount is 6. What does the Greedy algorithm return vs optimal DP?",
        options: [
          "Greedy returns 3 coins (4+1+1), DP returns 2 coins (3+3)",
          "Both return 2 coins (3+3)",
          "Greedy returns 2 coins, DP returns 3 coins",
          "Neither can make 6",
        ],
        correctIndices: [0],
        explanation:
          "Greedy picks the largest coin 4 first, forcing 4+1+1 (3 coins). DP finds 3+3 (2 coins) — classic proof that Coin Change needs DP.",
      },
    ],
  },
  {
    id: "mock-full-round",
    mode: "mock",
    title: "Full Timed Mock Round",
    subtitle: "Mixed exam + placement simulation under a strict 5-minute countdown clock.",
    topics: ["Sorting", "Trees", "Graphs", "DP", "Hashing"],
    estimatedMinutes: 5,
    timeLimitSeconds: 300,
    xpPerCorrect: 30,
    questions: [
      {
        id: "mk-1",
        format: "dry-run",
        topic: "Insertion Sort",
        prompt:
          "Fill in the 4 elements of [8, 3, 6, 2] after completing i = 2 (inserting 6 into [3, 8]).",
        dryRunCells: ["Index 0", "Index 1", "Index 2", "Index 3"],
        correctCells: ["3", "6", "8", "2"],
        explanation:
          "After i=1: [3, 8, 6, 2]. At i=2, key=6 shifts 8 right and lands at index 1 -> [3, 6, 8, 2].",
      },
      {
        id: "mk-2",
        format: "single-choice",
        topic: "Trees",
        companyTag: "Meta",
        prompt: "Which traversal of a Binary Search Tree always outputs keys in sorted ascending order?",
        options: ["Preorder", "Inorder", "Postorder", "Level-order"],
        correctIndices: [1],
        explanation: "Inorder visits Left -> Root -> Right, yielding strictly ascending keys in a BST.",
      },
      {
        id: "mk-3",
        format: "single-choice",
        topic: "Hashing",
        prompt:
          "In a hash table of size 10 using h(k) = k mod 10 with Linear Probing, keys 14, 24, 34 are inserted in order. Where does 34 land?",
        options: ["Index 4", "Index 5", "Index 6", "Index 7"],
        correctIndices: [2],
        explanation: "14 -> index 4, 24 collides at 4 -> index 5, 34 collides at 4 & 5 -> index 6.",
      },
      {
        id: "mk-4",
        format: "multi-select",
        topic: "Graph Algorithms",
        prompt: "Select ALL algorithms that find a Minimum Spanning Tree (MST).",
        options: ["Prim's Algorithm", "Kruskal's Algorithm", "Dijkstra's Algorithm", "Topological Sort"],
        correctIndices: [0, 1],
        explanation: "Prim's and Kruskal's compute Minimum Spanning Trees; Dijkstra finds shortest paths from a source.",
      },
    ],
  },
];
