export interface ComplexityPair {
  id: string;
  algorithm: string;
  complexity: string;
  detail: string;
}

export interface BugPuzzle {
  id: string;
  title: string;
  algorithm: string;
  difficulty: "Easy" | "Medium";
  prompt: string;
  lines: { line: number; text: string }[];
  bugLine: number;
  fix: string;
  explanation: string;
}

export interface ArcadeGameCard {
  id: string;
  title: string;
  tagline: string;
  playable: boolean;
  accent: string;
  estimatedTime: string;
  xpReward: string;
  rules: string[];
}

export const COMPLEXITY_PAIRS: ComplexityPair[] = [
  { id: "p1", algorithm: "Binary Search (Worst)", complexity: "O(log n)", detail: "Halves the search space every step." },
  { id: "p2", algorithm: "Merge Sort (Worst)", complexity: "O(n log n)", detail: "Log n levels × O(n) merge work per level." },
  { id: "p3", algorithm: "Bubble Sort (Worst)", complexity: "O(n²)", detail: "Reverse-sorted input triggers n(n-1)/2 swaps." },
  { id: "p4", algorithm: "Hash Table Lookup (Avg)", complexity: "O(1)", detail: "Direct bucket indexing via hash function." },
  { id: "p5", algorithm: "BFS / DFS on Adj. List", complexity: "O(V + E)", detail: "Visits every vertex and edge once." },
  { id: "p6", algorithm: "Floyd-Warshall", complexity: "O(V³)", detail: "Three nested loops over intermediate vertex k, i, j." },
];

export const BUG_PUZZLES: BugPuzzle[] = [
  {
    id: "bug-bubble",
    title: "Off-by-One Bubble Sort",
    algorithm: "Bubble Sort",
    difficulty: "Easy",
    prompt: "Click the exact line that causes an IndexError (out-of-bounds access).",
    lines: [
      { line: 1, text: "def bubble_sort(arr):" },
      { line: 2, text: "    n = len(arr)" },
      { line: 3, text: "    for i in range(n - 1):" },
      { line: 4, text: "        for j in range(n - i):" },
      { line: 5, text: "            if arr[j] > arr[j + 1]:" },
      { line: 6, text: "                arr[j], arr[j + 1] = arr[j + 1], arr[j]" },
    ],
    bugLine: 4,
    fix: "for j in range(n - 1 - i):",
    explanation:
      "When i = 0, j reaches n - 1, making arr[j + 1] access arr[n] which is out of bounds! The inner loop must stop at n - 1 - i.",
  },
  {
    id: "bug-binary",
    title: "Infinite Loop Binary Search",
    algorithm: "Binary Search",
    difficulty: "Easy",
    prompt: "Click the buggy line that can cause an infinite loop when target is missing.",
    lines: [
      { line: 1, text: "def binary_search(arr, target):" },
      { line: 2, text: "    low, high = 0, len(arr) - 1" },
      { line: 3, text: "    while low <= high:" },
      { line: 4, text: "        mid = (low + high) // 2" },
      { line: 5, text: "        if arr[mid] == target: return mid" },
      { line: 6, text: "        elif arr[mid] < target: low = mid" },
      { line: 7, text: "        else: high = mid - 1" },
    ],
    bugLine: 6,
    fix: "elif arr[mid] < target: low = mid + 1",
    explanation:
      "Setting low = mid instead of mid + 1 fails to shrink the interval when low == mid (e.g., low = 4, high = 5), looping forever.",
  },
  {
    id: "bug-insertion",
    title: "Overwritten Key in Insertion Sort",
    algorithm: "Insertion Sort",
    difficulty: "Medium",
    prompt: "Click the line that places the inserted key in the wrong index.",
    lines: [
      { line: 1, text: "def insertion_sort(arr):" },
      { line: 2, text: "    for i in range(1, len(arr)):" },
      { line: 3, text: "        key, j = arr[i], i - 1" },
      { line: 4, text: "        while j >= 0 and arr[j] > key:" },
      { line: 5, text: "            arr[j + 1] = arr[j]" },
      { line: 6, text: "            j -= 1" },
      { line: 7, text: "        arr[j] = key" },
    ],
    bugLine: 7,
    fix: "arr[j + 1] = key",
    explanation:
      "Because j was decremented one extra time before the while loop ended (even down to -1!), the open slot is at j + 1, not j.",
  },
];

export const ARCADE_GAMES: ArcadeGameCard[] = [
  {
    id: "match-complexity",
    title: "Match-the-Complexity",
    tagline: "Pair 6 classic algorithms with their exact Big-O bounds as fast as you can.",
    playable: true,
    accent: "#7C5CFF",
    estimatedTime: "1–2 min",
    xpReward: "+40 XP",
    rules: [
      "Click one Algorithm card on the left and its matching Big-O card on the right.",
      "Every clean match locks in with a glow; wrong guesses cost 10 points.",
      "Clear all 6 pairs to record your high score and earn XP.",
    ],
  },
  {
    id: "spot-the-bug",
    title: "Spot-the-Bug",
    tagline: "Inspect real exam pseudocode and click the exact line hiding a subtle bug.",
    playable: true,
    accent: "#FB7185",
    estimatedTime: "2–3 min",
    xpReward: "+45 XP",
    rules: [
      "Read the short prompt and inspect each numbered code line.",
      "Click the single line containing the bug to reveal the fix and why it breaks.",
      "Solve all 3 puzzles to bank bonus XP.",
    ],
  },
  {
    id: "algorithm-battle",
    title: "Algorithm Battle",
    tagline: "Race two sorting or graph algorithms side-by-side on identical inputs.",
    playable: false,
    accent: "#22D3EE",
    estimatedTime: "2 min",
    xpReward: "+50 XP",
    rules: [
      "Pick two contenders (e.g., Bubble Sort vs Insertion Sort) and choose an input pattern.",
      "Predict which algorithm will finish with fewer comparisons before starting the race.",
      "Watch live dual step counters and collect bonus XP when your prediction wins.",
    ],
  },
  {
    id: "dry-run-duel",
    title: "Dry-Run Duel",
    tagline: "Predict the exact array state after Pass 3 before the 30-second timer expires.",
    playable: false,
    accent: "#FBBF24",
    estimatedTime: "3 min",
    xpReward: "+55 XP",
    rules: [
      "You are given a 6-element array and a sorting algorithm.",
      "Arrange the tiles to match the array after Pass 2 or Pass 3.",
      "Streak multipliers increase XP for consecutive exact passes.",
    ],
  },
  {
    id: "be-the-algorithm",
    title: "Be-the-Algorithm",
    tagline: "Take the wheel: manually perform the swaps or edge relaxations the algorithm would.",
    playable: false,
    accent: "#A3E635",
    estimatedTime: "3 min",
    xpReward: "+60 XP",
    rules: [
      "Instead of watching the computer animate, YOU click which pair swaps next.",
      "Illegal moves trigger an instant hint explaining the invariant you broke.",
      "Complete the full sort with 3 lives to earn a Mastery star.",
    ],
  },
];
