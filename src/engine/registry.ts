import {
  BUBBLE_SORT_PSEUDOCODE,
  bubbleSortGenerator,
} from "./algorithms/bubbleSort";
import {
  INSERTION_SORT_PSEUDOCODE,
  insertionSortGenerator,
} from "./algorithms/insertionSort";
import {
  COUNTING_SORT_CODE,
  countingSortGenerator,
  HEAP_SORT_CODE,
  heapSortGenerator,
  MERGE_SORT_CODE,
  mergeSortGenerator,
  QUICK_SORT_CODE,
  quickSortGenerator,
  RADIX_SORT_CODE,
  radixSortGenerator,
  SELECTION_SORT_CODE,
  selectionSortGenerator,
} from "./algorithms/sorting";
import {
  BINARY_SEARCH_CODE,
  binarySearchGenerator,
  INTERPOLATION_SEARCH_CODE,
  interpolationSearchGenerator,
  JUMP_SEARCH_CODE,
  jumpSearchGenerator,
  LINEAR_SEARCH_CODE,
  linearSearchGenerator,
} from "./algorithms/searching";
import {
  A_STAR_CODE,
  aStarGenerator,
  BELLMAN_FORD_CODE,
  bellmanFordGenerator,
  BFS_CODE,
  bfsGenerator,
  DFS_CODE,
  dfsGenerator,
  DIJKSTRA_CODE,
  dijkstraGenerator,
  FLOYD_CODE,
  floydWarshallGenerator,
  KRUSKAL_CODE,
  kruskalGenerator,
  PRIM_CODE,
  primGenerator,
  TOPO_CODE,
  topologicalSortGenerator,
} from "./algorithms/graphs";
import {
  AVL_CODE,
  avlRotationsGenerator,
  BST_OPS_CODE,
  bstOpsGenerator,
  HEAP_CODE,
  binaryHeapGenerator,
  TREE_TRAVERSAL_CODE,
  treeTraversalsGenerator,
  TRIE_CODE,
  trieGenerator,
} from "./algorithms/trees";
import {
  COIN_CHANGE_CODE,
  coinChangeGenerator,
  EDIT_DIST_CODE,
  editDistanceGenerator,
  FIB_DP_CODE,
  fibonacciDpGenerator,
  KNAPSACK_CODE,
  knapsack01Generator,
  LCS_CODE,
  lcsGenerator,
  LIS_CODE,
  lisGenerator,
  MATRIX_CHAIN_CODE,
  matrixChainGenerator,
} from "./algorithms/dp";
import {
  ACTIVITY_CODE,
  activitySelectionGenerator,
  FRAC_KNAP_CODE,
  fractionalKnapsackGenerator,
  HUFFMAN_CODE,
  huffmanCodingGenerator,
  JOB_SEQ_CODE,
  jobSequencingGenerator,
} from "./algorithms/greedy";
import {
  N_QUEENS_CODE,
  nQueensGenerator,
  RAT_MAZE_CODE,
  ratInAMazeGenerator,
  SUBSET_SUM_CODE,
  subsetSumGenerator,
  SUDOKU_CODE,
  sudokuSolverGenerator,
} from "./algorithms/backtracking";
import {
  COLLISION_CODE,
  collisionHandlingGenerator,
  HASH_TABLE_CODE,
  hashTablesGenerator,
  KMP_CODE,
  kmpGenerator,
  RABIN_KARP_CODE,
  rabinKarpGenerator,
} from "./algorithms/hashing";
import {
  BIT_XOR_CODE,
  bitManipulationGenerator,
  DNF_CODE,
  dutchNationalFlagGenerator,
  KADANE_CODE,
  kadanesGenerator,
  MONOTONIC_STACK_CODE,
  monotonicStackGenerator,
  QUICKSELECT_CODE,
  quickselectGenerator,
  SLIDING_WINDOW_CODE,
  slidingWindowGenerator,
  TWO_POINTERS_CODE,
  twoPointersGenerator,
  UNION_FIND_CODE,
  unionFindGenerator,
} from "./algorithms/placement";
import type { AlgorithmGenerator, CodeLine, SnapshotData } from "./types";

