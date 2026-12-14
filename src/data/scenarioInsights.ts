import type { ScenarioItem } from "./scenariosTypes";
import { SCENARIO_GROUP_MAP } from "./scenarioGroups";

export interface DecodedClue {
  clue: string;
  signal: string;
  meaning: string;
  eliminates: string;
}

export interface StorySegment {
  text: string;
  matchedClue?: string;
}

export interface ProblemBreakdown {
  goal: string;
  bruteForceTrap: string;
  keyInsight: string;
  complexityWhy: string;
}

export interface ParsedTwist {
  condition: string;
  newAnswer: string;
  whyItChanges: string;
}

interface ClueRule {
  test: (clueLower: string) => boolean;
  signal: string;
  meaning: (scenario: ScenarioItem) => string;
  eliminates: string;
}

const CLUE_RULES: ClueRule[] = [
  {
    test: (c) => c.includes("at most k") || c.includes("k stops") || c.includes("k steps") || c.includes("k edges"),
    signal: "Hop-Bounded State",
    meaning: () =>
      "Limits how many edges or steps you may take. A greedy shortest-path algorithm (like standard Dijkstra) can pick a cheap 5-hop path and block a slightly costlier 2-hop path that actually fits within K.",
    eliminates: "Plain Dijkstra without hop/round tracking",
  },
  {
    test: (c) => c.includes("cheapest") || c.includes("minimum cost") || c.includes("lowest cost") || c.includes("weighted"),
    signal: "Weighted Edge Optimization",
    meaning: () =>
      "Each edge or step carries a different cost/weight, so counting hops with plain BFS is no longer enough—you need edge relaxation or a priority-ordered search.",
    eliminates: "Unweighted BFS (assumes every step costs 1)",
  },
  {
    test: (c) => c.includes("negative"),
    signal: "Negative Weights Present",
    meaning: () =>
      "Negative edges break Dijkstra's greedy guarantee that once a node is popped, its distance is final. You must allow repeated relaxation or detect negative cycles.",
    eliminates: "Dijkstra's Algorithm",
  },
  {
    test: (c) => c.includes("all pairs") || c.includes("every pair"),
    signal: "All-Pairs Shortest Paths",
    meaning: () =>
      "Asks for shortest distances between every pair of vertices, pointing to a 2D DP transition over intermediate nodes (Floyd-Warshall) or running single-source from each vertex.",
    eliminates: "Single-run BFS/Dijkstra without outer loop",
  },
  {
    test: (c) => c.includes("shortest") || c.includes("minimum steps") || c.includes("minimum moves") || c.includes("fewest"),
    signal: "Shortest / Minimum-Step Path",
    meaning: (s) =>
      s.technique.toLowerCase().includes("bfs")
        ? "Every move has equal cost (1 step), so exploring level-by-level with BFS guarantees the very first time you reach the target is the shortest path."
        : "Signals a shortest-path formulation where we track the best known cost/distance to each state and avoid revisiting worse states.",
    eliminates: "Plain DFS (can wander down long paths first)",
  },
  {
    test: (c) => c.includes("prerequisite") || c.includes("dependency") || c.includes("dependencies") || c.includes("order") && c.includes("task"),
    signal: "Directed Acyclic Ordering",
    meaning: () =>
      "Items have 'A must come before B' constraints. Modeling them as directed edges turns the problem into Topological Sort (Kahn's in-degree queue or DFS post-order) and cycle detection.",
    eliminates: "Undirected Union-Find or plain sorting",
  },
  {
    test: (c) => c.includes("cycle"),
    signal: "Cycle / Loop Detection",
    meaning: () =>
      "Signals either checking for a back-edge/visited-state conflict in a graph/linked list, or verifying that dependencies have no circular deadlock.",
    eliminates: "Naive traversal without visited/recursion-stack states",
  },
  {
    test: (c) => c.includes("connect all") || c.includes("minimum spanning") || c.includes("all points") || c.includes("network"),
    signal: "Minimum Spanning Tree / Connectivity",
    meaning: () =>
      "You need every node connected with minimum total edge weight (not just one shortest path between two points). Kruskal (sort edges + Union-Find) or Prim builds the optimal tree.",
    eliminates: "Single-source Dijkstra (optimizes root-to-node, not total wire)",
  },
  {
    test: (c) => c.includes("connected") || c.includes("component") || c.includes("island") || c.includes("friend") || c.includes("merge") && c.includes("group"),
    signal: "Connected Components / Grouping",
    meaning: () =>
      "Asks how many separate clusters exist or whether two items belong to the same group. Flood-fill (DFS/BFS) or Disjoint Set Union (Union-Find) tracks membership cleanly.",
    eliminates: "Repeated N² pairwise reachability checks",
  },
  {
    test: (c) => c.includes("contiguous") || c.includes("subarray") || c.includes("substring"),
    signal: "Contiguous Window / Prefix",
    meaning: (s) => {
      const t = s.technique.toLowerCase();
      if (t.includes("sliding")) {
        return "Items must stay adjacent (no skipping), so you can expand the right edge and shrink the left edge in one pass without restarting from scratch.";
      }
      if (t.includes("prefix")) {
        return "Contiguous range sums equal difference of two prefix sums (pref[r] - pref[l-1]), turning range queries or target-sum counts into O(1) hash lookups.";
      }
      return "Contiguous constraint keeps elements adjacent, enabling a linear scan (Sliding Window, Kadane, or Prefix Sum) instead of checking all O(N²) pairs.";
    },
    eliminates: "Checking all O(N²) start-end pairs with nested loops",
  },
  {
    test: (c) => c.includes("pair") || c.includes("triplet") || c.includes("two sum") || c.includes("target sum"),
    signal: "Complement Lookup / Two Pointers",
    meaning: () =>
      "Instead of testing every pair with nested loops, either store seen values in a Hash Map to check 'target - x' in O(1), or sort and walk two pointers inward.",
    eliminates: "Brute-force O(N²) or O(N³) nested loops",
  },
  {
    test: (c) => c.includes("sorted") || c.includes("monotonic") || c.includes("rotated"),
    signal: "Order / Monotonicity Property",
    meaning: () =>
      "Sorted or monotonic structure lets you discard half the search space every step (Binary Search in O(log N)) or walk pointers inward without backtracking.",
    eliminates: "O(N) linear scan",
  },
  {
    test: (c) => c.includes("minimise the maximum") || c.includes("minimize the maximum") || c.includes("maximise the minimum") || c.includes("maximize the minimum") || c.includes("capacity"),
    signal: "Binary Search on the Answer",
    meaning: () =>
      "When feasibility is monotonic ('if capacity X works, any larger capacity also works'), you can binary-search the answer range and test each candidate greedily in O(N).",
    eliminates: "Trying every possible answer value one by one",
  },
  {
    test: (c) => c.includes("kth") || c.includes("top k") || c.includes("median") || c.includes("stream"),
    signal: "Partial Order / Heap Selection",
    meaning: () =>
      "You only care about the top/bottom K items or running middle, not full sorting. A size-K Heap (or Quickselect) avoids paying full O(N log N) work on irrelevant elements.",
    eliminates: "Re-sorting the entire array on every update",
  },
  {
    test: (c) => c.includes("interval") || c.includes("meeting") || c.includes("overlap") || c.includes("schedule"),
    signal: "Interval Sweep / Greedy End-Time",
    meaning: () =>
      "Sorting intervals by start time (to merge overlaps) or end time (to pack maximum non-overlapping tasks) turns 2D interval comparisons into one clean linear sweep.",
    eliminates: "Comparing every interval against every other interval",
  },
  {
    test: (c) => c.includes("ways") || c.includes("count") && (c.includes("sub") || c.includes("path") || c.includes("change")),
    signal: "Counting Overlapping Subproblems",
    meaning: () =>
      "Counting all valid combinations/paths without listing them means subproblems repeat—Dynamic Programming accumulates counts instead of re-exploring identical states.",
    eliminates: "Exponential backtracking that recounts identical states",
  },
  {
    test: (c) => c.includes("subsequence") || c.includes("knapsack") || c.includes("partition") || c.includes("edit") || c.includes("coin"),
    signal: "Optimal Substructure (DP)",
    meaning: () =>
      "Greedy choices can trap you in a local optimum (e.g., picking a big coin first fails on [1, 3, 4] for target 6). DP evaluates choices cleanly by caching smaller subproblem answers.",
    eliminates: "Greedy shortcut (fails when choices interact)",
  },
  {
    test: (c) => c.includes("all ") || c.includes("generate") || c.includes("permutation") || c.includes("combination") || c.includes("board") || c.includes("sudoku") || c.includes("queen"),
    signal: "Exhaustive Search with Pruning",
    meaning: () =>
      "The problem explicitly asks to build/list every valid configuration or solve constraint puzzles. Backtracking explores choices recursively and prunes invalid branches immediately.",
    eliminates: "Single-pass greedy or DP (which only finds one optimum/count)",
  },
  {
    test: (c) => c.includes("next greater") || c.includes("next smaller") || c.includes("parenthes") || c.includes("bracket") || c.includes("histogram") || c.includes("nested"),
    signal: "LIFO / Monotonic Stack",
    meaning: () =>
      "Most recently opened or unresolved elements must be matched/resolved first. A stack (or monotonic stack) gives O(1) amortized resolution per element.",
    eliminates: "O(N²) scanning left/right for each element",
  },
  {
    test: (c) => c.includes("prefix") || c.includes("autocomplete") || c.includes("dictionary") || c.includes("word"),
    signal: "Prefix Tree / Character Indexing",
    meaning: () =>
      "Shared word prefixes let a Trie branch character-by-character in O(word length), avoiding scanning every word in the dictionary on each query.",
    eliminates: "Scanning all dictionary words per prefix query",
  },
  {
    test: (c) => c.includes("pattern") || c.includes("match") && c.includes("string"),
    signal: "Linear String Matching",
    meaning: () =>
      "When a mismatch occurs, KMP / Rabin-Karp reuses already-matched prefix knowledge (LPS table or rolling hash) so the text pointer never moves backward.",
    eliminates: "O(N * M) naive character-by-character restart",
  },
  {
    test: (c) => c.includes("duplicate") || c.includes("frequency") || c.includes("anagram") || c.includes("unique") || c.includes("distinct"),
    signal: "O(1) Membership / Frequency Counting",
    meaning: () =>
      "Tracking counts or seen keys in a Hash Map / Set collapses repeated membership checks from O(N) scans down to O(1) average time.",
    eliminates: "Nested duplicate-checking loops or unnecessary sorting",
  },
  {
    test: (c) => c.includes("tree") || c.includes("bst") || c.includes("ancestor") || c.includes("height") || c.includes("depth") || c.includes("level"),
    signal: "Hierarchical Tree Recursion / Level Order",
    meaning: () =>
      "Trees have no cycles and split cleanly into left/right subtrees—use DFS recursion when combining subtree results, or BFS queue when processing level by level.",
    eliminates: "General graph cycle-overhead or ad-hoc parent arrays",
  },
];

