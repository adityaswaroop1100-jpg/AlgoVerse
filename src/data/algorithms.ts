import type { ZoneId } from "@/lib/zones";
import { ALGORITHM_ENRICHMENTS } from "./algorithmEnrichments";
import { COMPLETE_ALGO_CODE } from "./algorithmCompleteCode";

export type AlgoTier = "must-know" | "important" | "good-to-know";
export type AlgoDifficulty = "Easy" | "Medium" | "Hard";
export type AlgoStatus = "ready" | "coming-soon";

export interface ExamQuestion {
  type: "Dry Run" | "Theory" | "Pseudocode";
  prompt: string;
  answer: string;
}

export interface PlacementQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  companies: string[];
}

export interface AlgorithmRecord {
  slug: string;
  name: string;
  family: ZoneId;
  tier: AlgoTier;
  difficulty: AlgoDifficulty;
  examFrequency: 1 | 2 | 3 | 4 | 5;
  status: AlgoStatus;
  timeBest: string;
  timeAvg: string;
  timeWorst: string;
  space: string;
  stable?: boolean;
  inPlace?: boolean;
  tagline: string;
  intuition: string;
  analogy: string;
  coreSteps: [string, string, string];
  workedExample: string;
  clueWords: string[];
  commonTrap: string;
  recurrenceOrProof: string;
  whenToUse: string[];
  avoidWhen: string[];
  vsAlternatives: { other: string; difference: string }[];
  code: {
    cpp: string;
    java: string;
    python: string;
  };
  examQuestions: ExamQuestion[];
  placementQuestions: PlacementQuestion[];
  relatedSlugs: string[];
}

interface RawAlgoSeed {
  slug: string;
  name: string;
  family: ZoneId;
  tier: AlgoTier;
  difficulty: AlgoDifficulty;
  examFrequency: 1 | 2 | 3 | 4 | 5;
  status?: AlgoStatus;
  timeBest: string;
  timeAvg: string;
  timeWorst: string;
  space: string;
  stable?: boolean;
  inPlace?: boolean;
  tagline: string;
  intuition: string;
  analogy: string;
  coreSteps?: [string, string, string];
  whenToUse: string[];
  avoidWhen: string[];
  vsAlternatives?: { other: string; difference: string }[];
  code?: { cpp: string; java: string; python: string };
  examQuestions?: ExamQuestion[];
  placementQuestions?: PlacementQuestion[];
  relatedSlugs?: string[];
}

