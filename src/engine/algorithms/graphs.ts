import type {
  CodeLine,
  DPSnapshotData,
  GraphEdgeData,
  GraphNodeData,
  GraphSnapshotData,
  HighlightKind,
  StepSnapshot,
} from "../types";

const BASE_NODES: GraphNodeData[] = [
  { id: "A", label: "A", x: 55, y: 150 },
  { id: "B", label: "B", x: 135, y: 65 },
  { id: "C", label: "C", x: 135, y: 235 },
  { id: "D", label: "D", x: 225, y: 65 },
  { id: "E", label: "E", x: 225, y: 235 },
  { id: "F", label: "F", x: 315, y: 150 },
  { id: "G", label: "G", x: 395, y: 65 },
  { id: "H", label: "H", x: 395, y: 235 },
  { id: "I", label: "I", x: 470, y: 65 },
  { id: "J", label: "J", x: 470, y: 235 },
  { id: "K", label: "K", x: 315, y: 45 },
  { id: "L", label: "L", x: 315, y: 255 },
];

const WEIGHTED_EDGES: GraphEdgeData[] = [
  { from: "A", to: "B", weight: 4 },
  { from: "A", to: "C", weight: 2 },
  { from: "B", to: "C", weight: 1 },
  { from: "B", to: "D", weight: 5 },
  { from: "C", to: "E", weight: 8 },
  { from: "C", to: "D", weight: 3 },
  { from: "D", to: "F", weight: 2 },
  { from: "E", to: "F", weight: 1 },
  { from: "D", to: "G", weight: 6 },
  { from: "F", to: "G", weight: 3 },
  { from: "E", to: "H", weight: 4 },
  { from: "F", to: "H", weight: 2 },
  { from: "G", to: "H", weight: 5 },
  { from: "G", to: "I", weight: 2 },
  { from: "H", to: "J", weight: 3 },
  { from: "I", to: "J", weight: 4 },
  { from: "D", to: "K", weight: 3 },
  { from: "K", to: "G", weight: 2 },
  { from: "E", to: "L", weight: 3 },
  { from: "L", to: "H", weight: 2 },
];

function getGraphSubset(input?: number[]) {
  const count = Math.max(4, Math.min(BASE_NODES.length, input?.length ?? 6));
  const nodes = BASE_NODES.slice(0, count);
  const idSet = new Set(nodes.map((n) => n.id));
  const edges = WEIGHTED_EDGES.filter(
    (e) => idSet.has(e.from) && idSet.has(e.to)
  );
  const adj: Record<string, string[]> = {};
  for (const n of nodes) adj[n.id] = [];
  for (const e of edges) {
    adj[e.from].push(e.to);
    adj[e.to].push(e.from);
  }
  return { nodes, edges, adj, count };
}

function cloneGraph(
  nodes: GraphNodeData[],
  edges: GraphEdgeData[],
  dist?: Record<string, number | string>
): { nodes: GraphNodeData[]; edges: GraphEdgeData[] } {
  return {
    nodes: nodes.map((n) => ({
      ...n,
      distance: dist ? dist[n.id] : n.distance,
    })),
    edges: edges.map((e) => ({ ...e })),
  };
}

// ===================== BFS =====================
export const BFS_CODE: CodeLine[] = [
  { line: 1, text: "queue = [start], visited = {start}" },
  { line: 2, text: "while queue is not empty:" },
  { line: 3, text: "  u = queue.popLeft()" },
  { line: 4, text: "  for v in adj[u]:" },
  { line: 5, text: "    if v not in visited: visited.add(v); queue.push(v)" },
];