export function decodeScenarioClues(scenario: ScenarioItem): DecodedClue[] {
  const groupMeta = SCENARIO_GROUP_MAP[scenario.group];
  return scenario.clues.map((rawClue) => {
    const c = rawClue.toLowerCase().trim();
    const matched = CLUE_RULES.find((rule) => rule.test(c));
    if (matched) {
      return {
        clue: rawClue,
        signal: matched.signal,
        meaning: matched.meaning(scenario),
        eliminates: matched.eliminates,
      };
    }
    return {
      clue: rawClue,
      signal: `${groupMeta.name} Pattern Signal`,
      meaning: `In "${scenario.title}", the phrase "${rawClue}" is a key constraint that points directly toward ${scenario.technique} (${scenario.cost}).`,
      eliminates: "Slow brute-force enumeration of all possibilities",
    };
  });
}

export function highlightStoryClues(
  story: string,
  clues: string[]
): StorySegment[] {
  const validClues = clues
    .map((c) => c.trim())
    .filter((c) => c.length >= 3);
  if (validClues.length === 0) return [{ text: story }];

  const escaped = validClues
    .sort((a, b) => b.length - a.length)
    .map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = story.split(regex);

  return parts
    .filter((part) => part.length > 0)
    .map((part) => {
      const matched = validClues.find(
        (c) => c.toLowerCase() === part.toLowerCase()
      );
      return matched ? { text: part, matchedClue: matched } : { text: part };
    });
}

