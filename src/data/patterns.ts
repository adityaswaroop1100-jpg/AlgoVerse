export interface PatternCheatRow {
  id: string;
  clue: string;
  technique: string;
  scenarioIds: number[];
}

export const PATTERN_CHEAT_SHEET: PatternCheatRow[] = [
  {
    id: "pair-triplet-sum",
    clue: "Pair or triplet with a target sum",
    technique: "Hash map, or sort + two pointers",
    scenarioIds: [1, 2, 10],
  },
  {
    id: "contiguous-window",
    clue: "Contiguous subarray or substring, longest or shortest, with a rule",
    technique: "Sliding window",
    scenarioIds: [19, 24, 25],
  },
  {
    id: "subarrays-given-sum",
    clue: "Number of subarrays with a given sum",
    technique: "Prefix sum + hash map",
    scenarioIds: [15],
  },
  {
    id: "max-sum-contiguous",
    clue: "Maximum sum contiguous",
    technique: "Kadane",
    scenarioIds: [4],
  },
  {
    id: "sorted-find-value",
    clue: "Sorted data, find a value or boundary",
    technique: "Binary search",
    scenarioIds: [11, 104, 105],
  },
  {
    id: "minimise-max-maximise-min",
    clue: '"Minimise the maximum" or "maximise the minimum"',
    technique: "Binary search on the answer",
    scenarioIds: [106],
  },
  {
    id: "loop-middle-list",
    clue: "Detect a loop or middle in a list",
    technique: "Fast and slow pointers",
    scenarioIds: [30, 31, 36],
  },
  {
    id: "next-greater-histogram",
    clue: "Next greater or smaller element, histogram",
    technique: "Monotonic stack",
    scenarioIds: [44, 45, 46],
  },
  {
    id: "top-k-merge-median",
    clue: "Top K, kth largest, merge K, running median",
    technique: "Heap",
    scenarioIds: [17, 50, 51, 52],
  },
  {
    id: "brackets-nested-expr",
    clue: "Brackets, nested structure, expression",
    technique: "Stack",
    scenarioIds: [23, 27],
  },
  {
    id: "prefix-dictionary-autocomplete",
    clue: "Prefix, dictionary, autocomplete",
    technique: "Trie",
    scenarioIds: [66],
  },
  {
    id: "cache-eviction",
    clue: "Cache with eviction",
    technique: "Hash map + doubly linked list",
    scenarioIds: [42],
  },
  {
    id: "level-by-level-fewest-steps",
    clue: "Level by level, fewest steps (equal cost)",
    technique: "BFS",
    scenarioIds: [53, 70, 73, 79],
  },
  {
    id: "explore-paths-components-cycles",
    clue: "Explore all paths, connected components, cycles",
    technique: "DFS or union-find",
    scenarioIds: [67, 68, 74],
  },
  {
    id: "prerequisites-dependencies",
    clue: "Prerequisites, ordering, dependencies",
    technique: "Topological sort",
    scenarioIds: [69, 71],
  },
  {
    id: "shortest-path-positive",
    clue: "Shortest path with positive weights",
    technique: "Dijkstra",
    scenarioIds: [75],
  },
  {
    id: "shortest-path-negative-stops",
    clue: "Shortest path with negative weights or stop limits",
    technique: "Bellman-Ford",
    scenarioIds: [76],
  },
  {
    id: "connect-everything-min-cost",
    clue: "Connect everything at minimum cost",
    technique: "MST (Kruskal or Prim)",
    scenarioIds: [77],
  },
  {
    id: "ways-min-max-overlapping",
    clue: "Number of ways, or minimum or maximum cost with choices and overlapping subproblems",
    technique: "Dynamic programming",
    scenarioIds: [80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93],
  },
  {
    id: "pick-items-capacity",
    clue: "Pick items, each at most once, with capacity",
    technique: "0-1 knapsack DP",
    scenarioIds: [86],
  },
  {
    id: "two-sequences-similarity",
    clue: "Two sequences, similarity",
    technique: "LCS or edit distance DP",
    scenarioIds: [84, 85],
  },
  {
    id: "intervals-schedule-greedy",
    clue: "Intervals, schedule, local best choice provably safe",
    technique: "Greedy (sort first)",
    scenarioIds: [8, 94, 95, 96, 97, 98],
  },
  {
    id: "generate-arrangements-subsets",
    clue: "Generate all arrangements, subsets or valid configurations",
    technique: "Backtracking",
    scenarioIds: [28, 99, 100, 101, 102, 103],
  },
  {
    id: "appears-twice-xor-bits",
    clue: "Appears twice except one; parity; bits",
    technique: "XOR and bit tricks",
    scenarioIds: [111, 112],
  },
  {
    id: "powers-divisors-primes",
    clue: "Powers, divisors, primes",
    technique: "Fast exponentiation, Euclid, sieve",
    scenarioIds: [108, 109, 110],
  },
];