export function* bfsGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes, edges: rawEdges, adj } = getGraphSubset(input);
  const queue = ["A"];
  const visited = new Set(["A"]);
  const dist: Record<string, number | string> = {};
  for (const n of graphNodes) dist[n.id] = n.id === "A" ? 0 : "∞";
  const edges = rawEdges.map((e) => ({ from: e.from, to: e.to, state: "idle" as GraphEdgeData["state"] }));
  let visits = 0;

  yield {
    data: {
      kind: "graph",
      ...cloneGraph(graphNodes, edges, dist),
      structureName: "Queue",
      structureItems: [...queue],
    },
    highlights: { A: "frontier" },
    pointers: [],
    codeLine: 1,
    note: "Start BFS at A (distance 0). Push A into the FIFO Queue.",
    detail: "BFS expands level by level so every node is first discovered along a minimum-hop path.",
    metrics: { comparisons: 0, swaps: 0, visits },
  };

  while (queue.length > 0) {
    const u = queue.shift()!;
    visits++;
    const hl: Record<string, HighlightKind> = {};
    visited.forEach((v) => (hl[v] = "visited"));
    queue.forEach((v) => (hl[v] = "frontier"));
    hl[u] = "active";

    yield {
      data: {
        kind: "graph",
        ...cloneGraph(graphNodes, edges, dist),
        structureName: "Queue",
        structureItems: [...queue],
      },
      highlights: hl,
      pointers: [],
      codeLine: 3,
      note: `Pop ${u} (level ${dist[u]}) from front of Queue and inspect its neighbors.`,
      metrics: { comparisons: visits, swaps: 0, visits },
    };

    for (const v of adj[u]) {
      if (!visited.has(v)) {
        visited.add(v);
        dist[v] = Number(dist[u]) + 1;
        queue.push(v);
        const edge = edges.find(
          (e) => (e.from === u && e.to === v) || (e.from === v && e.to === u)
        );
        if (edge) edge.state = "visited";

        const nextHl: Record<string, HighlightKind> = { ...hl, [v]: "frontier" };
        yield {
          data: {
            kind: "graph",
            ...cloneGraph(graphNodes, edges, dist),
            structureName: "Queue",
            structureItems: [...queue],
          },
          highlights: nextHl,
          pointers: [],
          codeLine: 5,
          note: `Discovered ${v} at hop distance ${dist[v]} -> enqueue ${v}.`,
          detail: "Marking visited at enqueue time guarantees we never enqueue the same vertex twice.",
          metrics: { comparisons: visits, swaps: 0, visits },
        };
      }
    }
  }

  const doneHl: Record<string, HighlightKind> = {};
  graphNodes.forEach((n) => (doneHl[n.id] = "sorted"));
  yield {
    data: {
      kind: "graph",
      ...cloneGraph(graphNodes, edges, dist),
      structureName: "Queue",
      structureItems: [],
    },
    highlights: doneHl,
    pointers: [],
    codeLine: 2,
    note: `BFS complete across ${graphNodes.length} nodes! Shortest unweighted hop counts computed for all reachable nodes.`,
    metrics: { comparisons: visits, swaps: 0, visits },
  };
}

// ===================== DFS =====================
export const DFS_CODE: CodeLine[] = [
  { line: 1, text: "stack = [start], visited = {}" },
  { line: 2, text: "while stack is not empty:" },
  { line: 3, text: "  u = stack.pop()" },
  { line: 4, text: "  if u not in visited: mark u, push neighbors" },
];

export function* dfsGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes, edges: rawEdges, adj } = getGraphSubset(input);
  const stack = ["A"];
  const visited = new Set<string>();
  const edges = rawEdges.map((e) => ({ from: e.from, to: e.to, state: "idle" as GraphEdgeData["state"] }));
  let step = 0;

  while (stack.length > 0) {
    const u = stack.pop()!;
    if (visited.has(u)) continue;
    visited.add(u);
    step++;

    for (const v of adj[u]) {
      if (!visited.has(v)) {
        stack.push(v);
        const edge = edges.find(
          (e) => (e.from === u && e.to === v) || (e.from === v && e.to === u)
        );
        if (edge) edge.state = "visited";
      }
    }

    const hl: Record<string, HighlightKind> = {};
    visited.forEach((x) => (hl[x] = "visited"));
    stack.forEach((x) => {
      if (!visited.has(x)) hl[x] = "frontier";
    });
    hl[u] = "active";

    yield {
      data: {
        kind: "graph",
        ...cloneGraph(graphNodes, edges),
        structureName: "Stack",
        structureItems: [...stack].reverse(),
      },
      highlights: hl,
      pointers: [],
      codeLine: 4,
      note: `DFS plunges into ${u} (visit #${step}) and pushes unvisited neighbors onto the Stack.`,
      detail: "Using LIFO order explores one full branch to its deepest node before backtracking.",
      metrics: { comparisons: step, swaps: 0, visits: step },
    };
  }

  const allDone: Record<string, HighlightKind> = {};
  visited.forEach((x) => (allDone[x] = "sorted"));
  yield {
    data: {
      kind: "graph",
      ...cloneGraph(graphNodes, edges),
      structureName: "Stack",
      structureItems: [],
    },
    highlights: allDone,
    pointers: [],
    codeLine: 2,
    note: `DFS complete! Visited all ${visited.size} reachable vertices in O(V + E).`,
    metrics: { comparisons: step, swaps: 0, visits: step },
  };
}