export function buildProblemBreakdown(scenario: ScenarioItem): ProblemBreakdown {
  const t = scenario.technique.toLowerCase();
  const groupMeta = SCENARIO_GROUP_MAP[scenario.group];

  let bruteForceTrap =
    "Trying every possible combination or path with nested loops or unpruned recursion explodes as input size grows and hits Time Limit Exceeded.";
  if (t.includes("binary search")) {
    bruteForceTrap =
      "Scanning every element or candidate answer one by one takes O(N) per query instead of halving the search space each step.";
  } else if (t.includes("sliding") || t.includes("two pointer") || t.includes("prefix")) {
    bruteForceTrap =
      "Testing every (start, end) subarray pair with nested loops takes O(N²), repeating work across overlapping elements.";
  } else if (t.includes("bellman") || t.includes("dijkstra") || t.includes("bfs") || t.includes("dfs")) {
    bruteForceTrap =
      "Exploring every possible path from source to destination grows exponentially in dense graphs and revisits the same nodes with worse costs.";
  } else if (t.includes("dp") || t.includes("knapsack") || t.includes("kadane")) {
    bruteForceTrap =
      "Plain recursion recomputes identical smaller subproblems millions of times (exponential O(2^N)), whereas caching/tabulation computes each state once.";
  } else if (t.includes("heap") || t.includes("priority")) {
    bruteForceTrap =
      "Re-sorting the entire collection after each step or insertion costs O(N log N) repeatedly instead of O(log N) / O(log K) heap updates.";
  }

  return {
    goal: scenario.story,
    bruteForceTrap,
    keyInsight: `${scenario.teach.analogy} Combining this insight with ${scenario.technique} resolves the bottleneck.`,
    complexityWhy: `Achieves ${scenario.cost} under the ${groupMeta.name} pattern by avoiding redundant work flagged by: ${scenario.clues.join(", ")}.`,
  };
}

export function parseTwist(twist: string, technique: string): ParsedTwist {
  const colonIdx = twist.indexOf(":");
  if (colonIdx !== -1) {
    const condition = twist.slice(0, colonIdx).trim();
    const newAnswer = twist.slice(colonIdx + 1).trim();
    return {
      condition,
      newAnswer,
      whyItChanges: `Changing the constraint to "${condition}" alters the bottleneck that originally required ${technique}, making ${newAnswer.replace(/\.$/, "")} the cleaner and faster fit.`,
    };
  }
  return {
    condition: "What if the core constraint changes as follows?",
    newAnswer: twist,
    whyItChanges: `In interviews, changing one constraint—such as edge weights, ordering, or memory limits—often flips the optimal algorithm away from ${technique}.`,
  };
}