export interface VisualizerBinding {
  generator: AlgorithmGenerator<number[], SnapshotData>;
  codeLines: CodeLine[];
  supportsArrayInput: boolean;
}

export const VISUALIZER_REGISTRY: Record<string, VisualizerBinding> = {
  // Sorting (8)
  "bubble-sort": {
    generator: bubbleSortGenerator,
    codeLines: BUBBLE_SORT_PSEUDOCODE,
    supportsArrayInput: true,
  },
  "insertion-sort": {
    generator: insertionSortGenerator,
    codeLines: INSERTION_SORT_PSEUDOCODE,
    supportsArrayInput: true,
  },
  "selection-sort": {
    generator: selectionSortGenerator,
    codeLines: SELECTION_SORT_CODE,
    supportsArrayInput: true,
  },
  "merge-sort": {
    generator: mergeSortGenerator,
    codeLines: MERGE_SORT_CODE,
    supportsArrayInput: true,
  },
  "quick-sort": {
    generator: quickSortGenerator,
    codeLines: QUICK_SORT_CODE,
    supportsArrayInput: true,
  },
  "heap-sort": {
    generator: heapSortGenerator,
    codeLines: HEAP_SORT_CODE,
    supportsArrayInput: true,
  },
  "counting-sort": {
    generator: countingSortGenerator,
    codeLines: COUNTING_SORT_CODE,
    supportsArrayInput: true,
  },
  "radix-sort": {
    generator: radixSortGenerator,
    codeLines: RADIX_SORT_CODE,
    supportsArrayInput: true,
  },

  // Searching (4)
  "linear-search": {
    generator: linearSearchGenerator,
    codeLines: LINEAR_SEARCH_CODE,
    supportsArrayInput: true,
  },
  "binary-search": {
    generator: binarySearchGenerator,
    codeLines: BINARY_SEARCH_CODE,
    supportsArrayInput: true,
  },
  "jump-search": {
    generator: jumpSearchGenerator,
    codeLines: JUMP_SEARCH_CODE,
    supportsArrayInput: true,
  },
  "interpolation-search": {
    generator: interpolationSearchGenerator,
    codeLines: INTERPOLATION_SEARCH_CODE,
    supportsArrayInput: true,
  },

  // Graphs (9)
  bfs: { generator: bfsGenerator, codeLines: BFS_CODE, supportsArrayInput: false },
  dfs: { generator: dfsGenerator, codeLines: DFS_CODE, supportsArrayInput: false },
  dijkstra: {
    generator: dijkstraGenerator,
    codeLines: DIJKSTRA_CODE,
    supportsArrayInput: false,
  },
  "bellman-ford": {
    generator: bellmanFordGenerator,
    codeLines: BELLMAN_FORD_CODE,
    supportsArrayInput: false,
  },
  "floyd-warshall": {
    generator: floydWarshallGenerator,
    codeLines: FLOYD_CODE,
    supportsArrayInput: false,
  },
  prim: { generator: primGenerator, codeLines: PRIM_CODE, supportsArrayInput: false },
  kruskal: {
    generator: kruskalGenerator,
    codeLines: KRUSKAL_CODE,
    supportsArrayInput: false,
  },
  "topological-sort": {
    generator: topologicalSortGenerator,
    codeLines: TOPO_CODE,
    supportsArrayInput: false,
  },
  "a-star": {
    generator: aStarGenerator,
    codeLines: A_STAR_CODE,
    supportsArrayInput: false,
  },

  // Trees (5)
  "tree-traversals": {
    generator: treeTraversalsGenerator,
    codeLines: TREE_TRAVERSAL_CODE,
    supportsArrayInput: false,
  },
  "bst-ops": {
    generator: bstOpsGenerator,
    codeLines: BST_OPS_CODE,
    supportsArrayInput: false,
  },
  "avl-rotations": {
    generator: avlRotationsGenerator,
    codeLines: AVL_CODE,
    supportsArrayInput: false,
  },
  "binary-heap": {
    generator: binaryHeapGenerator,
    codeLines: HEAP_CODE,
    supportsArrayInput: false,
  },
  trie: { generator: trieGenerator, codeLines: TRIE_CODE, supportsArrayInput: false },

  // Dynamic Programming (7)
  "fibonacci-dp": {
    generator: fibonacciDpGenerator,
    codeLines: FIB_DP_CODE,
    supportsArrayInput: false,
  },
  "knapsack-01": {
    generator: knapsack01Generator,
    codeLines: KNAPSACK_CODE,
    supportsArrayInput: false,
  },
  lcs: { generator: lcsGenerator, codeLines: LCS_CODE, supportsArrayInput: false },
  lis: { generator: lisGenerator, codeLines: LIS_CODE, supportsArrayInput: false },
  "edit-distance": {
    generator: editDistanceGenerator,
    codeLines: EDIT_DIST_CODE,
    supportsArrayInput: false,
  },
  "matrix-chain": {
    generator: matrixChainGenerator,
    codeLines: MATRIX_CHAIN_CODE,
    supportsArrayInput: false,
  },
  "coin-change": {
    generator: coinChangeGenerator,
    codeLines: COIN_CHANGE_CODE,
    supportsArrayInput: false,
  },

  // Greedy (4)
  "activity-selection": {
    generator: activitySelectionGenerator,
    codeLines: ACTIVITY_CODE,
    supportsArrayInput: false,
  },
  "huffman-coding": {
    generator: huffmanCodingGenerator,
    codeLines: HUFFMAN_CODE,
    supportsArrayInput: false,
  },
  "fractional-knapsack": {
    generator: fractionalKnapsackGenerator,
    codeLines: FRAC_KNAP_CODE,
    supportsArrayInput: false,
  },
  "job-sequencing": {
    generator: jobSequencingGenerator,
    codeLines: JOB_SEQ_CODE,
    supportsArrayInput: false,
  },

  // Backtracking (4)
  "n-queens": {
    generator: nQueensGenerator,
    codeLines: N_QUEENS_CODE,
    supportsArrayInput: false,
  },
  "sudoku-solver": {
    generator: sudokuSolverGenerator,
    codeLines: SUDOKU_CODE,
    supportsArrayInput: false,
  },
  "subset-sum": {
    generator: subsetSumGenerator,
    codeLines: SUBSET_SUM_CODE,
    supportsArrayInput: false,
  },
  "rat-in-a-maze": {
    generator: ratInAMazeGenerator,
    codeLines: RAT_MAZE_CODE,
    supportsArrayInput: false,
  },

  // Hashing & Strings (4)
  "hash-tables": {
    generator: hashTablesGenerator,
    codeLines: HASH_TABLE_CODE,
    supportsArrayInput: false,
  },
  "collision-handling": {
    generator: collisionHandlingGenerator,
    codeLines: COLLISION_CODE,
    supportsArrayInput: false,
  },
  kmp: { generator: kmpGenerator, codeLines: KMP_CODE, supportsArrayInput: false },
  "rabin-karp": {
    generator: rabinKarpGenerator,
    codeLines: RABIN_KARP_CODE,
    supportsArrayInput: false,
  },

  // Essential Placement Patterns (8)
  "kadanes-algorithm": {
    generator: kadanesGenerator,
    codeLines: KADANE_CODE,
    supportsArrayInput: true,
  },
  "sliding-window": {
    generator: slidingWindowGenerator,
    codeLines: SLIDING_WINDOW_CODE,
    supportsArrayInput: true,
  },
  "two-pointers": {
    generator: twoPointersGenerator,
    codeLines: TWO_POINTERS_CODE,
    supportsArrayInput: true,
  },
  "dutch-national-flag": {
    generator: dutchNationalFlagGenerator,
    codeLines: DNF_CODE,
    supportsArrayInput: true,
  },
  "union-find": {
    generator: unionFindGenerator,
    codeLines: UNION_FIND_CODE,
    supportsArrayInput: false,
  },
  "monotonic-stack": {
    generator: monotonicStackGenerator,
    codeLines: MONOTONIC_STACK_CODE,
    supportsArrayInput: true,
  },
  quickselect: {
    generator: quickselectGenerator,
    codeLines: QUICKSELECT_CODE,
    supportsArrayInput: true,
  },
  "bit-manipulation": {
    generator: bitManipulationGenerator,
    codeLines: BIT_XOR_CODE,
    supportsArrayInput: true,
  },
};
