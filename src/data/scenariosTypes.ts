import type { ScenarioGroupId } from "./scenarioGroups";

export type ScenarioLevel = "Easy" | "Medium" | "Hard";

export interface ScenarioItem {
  id: number;
  slug: string;
  title: string;
  group: ScenarioGroupId;
  technique: string;
  level: ScenarioLevel;
  cost: string;
  story: string;
  clues: string[];
  steps: string[];
  twist: string;
  teach: {
    analogy: string;
    checkpoint: string;
  };
  watchOut: string;
  seenIn: string[];
  relatedAlgorithms: string[];
}

export interface RawScenarioEntry {
  id: number;
  title: string;
  group: ScenarioGroupId;
  technique: string;
  level: ScenarioLevel;
  cost: string;
  story: string;
  cluesRaw: string;
  steps: string[];
  twist: string;
  teachRaw: string;
  watchOut: string;
  seenIn?: string[];
  relatedAlgorithms?: string[];
}

export function toKebabSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function splitTeach(raw: string): { analogy: string; checkpoint: string } {
  const idx = raw.indexOf("Ask:");
  if (idx === -1) {
    return { analogy: raw.trim(), checkpoint: "Explain the key idea in your own words." };
  }
  const analogy = raw.slice(0, idx).trim();
  const checkpoint = raw.slice(idx + 4).trim();
  return { analogy, checkpoint };
}

export function inferRelatedAlgorithms(
  technique: string,
  group: ScenarioGroupId,
  explicit?: string[]
): string[] {
  if (explicit && explicit.length > 0) return explicit;
  const t = technique.toLowerCase();
  const out = new Set<string>();

  if (t.includes("hash")) out.add("hash-tables");
  if (t.includes("binary search")) out.add("binary-search");
  if (t.includes("bfs")) out.add("bfs");
  if (t.includes("dfs")) out.add("dfs");
  if (t.includes("dijkstra")) out.add("dijkstra");
  if (t.includes("bellman-ford")) out.add("bellman-ford");
  if (t.includes("floyd") && group === "graphs") out.add("floyd-warshall");
  if (t.includes("topological")) out.add("topological-sort");
  if (t.includes("spanning tree") || t.includes("mst")) {
    out.add("kruskal");
    out.add("prim");
  }
  if (t.includes("heap")) out.add("binary-heap");
  if (t.includes("trie")) out.add("trie");
  if (t.includes("bst") || t.includes("inorder") || t.includes("preorder") || t.includes("postorder")) {
    out.add("bst-ops");
    out.add("tree-traversals");
  }
  if (t.includes("kmp")) out.add("kmp");
  if (t.includes("rabin-karp")) out.add("rabin-karp");
  if (t.includes("knapsack") || t.includes("subset-sum")) out.add("knapsack-01");
  if (t.includes("edit distance")) out.add("edit-distance");
  if (t.includes("fibonacci")) out.add("fibonacci-dp");
  if (t.includes("backtracking")) out.add("n-queens");
  if (t.includes("greedy")) out.add("activity-selection");
  if (t.includes("kadane")) out.add("kadanes-algorithm");
  if (t.includes("sliding window")) out.add("sliding-window");
  if (t.includes("two pointer")) out.add("two-pointers");
  if (t.includes("dutch") || t.includes("3-way") || t.includes("0, 1, 2")) out.add("dutch-national-flag");
  if (t.includes("union-find") || t.includes("dsu") || t.includes("disjoint")) out.add("union-find");
  if (t.includes("monotonic stack") || t.includes("next greater")) out.add("monotonic-stack");
  if (t.includes("xor") || t.includes("bit")) out.add("bit-manipulation");
  if (t.includes("quickselect")) out.add("quickselect");
  if (t.includes("sort")) out.add("merge-sort");

  if (out.size === 0) {
    if (group === "arrays-and-hashing" || group === "strings") out.add("hash-tables");
    else if (group === "trees") out.add("tree-traversals");
    else if (group === "graphs") out.add("bfs");
    else if (group === "dynamic-programming") out.add("knapsack-01");
    else if (group === "greedy-and-intervals") out.add("activity-selection");
    else if (group === "backtracking") out.add("subset-sum");
    else if (group === "searching-math-bits") out.add("binary-search");
    else if (group === "stack-queue-heap") out.add("binary-heap");
    else out.add("linear-search");
  }

  return Array.from(out);
}

export function hydrateScenario(raw: RawScenarioEntry): ScenarioItem {
  return {
    id: raw.id,
    slug: toKebabSlug(raw.title),
    title: raw.title,
    group: raw.group,
    technique: raw.technique,
    level: raw.level,
    cost: raw.cost,
    story: raw.story,
    clues: raw.cluesRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    steps: raw.steps,
    twist: raw.twist,
    teach: splitTeach(raw.teachRaw),
    watchOut: raw.watchOut,
    seenIn: raw.seenIn ?? [],
    relatedAlgorithms: inferRelatedAlgorithms(
      raw.technique,
      raw.group,
      raw.relatedAlgorithms
    ),
  };
}