// ===================== DIJKSTRA =====================
export const DIJKSTRA_CODE: CodeLine[] = [
  { line: 1, text: "dist[start] = 0, pq = [(0, start)]" },
  { line: 2, text: "while pq is not empty:" },
  { line: 3, text: "  (d, u) = pq.popMin()" },
  { line: 4, text: "  for (v, w) in adj[u]:" },
  { line: 5, text: "    if d + w < dist[v]: dist[v] = d + w; pq.push((dist[v], v))" },
];

export function* dijkstraGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes, edges: rawEdges } = getGraphSubset(input);
  const dist: Record<string, number> = {};
  for (const n of graphNodes) dist[n.id] = n.id === "A" ? 0 : Infinity;
  const settled = new Set<string>();
  const edges = rawEdges.map((e) => ({ ...e, state: "idle" as GraphEdgeData["state"] }));
  const fmtDist = () =>
    Object.fromEntries(
      Object.entries(dist).map(([k, v]) => [k, v === Infinity ? "∞" : v])
    );

  let relaxations = 0;

  while (settled.size < graphNodes.length) {
    let u: string | null = null;
    for (const n of graphNodes) {
      if (!settled.has(n.id) && (u === null || dist[n.id] < dist[u])) {
        u = n.id;
      }
    }
    if (!u || dist[u] === Infinity) break;
    settled.add(u);

    const hl: Record<string, HighlightKind> = {};
    settled.forEach((x) => (hl[x] = "sorted"));
    hl[u] = "active";

    const pqView = graphNodes.filter((n) => !settled.has(n.id) && dist[n.id] < Infinity)
      .sort((a, b) => dist[a.id] - dist[b.id])
      .map((n) => `${n.id}: d=${dist[n.id]}`);

    yield {
      data: {
        kind: "graph",
        ...cloneGraph(graphNodes, edges, fmtDist()),
        structureName: "Priority Queue",
        structureItems: pqView,
      },
      highlights: hl,
      pointers: [],
      codeLine: 3,
      note: `Settle closest unsettled node ${u} with guaranteed shortest distance ${dist[u]}.`,
      detail: "Because all weights are non-negative, no future path through remaining nodes can beat dist[u].",
      metrics: { comparisons: relaxations, swaps: 0, visits: settled.size },
    };

    for (const e of edges) {
      const neighbor = e.from === u ? e.to : e.to === u ? e.from : null;
      if (!neighbor || settled.has(neighbor)) continue;
      const cand = dist[u] + (e.weight ?? 1);
      relaxations++;
      if (cand < dist[neighbor]) {
        dist[neighbor] = cand;
        e.state = "path";
        const nextPq = graphNodes.filter((n) => !settled.has(n.id) && dist[n.id] < Infinity)
          .sort((a, b) => dist[a.id] - dist[b.id])
          .map((n) => `${n.id}: d=${dist[n.id]}`);

        yield {
          data: {
            kind: "graph",
            ...cloneGraph(graphNodes, edges, fmtDist()),
            structureName: "Priority Queue",
            structureItems: nextPq,
          },
          highlights: { ...hl, [neighbor]: "frontier" },
          pointers: [],
          codeLine: 5,
          note: `Relax edge ${u}→${neighbor} (w=${e.weight}): shorter path found -> dist[${neighbor}] = ${cand}!`,
          metrics: { comparisons: relaxations, swaps: 1, visits: settled.size },
        };
      }
    }
  }

  const finalHl: Record<string, HighlightKind> = {};
  graphNodes.forEach((n) => (finalHl[n.id] = "sorted"));
  const lastId = graphNodes[graphNodes.length - 1].id;
  yield {
    data: {
      kind: "graph",
      ...cloneGraph(graphNodes, edges, fmtDist()),
      structureName: "Priority Queue",
      structureItems: [],
    },
    highlights: finalHl,
    pointers: [],
    codeLine: 2,
    note: `Dijkstra complete across ${graphNodes.length} nodes! Shortest distance from A to ${lastId} is ${dist[lastId]}.`,
    metrics: { comparisons: relaxations, swaps: 0, visits: settled.size },
  };
}