const SEEDS: RawAlgoSeed[] = [
  // ===================== SORTING (8) =====================
  {
    slug: "bubble-sort",
    name: "Bubble Sort",
    family: "sorting",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    status: "ready",
    timeBest: "O(n)",
    timeAvg: "O(n²)",
    timeWorst: "O(n²)",
    space: "O(1)",
    stable: true,
    inPlace: true,
    tagline: "Repeatedly swap adjacent out-of-order pairs so the largest values bubble to the right.",
    intuition:
      "On each pass, Bubble Sort walks left-to-right comparing neighbors. Whenever a left element is bigger than its right neighbor, they swap. After pass k, the k largest items are locked at the end.",
    analogy:
      "Like air bubbles rising to the surface of water — the heaviest/largest numbers float to the top of the array one pass at a time.",
    whenToUse: [
      "Tiny arrays (n < 20) where simplicity matters more than raw speed.",
      "Checking whether an array is already sorted in O(n) with the early-exit flag.",
      "University dry-run exams asking for array state after pass 1, 2, or 3.",
    ],
    avoidWhen: [
      "Large unsorted datasets (n > 1,000) — O(n²) becomes noticeably slow.",
      "When minimal writes/swaps matter (Selection Sort does at most n-1 swaps).",
    ],
    vsAlternatives: [
      {
        other: "Insertion Sort",
        difference: "Both are O(n²) worst-case and O(n) best-case, but Insertion Sort does fewer swaps in practice on nearly sorted data.",
      },
      {
        other: "Merge Sort",
        difference: "Merge Sort guarantees O(n log n) even in the worst case, at the cost of O(n) extra memory.",
      },
    ],
    code: {
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`,
      cpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
      java: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
    },
    examQuestions: [
      {
        type: "Dry Run",
        prompt: "Show the array [5, 1, 4, 2, 8] after Pass 1 of Bubble Sort.",
        answer: "[1, 4, 2, 5, 8] — 8 bubbles to the last index after 4 comparisons and 3 swaps.",
      },
      {
        type: "Theory",
        prompt: "How does the swapped flag optimize Bubble Sort's best-case complexity?",
        answer: "If a full pass completes with zero swaps, the array is already sorted, terminating in O(n) time instead of O(n²).",
      },
    ],
    placementQuestions: [
      {
        question: "What is the maximum number of swaps Bubble Sort performs on a reverse-sorted array of size n?",
        options: ["n - 1", "n(n - 1) / 2", "n log n", "2n"],
        correctIndex: 1,
        explanation: "Every pair (i, j) with i < j is inverted, requiring exactly n(n - 1) / 2 adjacent swaps.",
        companies: ["TCS", "Infosys", "Wipro"],
      },
      {
        question: "Is standard Bubble Sort stable?",
        options: [
          "Yes, because it only swaps when arr[j] > arr[j+1]",
          "No, equal elements can cross each other",
          "Only when the array has no duplicates",
          "Only with O(n) extra space",
        ],
        correctIndex: 0,
        explanation: "Using strict inequality (>) ensures equal elements never swap past one another, preserving relative order.",
        companies: ["Amazon", "Accenture"],
      },
    ],
    relatedSlugs: ["insertion-sort", "selection-sort", "merge-sort"],
  },
  {
    slug: "insertion-sort",
    name: "Insertion Sort",
    family: "sorting",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    status: "ready",
    timeBest: "O(n)",
    timeAvg: "O(n²)",
    timeWorst: "O(n²)",
    space: "O(1)",
    stable: true,
    inPlace: true,
    tagline: "Grow a sorted left prefix by sliding each new element into its exact slot.",
    intuition:
      "Assume the first element is already sorted. Pick the next element (key) and shift larger elements in the sorted left portion one position right until you open the exact home for key.",
    analogy:
      "Sorting a hand of playing cards: you pick one card at a time from the table and slide it into the right spot among the cards already sorted in your hand.",
    whenToUse: [
      "Nearly sorted arrays where elements are only a few positions from their destination.",
      "Streaming / online sorting where elements arrive one at a time.",
      "Base case for hybrid sorts like Timsort and Introsort on small subarrays (n <= 32).",
    ],
    avoidWhen: [
      "Large randomly shuffled or reverse-sorted arrays where O(n²) shifts dominate.",
    ],
    vsAlternatives: [
      {
        other: "Bubble Sort",
        difference: "Insertion Sort stops scanning as soon as it sees a smaller element, making it noticeably faster on nearly sorted inputs.",
      },
      {
        other: "Quick Sort",
        difference: "Quick Sort averages O(n log n) for large n, while Insertion Sort wins on tiny subarrays due to low overhead.",
      },
    ],
    code: {
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
      cpp: `void insertionSort(vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
      java: `void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    },
    examQuestions: [
      {
        type: "Dry Run",
        prompt: "Trace Insertion Sort on [9, 5, 1, 4, 3] after i = 2.",
        answer: "After i=1: [5, 9, 1, 4, 3]. After i=2 (inserting 1): [1, 5, 9, 4, 3].",
      },
      {
        type: "Theory",
        prompt: "Why is Insertion Sort used inside Python's Timsort?",
        answer: "Because it runs in O(n) on already/nearly sorted runs, is stable, in-place, and has tiny constant factors for small blocks.",
      },
    ],
    placementQuestions: [
      {
        question: "Which sorting algorithm is fastest when each element is at most k positions away from its sorted index (small k)?",
        options: ["Selection Sort", "Insertion Sort", "Quick Sort", "Heap Sort"],
        correctIndex: 1,
        explanation: "Each element shifts at most k times, giving O(nk) time — practically linear when k is small.",
        companies: ["Google", "Microsoft", "Flipkart"],
      },
    ],
    relatedSlugs: ["bubble-sort", "selection-sort", "merge-sort"],
  },
  {
    slug: "selection-sort",
    name: "Selection Sort",
    family: "sorting",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 4,
    timeBest: "O(n²)",
    timeAvg: "O(n²)",
    timeWorst: "O(n²)",
    space: "O(1)",
    stable: false,
    inPlace: true,
    tagline: "Find the smallest remaining element and swap it directly into the next front slot.",
    intuition: "Divide the array into a sorted left side and unsorted right side. Repeatedly scan the unsorted side for its minimum value and place it at the boundary with a single swap.",
    analogy: "Picking the shortest person from a crowd and moving them to the front of the line, one spot at a time.",
    whenToUse: ["When memory writes/swaps are expensive (at most n - 1 swaps total).", "Small datasets where predictable O(n²) behavior is acceptable."],
    avoidWhen: ["When stability is required or when input is already nearly sorted (it still does O(n²) comparisons)."],
    relatedSlugs: ["bubble-sort", "insertion-sort"],
  },
  {
    slug: "merge-sort",
    name: "Merge Sort",
    family: "sorting",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n log n)",
    timeAvg: "O(n log n)",
    timeWorst: "O(n log n)",
    space: "O(n)",
    stable: true,
    inPlace: false,
    tagline: "Divide the array in half recursively, then merge sorted halves in linear time.",
    intuition: "Split the array into halves until every subarray has size 1 (trivially sorted). Then zip pairs of sorted subarrays together by repeatedly taking the smaller front element.",
    analogy: "Two friends each sort half a deck of cards, then you interleave the two sorted piles face-up by always picking the smaller top card.",
    whenToUse: ["Guaranteed O(n log n) worst-case performance.", "Sorting linked lists (O(1) extra space) or external disk-based sorting.", "Counting inversions in O(n log n)."],
    avoidWhen: ["Strict O(1) auxiliary space constraints on arrays (use Heap Sort or Quick Sort)."],
    relatedSlugs: ["quick-sort", "insertion-sort", "heap-sort"],
  },
  {
    slug: "quick-sort",
    name: "Quick Sort",
    family: "sorting",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n log n)",
    timeAvg: "O(n log n)",
    timeWorst: "O(n²)",
    space: "O(log n)",
    stable: false,
    inPlace: true,
    tagline: "Pick a pivot, partition smaller items left and larger items right, then recurse.",
    intuition: "Choose a pivot and rearrange the array so every element <= pivot sits to its left and > pivot sits to its right. The pivot is now in its final spot; recursively sort both sides.",
    analogy: "Organizing books on a shelf by grabbing one reference book, pushing thinner books to its left and thicker books to its right.",
    whenToUse: ["Fastest general-purpose in-memory array sort due to great cache locality.", "Quickselect for finding the k-th smallest element in O(n) average time."],
    avoidWhen: ["Adversarial sorted inputs without randomized/median-of-3 pivot selection.", "When stability is mandatory."],
    relatedSlugs: ["merge-sort", "heap-sort", "insertion-sort"],
  },
  {
    slug: "heap-sort",
    name: "Heap Sort",
    family: "sorting",
    tier: "important",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(n log n)",
    timeAvg: "O(n log n)",
    timeWorst: "O(n log n)",
    space: "O(1)",
    stable: false,
    inPlace: true,
    tagline: "Build a max-heap in place and repeatedly extract the maximum to the end.",
    intuition: "Heapify the array into a max-heap in O(n). Swap the root (largest) with the last unsorted element, shrink the heap by 1, and sift down to restore the heap property.",
    analogy: "Running a tournament bracket where the champion steps onto the podium, and the remaining players re-qualify only along one branch.",
    whenToUse: ["Guaranteed O(n log n) time AND O(1) extra space.", "Embedded systems where recursion stack or extra buffers are tight."],
    avoidWhen: ["When stability or best cache locality is needed."],
    relatedSlugs: ["quick-sort", "merge-sort", "binary-heap"],
  },
  {
    slug: "counting-sort",
    name: "Counting Sort",
    family: "sorting",
    tier: "important",
    difficulty: "Easy",
    examFrequency: 3,
    timeBest: "O(n + k)",
    timeAvg: "O(n + k)",
    timeWorst: "O(n + k)",
    space: "O(k)",
    stable: true,
    inPlace: false,
    tagline: "Sort integers in linear time by tallying frequencies instead of comparing elements.",
    intuition: "Count how many times each integer value occurs in a frequency array, compute prefix sums to find final positions, and place every element directly.",
    analogy: "Sorting exam papers graded 0–100 by dropping each paper into its score bucket instead of comparing papers pairwise.",
    whenToUse: ["Integer keys with a small, known range k (e.g., ages, grades, ASCII chars).", "As the stable subroutine inside Radix Sort."],
    avoidWhen: ["Huge key ranges (k >> n) or floating-point/arbitrary objects."],
    relatedSlugs: ["radix-sort", "merge-sort"],
  },
  {
    slug: "radix-sort",
    name: "Radix Sort",
    family: "sorting",
    tier: "good-to-know",
    difficulty: "Medium",
    examFrequency: 3,
    timeBest: "O(d(n + b))",
    timeAvg: "O(d(n + b))",
    timeWorst: "O(d(n + b))",
    space: "O(n + b)",
    stable: true,
    inPlace: false,
    tagline: "Sort fixed-width numbers or strings digit by digit using a stable pass.",
    intuition: "Sort from the least significant digit to the most significant digit using Counting Sort at each digit position; stability preserves order from earlier digits.",
    analogy: "Sorting zip codes by last digit first, then second-to-last, until all digits are grouped cleanly.",
    whenToUse: ["Large sets of fixed-length integers, phone numbers, or equal-length strings."],
    avoidWhen: ["Variable-length keys with large digit counts where O(n log n) sorts are simpler."],
    relatedSlugs: ["counting-sort", "merge-sort"],
  },

  // ===================== SEARCHING (4) =====================
  {
    slug: "linear-search",
    name: "Linear Search",
    family: "searching",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 4,
    timeBest: "O(1)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(1)",
    tagline: "Scan elements one by one until you find the target or reach the end.",
    intuition: "Start at index 0 and compare every item to the target. Works on any collection — sorted or unsorted, array or linked list.",
    analogy: "Checking every pocket in your backpack one by one until you feel your keys.",
    whenToUse: ["Unsorted data or linked lists without random access.", "Tiny arrays where sorting first would cost more than one scan."],
    avoidWhen: ["Repeated lookups on large sorted arrays (use Binary Search) or unsorted data (use a Hash Table)."],
    relatedSlugs: ["binary-search", "hash-tables"],
  },
  {
    slug: "binary-search",
    name: "Binary Search",
    family: "searching",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(1)",
    timeAvg: "O(log n)",
    timeWorst: "O(log n)",
    space: "O(1)",
    tagline: "Halve a sorted search space on every comparison to find answers in O(log n).",
    intuition: "Compare the target with the middle element. If equal, done; if smaller, discard the entire right half; if larger, discard the entire left half.",
    analogy: "Opening a dictionary right in the middle: if your word comes later alphabetically, you ignore the entire first half immediately.",
    whenToUse: ["Sorted arrays or monotonic predicates ('Binary Search on Answer' in placements).", "Finding first/last occurrence (lower_bound / upper_bound)."],
    avoidWhen: ["Unsorted data or structures without O(1) random access (like linked lists)."],
    relatedSlugs: ["linear-search", "jump-search", "bst-ops"],
  },
  {
    slug: "jump-search",
    name: "Jump Search",
    family: "searching",
    tier: "good-to-know",
    difficulty: "Easy",
    examFrequency: 2,
    timeBest: "O(1)",
    timeAvg: "O(√n)",
    timeWorst: "O(√n)",
    space: "O(1)",
    tagline: "Jump ahead in fixed √n blocks on a sorted array, then scan backward linearly.",
    intuition: "Skip forward by √n steps until you pass the target, then perform a short linear scan inside that single block.",
    analogy: "Flipping through a book 10 pages at a time until you pass your chapter, then flipping back one page at a time.",
    whenToUse: ["Sorted lists where jumping backward is costly (only jumps forward once per block)."],
    avoidWhen: ["Random-access arrays where Binary Search achieves O(log n)."],
    relatedSlugs: ["binary-search", "interpolation-search"],
  },
  {
    slug: "interpolation-search",
    name: "Interpolation Search",
    family: "searching",
    tier: "good-to-know",
    difficulty: "Medium",
    examFrequency: 2,
    timeBest: "O(1)",
    timeAvg: "O(log log n)",
    timeWorst: "O(n)",
    space: "O(1)",
    tagline: "Estimate where the target lies proportionally instead of always probing the midpoint.",
    intuition: "Using linear interpolation on the values at low and high, jump straight near the target's expected index.",
    analogy: "Looking for 'Zebra' near the very back of a phone book instead of starting at M.",
    whenToUse: ["Large, uniformly distributed sorted numeric datasets."],
    avoidWhen: ["Skewed or exponential distributions where probes degrade to O(n)."],
    relatedSlugs: ["binary-search", "jump-search"],
  },

  // ===================== GRAPHS (9) =====================
  {
    slug: "bfs",
    name: "Breadth-First Search (BFS)",
    family: "graphs",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(V + E)",
    timeAvg: "O(V + E)",
    timeWorst: "O(V + E)",
    space: "O(V)",
    tagline: "Explore a graph level by level using a FIFO queue — guarantees shortest unweighted paths.",
    intuition: "Push the start node into a queue. Repeatedly pop the front node and enqueue all unvisited neighbors. Every node is discovered via the fewest possible edges.",
    analogy: "Ripples spreading outward in concentric rings when you drop a pebble in a pond.",
    whenToUse: ["Shortest path in unweighted graphs or grids (fewest hops/steps).", "Level-order traversal, bipartite checking, multi-source spread problems."],
    avoidWhen: ["Weighted graphs with varying positive edge costs (use Dijkstra) or deep path enumeration (use DFS)."],
    relatedSlugs: ["dfs", "dijkstra", "topological-sort"],
  },
  {
    slug: "dfs",
    name: "Depth-First Search (DFS)",
    family: "graphs",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(V + E)",
    timeAvg: "O(V + E)",
    timeWorst: "O(V + E)",
    space: "O(V)",
    tagline: "Plunge as deep as possible along each branch before backtracking.",
    intuition: "Use recursion (or an explicit stack) to follow an edge to an unvisited neighbor until hitting a dead end, then backtrack and explore remaining edges.",
    analogy: "Walking through a maze by always following one corridor until it ends, leaving chalk marks so you don't walk in circles.",
    whenToUse: ["Cycle detection, connected components, topological sorting, bridges/articulation points.", "Path existence and tree/graph backtracking."],
    avoidWhen: ["Finding the shortest number of hops in an unweighted graph (use BFS)."],
    relatedSlugs: ["bfs", "topological-sort", "n-queens"],
  },
  {
    slug: "dijkstra",
    name: "Dijkstra's Algorithm",
    family: "graphs",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O((V + E) log V)",
    timeAvg: "O((V + E) log V)",
    timeWorst: "O((V + E) log V)",
    space: "O(V)",
    tagline: "Greedy shortest path from one source on graphs with non-negative edge weights.",
    intuition: "Maintain tentative distances in a min-priority queue. Always settle the closest unsettled node and relax its outgoing edges.",
    analogy: "Water flowing through pipes of different lengths — the first trickle to reach any junction is guaranteed to be the fastest path.",
    whenToUse: ["Single-source shortest path with non-negative weights (maps, network latency, routing)."],
    avoidWhen: ["Any negative edge weights exist (use Bellman-Ford instead)."],
    relatedSlugs: ["bellman-ford", "bfs", "a-star"],
  },
  {
    slug: "bellman-ford",
    name: "Bellman-Ford",
    family: "graphs",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(VE)",
    timeAvg: "O(VE)",
    timeWorst: "O(VE)",
    space: "O(V)",
    tagline: "Shortest paths even with negative edge weights, plus negative-cycle detection.",
    intuition: "Relax every edge V - 1 times. If a V-th pass can still shorten any distance, a negative-weight cycle is reachable.",
    analogy: "Propagating flight-deal updates across all routes up to V - 1 layovers; if prices still drop on layover V, there's an infinite arbitrage loop.",
    whenToUse: ["Graphs with negative edge weights.", "Detecting negative cycles (e.g., currency arbitrage)."],
    avoidWhen: ["All weights are non-negative (Dijkstra is much faster)."],
    relatedSlugs: ["dijkstra", "floyd-warshall"],
  },
  {
    slug: "floyd-warshall",
    name: "Floyd-Warshall",
    family: "graphs",
    tier: "important",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(V³)",
    timeAvg: "O(V³)",
    timeWorst: "O(V³)",
    space: "O(V²)",
    tagline: "All-pairs shortest paths in 4 lines of dynamic programming.",
    intuition: "For every intermediate vertex k, check whether routing from i to j through k improves dist[i][j].",
    analogy: "Checking whether adding one new connecting airport makes any city-to-city trip shorter.",
    whenToUse: ["All-pairs shortest paths on dense or small graphs (V <= 400).", "Transitive closure of a directed graph."],
    avoidWhen: ["Large sparse graphs (run Dijkstra from each node instead)."],
    relatedSlugs: ["bellman-ford", "dijkstra"],
  },
  {
    slug: "prim",
    name: "Prim's Algorithm",
    family: "graphs",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(E log V)",
    timeAvg: "O(E log V)",
    timeWorst: "O(E log V)",
    space: "O(V)",
    tagline: "Grow a Minimum Spanning Tree outward from one vertex by always adding the cheapest frontier edge.",
    intuition: "Start with any node in the MST. Use a min-heap to repeatedly pick the lowest-weight edge connecting an MST node to an unvisited node.",
    analogy: "Expanding a power grid neighborhood by neighborhood, always laying the shortest cable to the next unconnected house.",
    whenToUse: ["Minimum Spanning Tree on dense graphs or adjacency-matrix representations."],
    avoidWhen: ["Directed graphs or when you want edge-list sorting (Kruskal is simpler)."],
    relatedSlugs: ["kruskal", "dijkstra"],
  },
  {
    slug: "kruskal",
    name: "Kruskal's Algorithm",
    family: "graphs",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(E log E)",
    timeAvg: "O(E log E)",
    timeWorst: "O(E log E)",
    space: "O(V)",
    tagline: "Sort all edges by weight and greedily add any edge that doesn't form a cycle.",
    intuition: "Sort edges ascending. Walk through them using Disjoint Set Union (Union-Find): if the two endpoints are in different sets, union them and include the edge.",
    analogy: "Connecting islands with bridges in order of cheapest bridge first, skipping any bridge between islands already connected.",
    whenToUse: ["Minimum Spanning Tree on sparse graphs or when edges are given as a list."],
    avoidWhen: ["Directed minimum arborescence problems."],
    relatedSlugs: ["prim", "dijkstra"],
  },
  {
    slug: "topological-sort",
    name: "Topological Sort",
    family: "graphs",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(V + E)",
    timeAvg: "O(V + E)",
    timeWorst: "O(V + E)",
    space: "O(V)",
    tagline: "Order tasks in a Directed Acyclic Graph so every prerequisite comes before its dependent.",
    intuition: "Kahn's algorithm repeatedly removes nodes with in-degree 0 using a queue. Alternatively, record DFS finish times in reverse.",
    analogy: "Planning your semester courses so every prerequisite class is taken before the advanced course that requires it.",
    whenToUse: ["Build systems, task scheduling, course prerequisites, DAG shortest paths."],
    avoidWhen: ["Graphs containing cycles (Kahn's detects cycles when output size < V)."],
    relatedSlugs: ["bfs", "dfs"],
  },
  {
    slug: "a-star",
    name: "A* Search",
    family: "graphs",
    tier: "good-to-know",
    difficulty: "Hard",
    examFrequency: 3,
    timeBest: "O(E)",
    timeAvg: "O(E log V)",
    timeWorst: "O(b^d)",
    space: "O(V)",
    tagline: "Goal-directed shortest path combining actual cost g(n) with an admissible heuristic h(n).",
    intuition: "Like Dijkstra, but prioritizes nodes by f(n) = g(n) + h(n) so the search steers directly toward the destination instead of expanding uniformly in all directions.",
    analogy: "Navigating a city using both distance already walked and a compass pointing straight at your destination.",
    whenToUse: ["Point-to-point shortest path on maps, games, and robotics grids with a good heuristic (e.g., Manhattan/Euclidean)."],
    avoidWhen: ["No admissible heuristic exists (reduces to Dijkstra)."],
    relatedSlugs: ["dijkstra", "bfs"],
  },

  // ===================== TREES (5) =====================
  {
    slug: "tree-traversals",
    name: "Tree Traversals (In/Pre/Post)",
    family: "trees",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(h)",
    tagline: "Visit every node of a binary tree in Preorder, Inorder, Postorder, or Level-order.",
    intuition: "Inorder (L-Root-R) yields sorted order on a BST; Preorder (Root-L-R) clones/serializes trees; Postorder (L-R-Root) deletes or evaluates expression trees.",
    analogy: "Touring a museum floor by choosing whether to read the room plaque before, between, or after visiting its side wings.",
    whenToUse: ["Every binary tree interview or exam problem — reconstructing trees, evaluating expressions, validating BSTs."],
    avoidWhen: ["Extremely deep skewed trees without iterative traversal (risk of recursion stack overflow)."],
    relatedSlugs: ["bst-ops", "dfs", "bfs"],
  },
  {
    slug: "bst-ops",
    name: "BST Operations",
    family: "trees",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(log n)",
    timeAvg: "O(log n)",
    timeWorst: "O(n)",
    space: "O(h)",
    tagline: "Search, insert, and delete in a Binary Search Tree by steering left or right at every node.",
    intuition: "Left subtree keys are strictly smaller; right subtree keys are larger. Deletion of a 2-child node swaps with its inorder successor.",
    analogy: "A branching sign-post at every fork telling you 'smaller go left, larger go right'.",
    whenToUse: ["Dynamic ordered data requiring fast search, predecessor/successor, and range queries."],
    avoidWhen: ["Sorted insertion streams without self-balancing (degrades into a linked list; use AVL/Red-Black)."],
    relatedSlugs: ["avl-rotations", "tree-traversals", "binary-search"],
  },
  {
    slug: "avl-rotations",
    name: "AVL Tree Rotations",
    family: "trees",
    tier: "important",
    difficulty: "Hard",
    examFrequency: 4,
    timeBest: "O(log n)",
    timeAvg: "O(log n)",
    timeWorst: "O(log n)",
    space: "O(n)",
    tagline: "Keep a BST strictly balanced (height diff <= 1) using LL, RR, LR, and RL rotations.",
    intuition: "Track each node's balance factor (left height - right height). Whenever an insert/delete pushes it to ±2, apply 1 or 2 pointer rotations to restore O(log n) height.",
    analogy: "Re-centering a seesaw by shifting the pivot one notch whenever one side dips too low.",
    whenToUse: ["Read-heavy ordered maps/sets where worst-case O(log n) lookup is mandatory."],
    avoidWhen: ["Write-heavy workloads where Red-Black trees do fewer rotations."],
    relatedSlugs: ["bst-ops", "tree-traversals"],
  },
  {
    slug: "binary-heap",
    name: "Binary Heap / Priority Queue",
    family: "trees",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(1) peek",
    timeAvg: "O(log n) push/pop",
    timeWorst: "O(log n)",
    space: "O(n)",
    tagline: "Complete binary tree stored in an array for instant min/max extraction.",
    intuition: "Every parent dominates its children. Insert at the end and bubble up; remove root, move last item to root, and sift down.",
    analogy: "An emergency room triage desk that always calls the highest-priority patient next.",
    whenToUse: ["Top-K elements, median maintenance, Dijkstra, Prim, Huffman coding, task schedulers."],
    avoidWhen: ["Searching for arbitrary non-root values (O(n))."],
    relatedSlugs: ["heap-sort", "dijkstra", "huffman-coding"],
  },
  {
    slug: "trie",
    name: "Trie (Prefix Tree)",
    family: "trees",
    tier: "important",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(L)",
    timeAvg: "O(L)",
    timeWorst: "O(L)",
    space: "O(N · Σ)",
    tagline: "Store strings character-by-character so prefix lookups take time proportional only to word length L.",
    intuition: "Shared prefixes share the same root-to-node path, enabling instant autocomplete and prefix counting.",
    analogy: "A tabbed index where words sharing 'alg...' all live inside the same nested folder path.",
    whenToUse: ["Autocomplete, spell-checkers, IP routing, word search puzzles."],
    avoidWhen: ["Memory is tight and only exact whole-word lookup is needed (Hash Set uses less RAM)."],
    relatedSlugs: ["hash-tables", "kmp"],
  },

  // ===================== DYNAMIC PROGRAMMING (7) =====================
  {
    slug: "fibonacci-dp",
    name: "Fibonacci (Memo & Tabulation)",
    family: "dp",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 4,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(1)",
    tagline: "The gateway to DP: collapse an O(2^n) recursion tree into O(n) by caching subproblems.",
    intuition: "Naive recursion recomputes fib(k) exponentially many times. Storing each result once turns the tree into a straight line — and you only need the last two values.",
    analogy: "Writing down a math answer on a sticky note so you never re-multiply it ten times.",
    whenToUse: ["Learning top-down memoization vs bottom-up tabulation and space optimization.", "Climbing stairs / tiling / house robber patterns."],
    avoidWhen: ["n > 10^12 (use O(log n) matrix exponentiation)."],
    relatedSlugs: ["coin-change", "knapsack-01"],
  },
  {
    slug: "knapsack-01",
    name: "0/1 Knapsack",
    family: "dp",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(nW)",
    timeAvg: "O(nW)",
    timeWorst: "O(nW)",
    space: "O(W)",
    tagline: "Maximize total value within a weight budget when each item is either taken once or skipped.",
    intuition: "For each item i and remaining capacity w, take the better of skipping item i (dp[i-1][w]) or taking it (val[i] + dp[i-1][w - wt[i]]).",
    analogy: "Packing a carry-on suitcase where every gadget either comes whole or stays home.",
    whenToUse: ["Discrete take-or-skip resource allocation, Subset Sum, Partition Equal Subset Sum."],
    avoidWhen: ["Items can be split fractionally (use Greedy Fractional Knapsack in O(n log n))."],
    relatedSlugs: ["fractional-knapsack", "coin-change", "subset-sum"],
  },
  {
    slug: "lcs",
    name: "Longest Common Subsequence (LCS)",
    family: "dp",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(mn)",
    timeAvg: "O(mn)",
    timeWorst: "O(mn)",
    space: "O(mn)",
    tagline: "Find the longest ordered sequence of characters shared by two strings.",
    intuition: "If s1[i] == s2[j], extend the diagonal dp[i-1][j-1] + 1; otherwise take max(dp[i-1][j], dp[i][j-1]).",
    analogy: "Comparing two versions of a document (like git diff) to spot the lines that stayed unchanged in order.",
    whenToUse: ["Diff tools, DNA sequence alignment, Longest Palindromic Subsequence."],
    avoidWhen: ["You need a contiguous substring instead of a subsequence (reset to 0 on mismatch)."],
    relatedSlugs: ["edit-distance", "lis"],
  },
  {
    slug: "lis",
    name: "Longest Increasing Subsequence (LIS)",
    family: "dp",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n log n)",
    timeAvg: "O(n log n)",
    timeWorst: "O(n²)",
    space: "O(n)",
    tagline: "Find the longest strictly increasing subsequence using DP or patience sorting + binary search.",
    intuition: "O(n²) DP checks all earlier smaller elements. O(n log n) maintains a tails array of smallest possible tail for each length and binary-searches where each number fits.",
    analogy: "Stacking numbered cards into piles where each new card goes on the leftmost pile with a larger top card.",
    whenToUse: ["Box stacking, Russian doll envelopes, scheduling increasing chains."],
    avoidWhen: ["Contiguous increasing subarray is asked (simple O(n) single pass suffices)."],
    relatedSlugs: ["lcs", "binary-search"],
  },
  {
    slug: "edit-distance",
    name: "Edit Distance (Levenshtein)",
    family: "dp",
    tier: "must-know",
    difficulty: "Hard",
    examFrequency: 4,
    timeBest: "O(mn)",
    timeAvg: "O(mn)",
    timeWorst: "O(mn)",
    space: "O(mn)",
    tagline: "Minimum insertions, deletions, and replacements to transform string A into string B.",
    intuition: "Matching characters cost 0 (take diagonal); mismatches cost 1 + min(insert, delete, replace).",
    analogy: "How a spell-checker measures how many keystrokes separate 'algoritm' from 'algorithm'.",
    whenToUse: ["Fuzzy search, spell correction, bioinformatics string alignment."],
    avoidWhen: ["Only exact substring matching is needed (use KMP)."],
    relatedSlugs: ["lcs", "kmp"],
  },
  {
    slug: "matrix-chain",
    name: "Matrix Chain Multiplication",
    family: "dp",
    tier: "important",
    difficulty: "Hard",
    examFrequency: 4,
    timeBest: "O(n³)",
    timeAvg: "O(n³)",
    timeWorst: "O(n³)",
    space: "O(n²)",
    tagline: "Classic Interval DP: parenthesize a chain of matrices to minimize scalar multiplications.",
    intuition: "Solve for subchains of length 2, 3, ..., n by trying every split point k between i and j.",
    analogy: "Choosing the order to merge team reports so you combine the smallest drafts first.",
    whenToUse: ["University DAA exams and any Interval DP (Burst Balloons, Polygon Triangulation)."],
    avoidWhen: ["Order of operations is fixed or linear."],
    relatedSlugs: ["knapsack-01", "lcs"],
  },
  {
    slug: "coin-change",
    name: "Coin Change",
    family: "dp",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n · amount)",
    timeAvg: "O(n · amount)",
    timeWorst: "O(n · amount)",
    space: "O(amount)",
    tagline: "Fewest coins (or number of ways) to make a target amount with unlimited coin supply.",
    intuition: "Build dp[a] from 1 to amount by trying every coin c <= a: dp[a] = min(dp[a], 1 + dp[a - c]).",
    analogy: "Making exact change with arbitrary denominations where grabbing the biggest coin first can trap you.",
    whenToUse: ["Unbounded knapsack variants and arbitrary coin systems where greedy fails."],
    avoidWhen: ["Canonical currency systems where greedy is proven optimal."],
    relatedSlugs: ["knapsack-01", "fibonacci-dp"],
  },

  // ===================== GREEDY (4) =====================
  {
    slug: "activity-selection",
    name: "Activity Selection",
    family: "greedy",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(n log n)",
    timeAvg: "O(n log n)",
    timeWorst: "O(n log n)",
    space: "O(1)",
    tagline: "Pick the maximum number of non-overlapping intervals by always choosing the earliest finish time.",
    intuition: "Sort intervals by end time. Picking the activity that finishes earliest leaves the maximum remaining timeline for future activities.",
    analogy: "Booking as many talks as possible at a conference by always attending the next talk that ends soonest.",
    whenToUse: ["Interval scheduling, meeting rooms, minimum arrows to burst balloons."],
    avoidWhen: ["Intervals have different weights/profits (use Weighted Interval Scheduling DP)."],
    relatedSlugs: ["job-sequencing", "fractional-knapsack"],
  },
  {
    slug: "huffman-coding",
    name: "Huffman Coding",
    family: "greedy",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n log n)",
    timeAvg: "O(n log n)",
    timeWorst: "O(n log n)",
    space: "O(n)",
    tagline: "Optimal lossless prefix-free compression by merging the two rarest symbols first.",
    intuition: "Put all symbol frequencies in a min-heap. Repeatedly merge the two smallest nodes into a parent node until one tree remains — frequent characters get short codes.",
    analogy: "Giving the most common letters in Morse code ('E' = dot) the shortest signals.",
    whenToUse: ["Data compression (ZIP, JPEG, MP3), optimal merge patterns."],
    avoidWhen: ["All symbols have equal probability (fixed-length encoding is already optimal)."],
    relatedSlugs: ["binary-heap", "activity-selection"],
  },
  {
    slug: "fractional-knapsack",
    name: "Fractional Knapsack",
    family: "greedy",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 4,
    timeBest: "O(n log n)",
    timeAvg: "O(n log n)",
    timeWorst: "O(n log n)",
    space: "O(1)",
    tagline: "Sort items by value-per-weight ratio and greedily fill the bag, slicing the last item if needed.",
    intuition: "Because items are divisible, taking as much as possible of the highest value/weight density is always globally optimal.",
    analogy: "Filling a spice jar with the most expensive saffron per gram first before adding cheaper spices.",
    whenToUse: ["Divisible resources (liquids, grain, bandwidth allocation)."],
    avoidWhen: ["Items cannot be split (0/1 Knapsack requires DP!)."],
    relatedSlugs: ["knapsack-01", "activity-selection"],
  },
  {
    slug: "job-sequencing",
    name: "Job Sequencing with Deadlines",
    family: "greedy",
    tier: "important",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(n log n)",
    timeAvg: "O(n²)",
    timeWorst: "O(n²)",
    space: "O(n)",
    tagline: "Maximize profit by scheduling highest-profit jobs as late as possible before their deadline.",
    intuition: "Sort jobs by profit descending. Place each job in the latest free slot <= its deadline so earlier slots stay open for tighter-deadline jobs.",
    analogy: "Doing your highest-paying freelance gig right before its due date so earlier days stay free for urgent tasks.",
    whenToUse: ["Unit-time jobs with deadlines and profits."],
    avoidWhen: ["Jobs have varying durations (becomes NP-hard / DP)."],
    relatedSlugs: ["activity-selection", "fractional-knapsack"],
  },

  // ===================== BACKTRACKING (4) =====================
  {
    slug: "n-queens",
    name: "N-Queens",
    family: "backtracking",
    tier: "must-know",
    difficulty: "Hard",
    examFrequency: 5,
    timeBest: "O(N!)",
    timeAvg: "O(N!)",
    timeWorst: "O(N!)",
    space: "O(N)",
    tagline: "Place N queens on an N×N board with no attacks by pruning invalid rows, columns, and diagonals.",
    intuition: "Place one queen per row. Track occupied columns and both diagonals in O(1) sets; if a row has no safe square, undo the previous queen and try the next column.",
    analogy: "Solving a logic puzzle in pencil: place a piece, check if it breaks a rule, and erase backward the instant you hit a contradiction.",
    whenToUse: ["Constraint satisfaction problems and learning choose -> explore -> unchoose backtracking."],
    avoidWhen: ["Large N where only one valid configuration is needed without full enumeration (use local search)."],
    relatedSlugs: ["sudoku-solver", "subset-sum", "dfs"],
  },
  {
    slug: "sudoku-solver",
    name: "Sudoku Solver",
    family: "backtracking",
    tier: "important",
    difficulty: "Hard",
    examFrequency: 3,
    timeBest: "O(1)",
    timeAvg: "O(9^m)",
    timeWorst: "O(9^81)",
    space: "O(81)",
    tagline: "Fill empty cells with digits 1–9 while respecting row, column, and 3×3 box constraints.",
    intuition: "Find an empty cell, try digits valid in its row/col/box, recurse, and backtrack if no digit leads to a complete board.",
    analogy: "Trying a candidate number in a Sudoku square and rewinding as soon as another box runs out of legal options.",
    whenToUse: ["Exact constraint satisfaction grids and placement backtracking interviews."],
    avoidWhen: ["Problems without tight pruning constraints."],
    relatedSlugs: ["n-queens", "rat-in-a-maze"],
  },
  {
    slug: "subset-sum",
    name: "Subset Sum",
    family: "backtracking",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(n)",
    timeAvg: "O(2^n)",
    timeWorst: "O(2^n)",
    space: "O(n)",
    tagline: "Explore include/exclude branches to find subsets summing to a target value.",
    intuition: "At every element, branch twice: include it or skip it. Prune immediately when the running sum exceeds the target (for positive numbers).",
    analogy: "Picking coins from a jar to hit an exact amount, stopping the moment a handful goes over.",
    whenToUse: ["Generating all valid combinations/subsets (Combination Sum in placements)."],
    avoidWhen: ["Only yes/no existence is needed with bounded target (use DP in O(n·target))."],
    relatedSlugs: ["knapsack-01", "n-queens"],
  },
  {
    slug: "rat-in-a-maze",
    name: "Rat in a Maze",
    family: "backtracking",
    tier: "important",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(N²)",
    timeAvg: "O(4^(N²))",
    timeWorst: "O(4^(N²))",
    space: "O(N²)",
    tagline: "Enumerate all valid paths from top-left to bottom-right in a blocked grid.",
    intuition: "Move D/L/R/U from each cell, mark visited to prevent loops, and unmark on backtrack so other paths can reuse the cell.",
    analogy: "Exploring every distinct hiking trail to a summit, picking up your trail markers whenever you step back to a fork.",
    whenToUse: ["Finding ALL paths in a grid or word-search puzzles."],
    avoidWhen: ["You only need the single SHORTEST path (use BFS in O(N²))."],
    relatedSlugs: ["bfs", "dfs", "n-queens"],
  },

  // ===================== HASHING & STRINGS (4) =====================
  {
    slug: "hash-tables",
    name: "Hash Tables",
    family: "hashing",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(1)",
    timeAvg: "O(1)",
    timeWorst: "O(n)",
    space: "O(n)",
    tagline: "Map keys through a hash function into array buckets for near-instant O(1) lookup.",
    intuition: "Convert a key into an integer index modulo table size. Resize (rehash) when load factor grows too high to keep chains short.",
    analogy: "A coat check where your ticket number tells the attendant the exact hook holding your jacket.",
    whenToUse: ["Two-Sum, frequency counts, caching, deduplication, O(1) membership checks."],
    avoidWhen: ["You need keys in sorted order or range queries (use a Balanced BST)."],
    relatedSlugs: ["collision-handling", "trie"],
  },
  {
    slug: "collision-handling",
    name: "Collision Handling",
    family: "hashing",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(1)",
    timeAvg: "O(1 + α)",
    timeWorst: "O(n)",
    space: "O(n)",
    tagline: "Resolve hash collisions via Separate Chaining, Linear Probing, Quadratic Probing, or Double Hashing.",
    intuition: "When two keys hash to the same slot, either attach a linked list/bucket (chaining) or probe systematically for the next open slot (open addressing).",
    analogy: "If your assigned parking spot is taken, either double-park in a side lane (chaining) or check the next open numbered stall (probing).",
    whenToUse: ["University exam questions asking to trace Linear/Quadratic Probing and Double Hashing tables."],
    avoidWhen: ["Load factor α approaches 1.0 in open addressing without resizing."],
    relatedSlugs: ["hash-tables", "rabin-karp"],
  },
  {
    slug: "kmp",
    name: "KMP String Matching",
    family: "hashing",
    tier: "must-know",
    difficulty: "Hard",
    examFrequency: 4,
    timeBest: "O(n + m)",
    timeAvg: "O(n + m)",
    timeWorst: "O(n + m)",
    space: "O(m)",
    tagline: "Find a pattern in text in guaranteed linear time without ever backing up the text pointer.",
    intuition: "Precompute the LPS (Longest Proper Prefix which is also Suffix) array for the pattern. On mismatch, jump the pattern index using LPS instead of restarting from 0.",
    analogy: "Remembering how much of a word you already matched so a typo doesn't force you to re-read the whole sentence.",
    whenToUse: ["Worst-case O(n + m) pattern matching and repetitive prefix-suffix string problems."],
    avoidWhen: ["Multi-pattern matching (use Rabin-Karp or Aho-Corasick)."],
    relatedSlugs: ["rabin-karp", "trie"],
  },
  {
    slug: "rabin-karp",
    name: "Rabin-Karp Rolling Hash",
    family: "hashing",
    tier: "important",
    difficulty: "Medium",
    examFrequency: 4,
    timeBest: "O(n + m)",
    timeAvg: "O(n + m)",
    timeWorst: "O(nm)",
    space: "O(1)",
    tagline: "Slide a window across text updating its hash in O(1) to spot pattern matches fast.",
    intuition: "Hash the pattern and the first window. Slide right by subtracting the outgoing character and adding the incoming one; verify characters only when hashes match.",
    analogy: "Checking book weights before opening the cover — only inspect pages when the weight matches.",
    whenToUse: ["Plagiarism detection, multi-pattern search, 2D matrix pattern matching."],
    avoidWhen: ["Adversarial hash collisions without double-mod hashing (use KMP for guaranteed O(n + m))."],
    relatedSlugs: ["kmp", "hash-tables"],
  },
  // ===================== ESSENTIAL PLACEMENT PATTERNS (8) =====================
  {
    slug: "kadanes-algorithm",
    name: "Kadane's Algorithm",
    family: "dp",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(1)",
    tagline: "Find the maximum contiguous subarray sum in a single linear pass.",
    intuition: "At each element, either extend the running subarray (curr + x) or discard a negative prefix and start fresh at x.",
    analogy: "Tracking a road trip's best stretch — if your net energy drops below zero, reset your starting point at the next town.",
    coreSteps: [
      "Initialize curr = nums[0] and best = nums[0].",
      "For each element x, set curr = max(x, curr + x).",
      "Update best = max(best, curr) at every step.",
    ],
    whenToUse: ["Maximum sum contiguous subarray, max circular subarray, best time to buy/sell stock (diff form)."],
    avoidWhen: ["Non-contiguous subsequence (just sum positive numbers) or k-constrained windows (use Sliding Window)."],
    relatedSlugs: ["sliding-window", "fibonacci-dp"],
  },
  {
    slug: "sliding-window",
    name: "Sliding Window",
    family: "searching",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(k)",
    tagline: "Maintain a dynamic contiguous range [L..R] to turn O(n²) subarray scans into O(n).",
    intuition: "Expand R to include new elements; whenever a window rule breaks (or reaches size k), shrink L from the left without restarting.",
    analogy: "Sliding a magnifying frame across a strip of numbers — you only look at what enters on the right and leaves on the left.",
    coreSteps: [
      "Expand right pointer R and update window state.",
      "While window violates (or satisfies) the condition, shrink left pointer L.",
      "Update the best answer (max length, min length, or count).",
    ],
    whenToUse: ["Longest/shortest contiguous subarray or substring with a sum, distinct-char, or frequency constraint."],
    avoidWhen: ["Negative numbers break monotonic window shrinking (use Prefix Sum + Hash Map instead)."],
    relatedSlugs: ["two-pointers", "kadanes-algorithm"],
  },
  {
    slug: "two-pointers",
    name: "Two Pointers",
    family: "searching",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(1)",
    tagline: "Walk two indices inward (or fast/slow) to eliminate nested loops.",
    intuition: "In sorted arrays, if arr[L] + arr[R] is too small, only moving L right can increase it; if too large, only moving R left can decrease it.",
    analogy: "Two people searching a sorted bookshelf from opposite ends until their book prices hit the target.",
    coreSteps: [
      "Place L = 0 and R = n - 1 (or sort first if unsorted).",
      "Compare combined state against target.",
      "Advance L or retreat R based on monotonicity.",
    ],
    whenToUse: ["Pair/triplet sum on sorted arrays, Container With Most Water, Trapping Rain Water, in-place deduplication."],
    avoidWhen: ["Unsorted data where indices must be preserved without sorting (use Hash Map)."],
    relatedSlugs: ["sliding-window", "binary-search"],
  },
  {
    slug: "dutch-national-flag",
    name: "Dutch National Flag (3-Way Partition)",
    family: "sorting",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(1)",
    inPlace: true,
    tagline: "Sort 3 distinct categories (0s, 1s, 2s) in a single O(n) pass with O(1) space.",
    intuition: "Maintain 4 regions: [0..low-1] are 0s, [low..mid-1] are 1s, [mid..high] are unknown, and [high+1..n-1] are 2s.",
    analogy: "Sorting three colored balls into left, middle, and right bins using a single inspector in the center.",
    coreSteps: [
      "If arr[mid] == 0: swap(low++, mid++).",
      "If arr[mid] == 1: mid++.",
      "If arr[mid] == 2: swap(mid, high--) without advancing mid.",
    ],
    whenToUse: ["Sort Colors (0/1/2), 3-way Quicksort partitioning with heavy duplicates."],
    avoidWhen: ["More than 3 distinct keys (use Counting Sort or Quicksort)."],
    relatedSlugs: ["quick-sort", "two-pointers"],
  },
  {
    slug: "union-find",
    name: "Union-Find (Disjoint Set Union)",
    family: "graphs",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(α(n))",
    timeAvg: "O(α(n))",
    timeWorst: "O(α(n))",
    space: "O(n)",
    tagline: "Track dynamic connected components and cycles in nearly O(1) amortized time.",
    intuition: "Each group has a root representative. Path compression flattens trees during find(), and union-by-rank keeps trees shallow.",
    analogy: "Company org charts where everyone points straight to the CEO so checking if two people share a company is instant.",
    coreSteps: [
      "Initialize parent[i] = i for all nodes.",
      "find(x) compresses paths: parent[x] = find(parent[x]).",
      "union(a, b) links the smaller-rank root under the larger-rank root.",
    ],
    whenToUse: ["Kruskal's MST, Accounts Merge, Redundant Connection, dynamic connectivity queries."],
    avoidWhen: ["Directed graphs needing topological ordering or edge deletions."],
    relatedSlugs: ["kruskal", "bfs"],
  },
  {
    slug: "monotonic-stack",
    name: "Monotonic Stack",
    family: "trees",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(n)",
    tagline: "Resolve Next Greater / Next Smaller elements for every index in O(n) total.",
    intuition: "Keep indices in strictly increasing or decreasing order on a stack; whenever a new bar breaks the order, pop and resolve waiting elements.",
    analogy: "People standing in a line looking left — a tall newcomer immediately blocks everyone shorter behind them.",
    coreSteps: [
      "Iterate through indices i = 0..n-1.",
      "Pop indices while arr[i] beats arr[stack.top] and record arr[i] as their answer.",
      "Push index i onto the stack.",
    ],
    whenToUse: ["Next Greater Element, Daily Temperatures, Stock Span, Largest Rectangle in Histogram."],
    avoidWhen: ["Sliding window maximum/minimum where expired indices must drop from the front (use Monotonic Deque)."],
    relatedSlugs: ["binary-heap", "sliding-window"],
  },
  {
    slug: "quickselect",
    name: "Quickselect (Kth Element)",
    family: "sorting",
    tier: "must-know",
    difficulty: "Medium",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n²)",
    space: "O(1)",
    inPlace: true,
    tagline: "Find the Kth smallest or largest element in O(n) average time without full sorting.",
    intuition: "Partition like Quicksort, then recurse into ONLY the half that contains target index k.",
    analogy: "Guessing a rank by splitting a crowd around one person and ignoring the half that doesn't matter.",
    coreSteps: [
      "Partition array around a pivot to get its final index p.",
      "If p == k, return arr[p].",
      "Recurse left if k < p, else recurse right.",
    ],
    whenToUse: ["Kth largest element in an array, K closest points to origin, median in O(n) average."],
    avoidWhen: ["Streaming data where elements arrive continuously (use a size-K Min-Heap instead)."],
    relatedSlugs: ["quick-sort", "binary-heap"],
  },
  {
    slug: "bit-manipulation",
    name: "Bit Manipulation (XOR & Masks)",
    family: "hashing",
    tier: "must-know",
    difficulty: "Easy",
    examFrequency: 5,
    timeBest: "O(n)",
    timeAvg: "O(n)",
    timeWorst: "O(n)",
    space: "O(1)",
    tagline: "Cancel duplicates with XOR (x ^ x = 0) and inspect bits in O(1) space.",
    intuition: "XOR is commutative and associative: any value appearing twice cancels to 0, leaving only the unpaired element.",
    analogy: "Light switches toggled twice return to off — only the switch flipped an odd number of times stays on.",
    coreSteps: [
      "Initialize accumulator ans = 0.",
      "XOR every number into ans (pairs cancel automatically).",
      "Use n & (n - 1) to count or clear set bits.",
    ],
    whenToUse: ["Single Number, Missing Number, Counting Bits, Power of Two, compact subset bitmasks (n <= 20)."],
    avoidWhen: ["Elements repeat 3+ times without bit-counting per position, or n > 25 for subset masks."],
    relatedSlugs: ["hash-tables", "subset-sum"],
  },
];

function hydrateAlgorithm(seed: RawAlgoSeed): AlgorithmRecord {
  const rich = ALGORITHM_ENRICHMENTS[seed.slug];
  const baseExam: ExamQuestion[] = rich?.examQuestions ?? seed.examQuestions ?? [
    {
      type: "Theory",
      prompt: `Derive the best, average, and worst-case time complexity of ${seed.name}, plus its auxiliary space.`,
      answer: `Best: ${seed.timeBest} | Average: ${seed.timeAvg} | Worst: ${seed.timeWorst} | Space: ${seed.space}. ${seed.intuition}`,
    },
    {
      type: "Dry Run",
      prompt: `Explain step by step how ${seed.name} works on a small example and when it beats alternatives.`,
      answer: `${seed.intuition} Best used when: ${seed.whenToUse[0] ?? seed.tagline}`,
    },
    {
      type: "Pseudocode",
      prompt: `What is the single most common bug or pitfall when implementing ${seed.name} in an exam?`,
      answer: rich?.commonTrap ?? (seed.avoidWhen[0] ?? `Check boundary conditions and invariant updates carefully for ${seed.name}.`),
    },
  ];

  const basePlacement: PlacementQuestion[] = rich?.placementQuestions ?? seed.placementQuestions ?? [
    {
      question: `What is the worst-case time complexity of ${seed.name}?`,
      options: [seed.timeWorst, "O(1)", "O(n!)", "O(log log n)"].filter(
        (v, idx, arr) => arr.indexOf(v) === idx
      ),
      correctIndex: 0,
      explanation: `${seed.name} runs in ${seed.timeWorst} worst-case time and uses ${seed.space} auxiliary space.`,
      companies: ["Amazon", "Microsoft", "TCS"],
    },
    {
      question: `Which scenario is the strongest clue to reach for ${seed.name}?`,
      options: [
        seed.whenToUse[0] ?? seed.tagline,
        "Sorting random 64-bit floating-point numbers in O(1)",
        "Finding the median of an unsorted stream without memory",
        "None of the above",
      ],
      correctIndex: 0,
      explanation: `${seed.name} excels here because: ${seed.tagline}`,
      companies: ["Google", "Flipkart", "Infosys"],
    },
  ];

  return {
    ...seed,
    status: "ready",
    coreSteps: rich?.coreSteps ?? seed.coreSteps ?? [
      `Initialize the core state structure for ${seed.name} (${seed.space} space).`,
      seed.tagline,
      `Terminate once the invariant holds across all elements, achieving ${seed.timeAvg} average time.`,
    ],
    workedExample:
      rich?.workedExample ??
      `Run the live visualizer above step-by-step to trace ${seed.name} and watch how each state transition leads directly to the final result.`,
    clueWords: rich?.clueWords ?? [
      seed.family,
      seed.timeAvg,
      seed.difficulty.toLowerCase(),
    ],
    commonTrap:
      rich?.commonTrap ??
      (seed.avoidWhen[0] ?? `Watch edge cases and constraints before choosing ${seed.name}.`),
    recurrenceOrProof:
      rich?.recurrenceOrProof ??
      `Time: Best ${seed.timeBest}, Avg ${seed.timeAvg}, Worst ${seed.timeWorst} · Auxiliary Space: ${seed.space}.`,
    vsAlternatives: seed.vsAlternatives ?? [
      {
        other: "Brute Force",
        difference: `${seed.name} improves structure or asymptotic efficiency (${seed.timeAvg}) over naive enumeration.`,
      },
    ],
    code: COMPLETE_ALGO_CODE[seed.slug] ?? rich?.code ?? seed.code ?? {
      python: `# ${seed.name} (${seed.timeAvg} time, ${seed.space} space)
def ${seed.slug.replace(/-/g, "_")}(data):
    # 1. Initialize state
    result = data
    # 2. Core invariant: ${seed.tagline}
    return result`,
      cpp: `// ${seed.name} (${seed.timeAvg} time, ${seed.space} space)
void ${seed.slug.replace(/-/g, "_")}(auto& data) {
    // Core invariant: ${seed.tagline}
}`,
      java: `// ${seed.name} (${seed.timeAvg} time, ${seed.space} space)
void ${seed.slug.replace(/-/g, "_")}(int[] data) {
    // Core invariant: ${seed.tagline}
}`,
    },
    examQuestions: baseExam,
    placementQuestions: basePlacement,
    relatedSlugs: seed.relatedSlugs ?? ["bubble-sort", "insertion-sort"],
  };
}

export const ALGORITHMS: AlgorithmRecord[] = SEEDS.map(hydrateAlgorithm);

export const ALGORITHM_MAP: Record<string, AlgorithmRecord> = ALGORITHMS.reduce(
  (acc, algo) => {
    acc[algo.slug] = algo;
    return acc;
  },
  {} as Record<string, AlgorithmRecord>
);

export function getAlgorithmBySlug(slug: string): AlgorithmRecord | undefined {
  return ALGORITHM_MAP[slug];
}