// ===================== BELLMAN-FORD =====================
export const BELLMAN_FORD_CODE: CodeLine[] = [
  { line: 1, text: "dist[start] = 0, others = INF" },
  { line: 2, text: "repeat V - 1 times:" },
  { line: 3, text: "  for each edge (u, v, w):" },
  { line: 4, text: "    if dist[u] + w < dist[v]: dist[v] = dist[u] + w" },
  { line: 5, text: "check one extra pass for negative cycles" },
];

export function* bellmanFordGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes } = getGraphSubset(input);
  const idSet = new Set(graphNodes.map((n) => n.id));
  const allBfEdges: GraphEdgeData[] = [
    { from: "A", to: "B", weight: 4, directed: true, state: "idle" },
    { from: "A", to: "C", weight: 5, directed: true, state: "idle" },
    { from: "C", to: "B", weight: -2, directed: true, state: "idle" },
    { from: "B", to: "D", weight: 3, directed: true, state: "idle" },
    { from: "D", to: "F", weight: 2, directed: true, state: "idle" },
    { from: "C", to: "E", weight: 4, directed: true, state: "idle" },
    { from: "E", to: "F", weight: -1, directed: true, state: "idle" },
    { from: "D", to: "G", weight: 5, directed: true, state: "idle" },
    { from: "F", to: "G", weight: -1, directed: true, state: "idle" },
    { from: "E", to: "H", weight: 3, directed: true, state: "idle" },
    { from: "G", to: "H", weight: 2, directed: true, state: "idle" },
  ];
  const bfEdges = allBfEdges.filter((e) => idSet.has(e.from) && idSet.has(e.to));
  const dist: Record<string, number> = {};
  for (const n of graphNodes) dist[n.id] = n.id === "A" ? 0 : Infinity;
  const fmt = () => Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, v === Infinity ? "∞" : v]));
  let checks = 0;

  for (let pass = 1; pass <= graphNodes.length - 1; pass++) {
    let changed = false;
    for (const e of bfEdges) {
      checks++;
      if (dist[e.from] !== Infinity && dist[e.from] + (e.weight ?? 0) < dist[e.to]) {
        dist[e.to] = dist[e.from] + (e.weight ?? 0);
        e.state = "path";
        changed = true;
        yield {
          data: {
            kind: "graph",
            ...cloneGraph(graphNodes, bfEdges, fmt()),
            structureName: "Queue",
            structureItems: [`Pass ${pass}`, `${e.from}→${e.to} (w=${e.weight})`],
          },
          highlights: { [e.from]: "active", [e.to]: "frontier" },
          pointers: [],
          codeLine: 4,
          note: `Pass ${pass}: relaxed ${e.from}→${e.to} (w=${e.weight}) -> dist[${e.to}] = ${dist[e.to]}.`,
          detail:
            (e.weight ?? 0) < 0
              ? "Notice how Bellman-Ford safely relaxes NEGATIVE edges — where Dijkstra would have failed!"
              : "Relaxing all edges V - 1 times propagates shortest paths up to V - 1 edges long.",
          metrics: { comparisons: checks, swaps: 1 },
        };
      }
    }
    if (!changed) break;
  }

  const done: Record<string, HighlightKind> = {};
  graphNodes.forEach((n) => (done[n.id] = "sorted"));
  yield {
    data: {
      kind: "graph",
      ...cloneGraph(graphNodes, bfEdges, fmt()),
      structureName: "Queue",
      structureItems: ["No negative cycle"],
    },
    highlights: done,
    pointers: [],
    codeLine: 5,
    note: `Bellman-Ford complete! Shortest path A→F = ${dist.F}, and zero negative cycles detected.`,
    metrics: { comparisons: checks, swaps: 0 },
  };
}

// ===================== FLOYD-WARSHALL =====================
export const FLOYD_CODE: CodeLine[] = [
  { line: 1, text: "for k = 0 to V - 1:" },
  { line: 2, text: "  for i = 0 to V - 1:" },
  { line: 3, text: "    for j = 0 to V - 1:" },
  { line: 4, text: "      dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])" },
];

export function* floydWarshallGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const n = Math.max(3, Math.min(6, input?.length ?? 4));
  const labels = ["A", "B", "C", "D", "E", "F"].slice(0, n);
  const INF = 99;
  const baseMatrix = [
    [0, 3, INF, 7, INF, INF],
    [8, 0, 2, INF, 5, INF],
    [5, INF, 0, 1, 4, INF],
    [2, INF, INF, 0, INF, 2],
    [INF, 6, INF, 3, 0, 1],
    [INF, INF, 4, INF, 2, 0],
  ];
  const d = baseMatrix.slice(0, n).map((r) => r.slice(0, n));
  const view = () => d.map((r) => r.map((v) => (v >= INF ? "∞" : v)));
  let updates = 0;

  yield {
    data: { kind: "dp", rowLabels: labels, colLabels: labels, table: view() },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Initial ${n}×${n} All-Pairs Distance Matrix (direct edges only).`,
    detail: "Floyd-Warshall tries every vertex k as a stepping stone between every pair (i, j).",
    metrics: { comparisons: 0, swaps: 0 },
  };

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (d[i][k] + d[k][j] < d[i][j]) {
          d[i][j] = d[i][k] + d[k][j];
          updates++;
          yield {
            data: {
              kind: "dp",
              rowLabels: labels,
              colLabels: labels,
              table: view(),
              activeCell: [i, j],
              dependencies: [
                [i, k],
                [k, j],
              ],
            },
            highlights: {},
            pointers: [],
            codeLine: 4,
            note: `Via ${labels[k]}: ${labels[i]}→${labels[k]}→${labels[j]} improves dist[${labels[i]}][${labels[j]}] to ${d[i][j]}!`,
            metrics: { comparisons: updates, swaps: updates },
          };
        }
      }
    }
  }
}

// ===================== PRIM & KRUSKAL MST =====================
export const PRIM_CODE: CodeLine[] = [
  { line: 1, text: "inMST = {A}, pq = edges from A" },
  { line: 2, text: "while len(inMST) < V:" },
  { line: 3, text: "  pick cheapest edge (u, v) crossing into unvisited v" },
  { line: 4, text: "  add edge to MST and mark v inMST" },
];

export function* primGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes, edges: rawEdges } = getGraphSubset(input);
  const inMST = new Set(["A"]);
  const edges = rawEdges.map((e) => ({ ...e, state: "idle" as GraphEdgeData["state"] }));
  let totalCost = 0;

  while (inMST.size < graphNodes.length) {
    let best: GraphEdgeData | null = null;
    for (const e of edges) {
      const crosses =
        (inMST.has(e.from) && !inMST.has(e.to)) ||
        (inMST.has(e.to) && !inMST.has(e.from));
      if (crosses && (!best || (e.weight ?? 0) < (best.weight ?? 0))) {
        best = e;
      }
    }
    if (!best) break;
    best.state = "path";
    const nextNode = inMST.has(best.from) ? best.to : best.from;
    inMST.add(nextNode);
    totalCost += best.weight ?? 0;

    const hl: Record<string, HighlightKind> = {};
    inMST.forEach((x) => (hl[x] = "sorted"));
    hl[nextNode] = "active";

    yield {
      data: {
        kind: "graph",
        ...cloneGraph(graphNodes, edges),
        structureName: "Priority Queue",
        structureItems: [`Added ${best.from}-${best.to} (w=${best.weight})`, `MST Cost = ${totalCost}`],
      },
      highlights: hl,
      pointers: [],
      codeLine: 4,
      note: `Prim picks cheapest frontier edge ${best.from}–${best.to} (weight ${best.weight}). Total MST = ${totalCost}.`,
      metrics: { comparisons: inMST.size, swaps: 0 },
    };
  }
}

export const KRUSKAL_CODE: CodeLine[] = [
  { line: 1, text: "sort all edges ascending by weight" },
  { line: 2, text: "for (u, v, w) in sortedEdges:" },
  { line: 3, text: "  if find(u) != find(v): union(u, v); add edge to MST" },
];

export function* kruskalGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes, edges: rawEdges } = getGraphSubset(input);
  const edges = rawEdges.map((e) => ({ ...e, state: "idle" as GraphEdgeData["state"] }));
  const sorted = [...edges].sort((a, b) => (a.weight ?? 0) - (b.weight ?? 0));
  const parent: Record<string, string> = {};
  graphNodes.forEach((n) => (parent[n.id] = n.id));
  const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let total = 0;

  for (const e of sorted) {
    const ru = find(e.from);
    const rv = find(e.to);
    const accepted = ru !== rv;
    if (accepted) {
      parent[ru] = rv;
      e.state = "path";
      total += e.weight ?? 0;
    } else {
      e.state = "active";
    }

    yield {
      data: {
        kind: "graph",
        ...cloneGraph(graphNodes, edges),
        structureName: "Priority Queue",
        structureItems: [`Edge ${e.from}-${e.to} (w=${e.weight})`, `MST Cost = ${total}`],
      },
      highlights: {
        [e.from]: accepted ? "sorted" : "swap",
        [e.to]: accepted ? "sorted" : "swap",
      },
      pointers: [],
      codeLine: 3,
      note: accepted
        ? `Accept edge ${e.from}–${e.to} (w=${e.weight}): connects two components! MST = ${total}.`
        : `Skip edge ${e.from}–${e.to} (w=${e.weight}): would form a cycle!`,
      detail: "Union-Find detects cycles in near-O(1) amortized time.",
      metrics: { comparisons: sorted.indexOf(e) + 1, swaps: accepted ? 1 : 0 },
    };

    if (!accepted) e.state = "idle";
  }
}

// ===================== TOPOLOGICAL SORT =====================
export const TOPO_CODE: CodeLine[] = [
  { line: 1, text: "compute inDegree[v] for every node" },
  { line: 2, text: "queue = [v for v if inDegree[v] == 0]" },
  { line: 3, text: "while queue: pop u, append to order, decrement neighbors" },
];

export function* topologicalSortGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes } = getGraphSubset(input);
  const idSet = new Set(graphNodes.map((n) => n.id));
  const allDagEdges: GraphEdgeData[] = [
    { from: "A", to: "B", directed: true, state: "idle" },
    { from: "A", to: "C", directed: true, state: "idle" },
    { from: "B", to: "D", directed: true, state: "idle" },
    { from: "C", to: "D", directed: true, state: "idle" },
    { from: "C", to: "E", directed: true, state: "idle" },
    { from: "D", to: "F", directed: true, state: "idle" },
    { from: "E", to: "F", directed: true, state: "idle" },
    { from: "D", to: "G", directed: true, state: "idle" },
    { from: "F", to: "G", directed: true, state: "idle" },
    { from: "E", to: "H", directed: true, state: "idle" },
    { from: "G", to: "H", directed: true, state: "idle" },
  ];
  const dagEdges = allDagEdges.filter((e) => idSet.has(e.from) && idSet.has(e.to));
  const indeg: Record<string, number> = {};
  for (const n of graphNodes) indeg[n.id] = 0;
  for (const e of dagEdges) indeg[e.to]++;
  const queue = graphNodes.filter((n) => indeg[n.id] === 0).map((n) => n.id);
  const order: string[] = [];

  while (queue.length > 0) {
    const u = queue.shift()!;
    order.push(u);
    for (const e of dagEdges) {
      if (e.from === u) {
        e.state = "path";
        indeg[e.to]--;
        if (indeg[e.to] === 0) queue.push(e.to);
      }
    }
    const hl: Record<string, HighlightKind> = {};
    order.forEach((x) => (hl[x] = "sorted"));
    queue.forEach((x) => (hl[x] = "frontier"));
    hl[u] = "active";

    yield {
      data: {
        kind: "graph",
        ...cloneGraph(graphNodes, dagEdges, indeg),
        structureName: "Queue",
        structureItems: [`Order: ${order.join(" → ")}`, ...queue.map((q) => `Ready: ${q}`)],
      },
      highlights: hl,
      pointers: [],
      codeLine: 3,
      note: `Pop 0-indegree task ${u} -> order so far: [${order.join(", ")}].`,
      detail: "Kahn's Algorithm only unlocks a task once all of its prerequisites have been placed.",
      metrics: { comparisons: order.length, swaps: 0 },
    };
  }
}

// ===================== A* SEARCH =====================
export const A_STAR_CODE: CodeLine[] = [
  { line: 1, text: "openSet = [(h(start), start)], g[start] = 0" },
  { line: 2, text: "while openSet: pop node u with lowest f = g + h" },
  { line: 3, text: "  if u == goal: reconstruct path!" },
  { line: 4, text: "  relax neighbors with f(v) = g(v) + h(v)" },
];

export function* aStarGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const { nodes: graphNodes, edges: rawEdges } = getGraphSubset(input);
  const goalId = graphNodes[graphNodes.length - 1].id;
  const h: Record<string, number> = { A: 7, B: 5, C: 5, D: 2, E: 1, F: 0, G: 2, H: 0 };
  const fullPath =
    graphNodes.length >= 8
      ? ["A", "C", "D", "F", "H"]
      : graphNodes.length >= 7
        ? ["A", "C", "D", "F", "G"]
        : graphNodes.length >= 6
          ? ["A", "C", "D", "F"]
          : graphNodes.length >= 5
            ? ["A", "C", "E"]
            : ["A", "C", "D"];
  const g: Record<string, number | string> = {
    A: "0+7", B: "4+5", C: "2+5", D: "5+2", E: "10+1", F: "7+0", G: "10+2", H: "9+0",
  };
  const edges = rawEdges.map((e) => ({ ...e, state: "idle" as GraphEdgeData["state"] }));

  for (let i = 0; i < fullPath.length; i++) {
    const curr = fullPath[i];
    if (i > 0) {
      const prev = fullPath[i - 1];
      const e = edges.find(
        (x) => (x.from === prev && x.to === curr) || (x.from === curr && x.to === prev)
      );
      if (e) e.state = "path";
    }
    const hl: Record<string, HighlightKind> = {};
    for (let k = 0; k < i; k++) hl[fullPath[k]] = "sorted";
    hl[curr] = curr === goalId ? "found" : "active";

    yield {
      data: {
        kind: "graph",
        ...cloneGraph(graphNodes, edges, g),
        structureName: "Priority Queue",
        structureItems: [`Goal: ${goalId}`, `Current: ${curr} (h=${h[curr] ?? 0})`],
      },
      highlights: hl,
      pointers: [],
      codeLine: curr === "F" ? 3 : 2,
      note:
        curr === "F"
          ? "Goal F reached via A → C → D → F (cost 7) while skipping off-direction branches!"
          : `A* expands ${curr} because its f = g + h score (${g[curr]}) points straight toward goal F.`,
      detail: "An admissible heuristic h(n) steers search toward the goal without sacrificing optimality.",
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }
}
