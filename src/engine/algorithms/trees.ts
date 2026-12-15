import type {
  CodeLine,
  GraphEdgeData,
  GraphNodeData,
  GraphSnapshotData,
  HighlightKind,
  StepSnapshot,
} from "../types";

const BST_NODES: GraphNodeData[] = [
  { id: "50", label: "50", x: 260, y: 40 },
  { id: "30", label: "30", x: 145, y: 105 },
  { id: "70", label: "70", x: 375, y: 105 },
  { id: "20", label: "20", x: 85, y: 175 },
  { id: "40", label: "40", x: 205, y: 175 },
  { id: "60", label: "60", x: 315, y: 175 },
  { id: "80", label: "80", x: 435, y: 175 },
  { id: "10", label: "10", x: 55, y: 250 },
  { id: "25", label: "25", x: 115, y: 250 },
  { id: "35", label: "35", x: 175, y: 250 },
  { id: "45", label: "45", x: 235, y: 250 },
  { id: "55", label: "55", x: 285, y: 250 },
  { id: "65", label: "65", x: 345, y: 250 },
  { id: "75", label: "75", x: 405, y: 250 },
  { id: "85", label: "85", x: 465, y: 250 },
];

const BST_EDGES: GraphEdgeData[] = [
  { from: "50", to: "30", state: "idle" },
  { from: "50", to: "70", state: "idle" },
  { from: "30", to: "20", state: "idle" },
  { from: "30", to: "40", state: "idle" },
  { from: "70", to: "60", state: "idle" },
  { from: "70", to: "80", state: "idle" },
  { from: "20", to: "10", state: "idle" },
  { from: "20", to: "25", state: "idle" },
  { from: "40", to: "35", state: "idle" },
  { from: "40", to: "45", state: "idle" },
  { from: "60", to: "55", state: "idle" },
  { from: "60", to: "65", state: "idle" },
  { from: "80", to: "75", state: "idle" },
  { from: "80", to: "85", state: "idle" },
];

// ===================== TREE TRAVERSALS (INORDER) =====================
export const TREE_TRAVERSAL_CODE: CodeLine[] = [
  { line: 1, text: "function inorder(node):" },
  { line: 2, text: "  if node == null: return" },
  { line: 3, text: "  inorder(node.left)" },
  { line: 4, text: "  visit(node) // outputs sorted BST order!" },
  { line: 5, text: "  inorder(node.right)" },
];

export function* treeTraversalsGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const count = Math.max(3, Math.min(BST_NODES.length, input?.length ?? 7));
  const activeNodes = BST_NODES.slice(0, count);
  const idSet = new Set(activeNodes.map((n) => n.id));
  const activeEdges = BST_EDGES.filter(
    (e) => idSet.has(e.from) && idSet.has(e.to)
  );
  const order: string[] = [];
  const walkInorder = (idx: number) => {
    if (idx >= activeNodes.length) return;
    walkInorder(2 * idx + 1);
    order.push(activeNodes[idx].id);
    walkInorder(2 * idx + 2);
  };
  walkInorder(0);
  const visited: string[] = [];

  for (const id of order) {
    visited.push(id);
    const hl: Record<string, HighlightKind> = {};
    visited.forEach((v) => (hl[v] = "sorted"));
    hl[id] = "active";

    yield {
      data: {
        kind: "graph",
        nodes: activeNodes.map((n) => ({ ...n })),
        edges: activeEdges.map((e) => ({
          ...e,
          state: visited.includes(e.to) ? "visited" : "idle",
        })),
        structureName: "Stack",
        structureItems: [`Inorder: ${visited.join(", ")}`],
      },
      highlights: hl,
      pointers: [],
      codeLine: 4,
      note: `Inorder visit node ${id} -> output so far: [${visited.join(", ")}].`,
      detail: "Left → Root → Right on any BST always produces keys in strictly ascending order.",
      metrics: { comparisons: visited.length, swaps: 0 },
    };
  }
}

// ===================== BST OPERATIONS =====================
export const BST_OPS_CODE: CodeLine[] = [
  { line: 1, text: "function searchBST(node, target = 60):" },
  { line: 2, text: "  if node.val == target: return node" },
  { line: 3, text: "  if target < node.val: go left" },
  { line: 4, text: "  else: go right" },
];

export function* bstOpsGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const count = Math.max(3, Math.min(BST_NODES.length, input?.length ?? 7));
  const activeNodes = BST_NODES.slice(0, count);
  const idSet = new Set(activeNodes.map((n) => n.id));
  const activeEdges = BST_EDGES.filter((e) => idSet.has(e.from) && idSet.has(e.to));
  const targetId = count >= 6 ? "60" : count >= 5 ? "40" : "70";
  const path =
    targetId === "60"
      ? ["50", "70", "60"]
      : targetId === "40"
        ? ["50", "30", "40"]
        : ["50", "70"];

  for (let i = 0; i < path.length; i++) {
    const curr = path[i];
    const isLast = i === path.length - 1;
    const hl: Record<string, HighlightKind> = {};
    for (let k = 0; k < i; k++) hl[path[k]] = "visited";
    hl[curr] = isLast ? "found" : "active";

    const note = isLast
      ? `Found ${targetId} in ${i + 1} comparisons across ${count} BST nodes — O(h) = O(log n)!`
      : Number(targetId) > Number(curr)
        ? `At node ${curr}: target ${targetId} > ${curr} -> steer RIGHT (eliminating left subtree!).`
        : `At node ${curr}: target ${targetId} < ${curr} -> steer LEFT.`;

    yield {
      data: {
        kind: "graph",
        nodes: activeNodes.map((n) => ({ ...n })),
        edges: activeEdges.map((e) => ({
          ...e,
          state:
            (i >= 1 && e.from === path[0] && e.to === path[1]) ||
            (i >= 2 && e.from === path[1] && e.to === path[2])
              ? "path"
              : "idle",
        })),
        structureName: "Stack",
        structureItems: [`Target: ${targetId}`, ...path.slice(0, i + 1).map((x) => `Visited ${x}`)],
      },
      highlights: hl,
      pointers: [],
      codeLine: isLast ? 2 : Number(targetId) > Number(curr) ? 4 : 3,
      note,
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }
}

// ===================== AVL ROTATIONS =====================
export const AVL_CODE: CodeLine[] = [
  { line: 1, text: "insert(10) into left-skewed tree 30 -> 20" },
  { line: 2, text: "balanceFactor(30) = +2 (LL imbalance!)" },
  { line: 3, text: "rightRotate(30) -> 20 becomes balanced root" },
];

export function* avlRotationsGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const count = Math.max(3, Math.min(7, input?.length ?? 3));

  yield {
    data: {
      kind: "graph",
      nodes: [
        { id: "30", label: "30", x: 300, y: 80, distance: "bf:+1" },
        { id: "20", label: "20", x: 200, y: 175, distance: "bf:0" },
      ],
      edges: [{ from: "30", to: "20", state: "idle" }],
      structureName: "Stack",
      structureItems: [`Target nodes: ${count}`, "Next: insert(10)"],
    },
    highlights: { "30": "sorted", "20": "sorted" },
    pointers: [],
    codeLine: 1,
    note: "Initial AVL tree with nodes 30 → 20 (all balance factors within [-1, +1]).",
    detail: "Next we insert 10 into the left subtree of 20, which will push root 30 out of balance.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  yield {
    data: {
      kind: "graph",
      nodes: [
        { id: "30", label: "30", x: 320, y: 60, distance: "bf:+2" },
        { id: "20", label: "20", x: 220, y: 145, distance: "bf:+1" },
        { id: "10", label: "10", x: 120, y: 230, distance: "bf:0" },
      ],
      edges: [
        { from: "30", to: "20", state: "active" },
        { from: "20", to: "10", state: "active" },
      ],
      structureName: "Stack",
      structureItems: ["LL Imbalance at 30", "Height = 3"],
    },
    highlights: { "30": "swap", "20": "frontier", "10": "active" },
    pointers: [],
    codeLine: 2,
    note: "Inserted 10 -> node 30 now has balance factor +2 (Left-Left imbalance!).",
    detail: "AVL trees trigger a single Right Rotation whenever a node reaches balance factor +2 on the left-left path.",
    metrics: { comparisons: 2, swaps: 0 },
  };

  yield {
    data: {
      kind: "graph",
      nodes: [
        { id: "20", label: "20", x: 260, y: 75, distance: "bf:0" },
        { id: "10", label: "10", x: 150, y: 195, distance: "bf:0" },
        { id: "30", label: "30", x: 370, y: 195, distance: "bf:0" },
      ],
      edges: [
        { from: "20", to: "10", state: "path" },
        { from: "20", to: "30", state: "path" },
      ],
      structureName: "Stack",
      structureItems: ["Right Rotation Done", "All bf = 0"],
    },
    highlights: { "20": "sorted", "10": "sorted", "30": "sorted" },
    pointers: [],
    codeLine: 3,
    note: "Right Rotation lifts 20 to root and drops 30 as its right child — 3-node tree balanced in O(1)!",
    metrics: { comparisons: 2, swaps: 1 },
  };

  if (count >= 4) {
    yield {
      data: {
        kind: "graph",
        nodes: [
          { id: "20", label: "20", x: 260, y: 55, distance: "bf:-1" },
          { id: "10", label: "10", x: 150, y: 145, distance: "bf:0" },
          { id: "30", label: "30", x: 370, y: 145, distance: "bf:-1" },
          { id: "40", label: "40", x: 430, y: 235, distance: "bf:0" },
        ],
        edges: [
          { from: "20", to: "10", state: "idle" },
          { from: "20", to: "30", state: "idle" },
          { from: "30", to: "40", state: "visited" },
        ],
        structureName: "Stack",
        structureItems: ["insert(40)", "bf(20) = -1 (Valid)"],
      },
      highlights: { "20": "sorted", "10": "sorted", "30": "sorted", "40": "active" },
      pointers: [],
      codeLine: 1,
      note: "Insert 40 -> goes right of 30. All balance factors remain in [-1, +1]!",
      metrics: { comparisons: 3, swaps: 1 },
    };
  }

  if (count >= 5) {
    yield {
      data: {
        kind: "graph",
        nodes: [
          { id: "20", label: "20", x: 240, y: 50, distance: "bf:-2" },
          { id: "10", label: "10", x: 130, y: 130, distance: "bf:0" },
          { id: "30", label: "30", x: 340, y: 130, distance: "bf:-2" },
          { id: "40", label: "40", x: 400, y: 205, distance: "bf:-1" },
          { id: "50", label: "50", x: 455, y: 270, distance: "bf:0" },
        ],
        edges: [
          { from: "20", to: "10", state: "idle" },
          { from: "20", to: "30", state: "idle" },
          { from: "30", to: "40", state: "active" },
          { from: "40", to: "50", state: "active" },
        ],
        structureName: "Stack",
        structureItems: ["RR Imbalance at 30", "leftRotate(30)"],
      },
      highlights: { "30": "swap", "40": "frontier", "50": "active" },
      pointers: [],
      codeLine: 2,
      note: "Insert 50 -> node 30 hits balance factor -2 (Right-Right imbalance!).",
      metrics: { comparisons: 4, swaps: 1 },
    };

    yield {
      data: {
        kind: "graph",
        nodes: [
          { id: "20", label: "20", x: 250, y: 55, distance: "bf:-1" },
          { id: "10", label: "10", x: 140, y: 150, distance: "bf:0" },
          { id: "40", label: "40", x: 365, y: 150, distance: "bf:0" },
          { id: "30", label: "30", x: 305, y: 240, distance: "bf:0" },
          { id: "50", label: "50", x: 425, y: 240, distance: "bf:0" },
        ],
        edges: [
          { from: "20", to: "10", state: "idle" },
          { from: "20", to: "40", state: "path" },
          { from: "40", to: "30", state: "path" },
          { from: "40", to: "50", state: "path" },
        ],
        structureName: "Stack",
        structureItems: ["Left Rotation Done", "5 nodes balanced"],
      },
      highlights: { "20": "sorted", "10": "sorted", "40": "sorted", "30": "sorted", "50": "sorted" },
      pointers: [],
      codeLine: 3,
      note: "Left Rotation at 30 lifts 40 as parent of (30, 50) — 5-node AVL tree balanced!",
      metrics: { comparisons: 4, swaps: 2 },
    };
  }

  if (count >= 6) {
    yield {
      data: {
        kind: "graph",
        nodes: [
          { id: "40", label: "40", x: 260, y: 50, distance: "bf:0" },
          { id: "20", label: "20", x: 150, y: 135, distance: "bf:0" },
          { id: "50", label: "50", x: 370, y: 135, distance: count >= 7 ? "bf:0" : "bf:-1" },
          { id: "10", label: "10", x: 95, y: 230, distance: "bf:0" },
          { id: "30", label: "30", x: 205, y: 230, distance: "bf:0" },
          ...(count >= 7
            ? [
                { id: "45", label: "45", x: 315, y: 230, distance: "bf:0" },
                { id: "60", label: "60", x: 425, y: 230, distance: "bf:0" },
              ]
            : [{ id: "60", label: "60", x: 425, y: 230, distance: "bf:0" }]),
        ],
        edges: [
          { from: "40", to: "20", state: "path" },
          { from: "40", to: "50", state: "path" },
          { from: "20", to: "10", state: "idle" },
          { from: "20", to: "30", state: "idle" },
          ...(count >= 7 ? [{ from: "50", to: "45", state: "path" as const }] : []),
          { from: "50", to: "60", state: "path" },
        ],
        structureName: "Stack",
        structureItems: [`${count} nodes balanced`, "Height = O(log n)"],
      },
      highlights: { "40": "sorted", "20": "sorted", "50": "sorted", "10": "sorted", "30": "sorted", "60": "sorted", "45": "sorted" },
      pointers: [],
      codeLine: 3,
      note: `Inserted ${count >= 7 ? "60 & 45" : "60"} -> Left Rotation lifts 40 to root! All ${count} nodes stay height-balanced.`,
      metrics: { comparisons: count, swaps: 3 },
    };
  }
}

// ===================== BINARY HEAP =====================
export const HEAP_CODE: CodeLine[] = [
  { line: 1, text: "heap.push(95) at next leaf slot" },
  { line: 2, text: "while child > parent: swap(child, parent) // bubble up" },
];

export function* binaryHeapGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const count = Math.max(4, Math.min(15, input?.length ?? 6));
  const fallback = [80, 55, 65, 95, 42, 70, 99, 31, 60, 88, 12, 75, 50, 91, 64];
  const seed = input && input.length >= 4 ? input.slice(0, count) : fallback.slice(0, count);
  const getHeapCoord = (i: number) => {
    const depth = Math.floor(Math.log2(i + 1));
    const levelStart = (1 << depth) - 1;
    const col = i - levelStart;
    const colsInLevel = 1 << depth;
    return {
      x: Math.round((520 / (colsInLevel * 2)) * (2 * col + 1)),
      y: 40 + depth * 68,
    };
  };
  const heap: number[] = [];
  let swaps = 0;
  let cmp = 0;

  const buildSnapshot = (activeIdx: number, note: string, codeLine: number): StepSnapshot<GraphSnapshotData> => {
    const nodes: GraphNodeData[] = heap.map((v, i) => {
      const pos = getHeapCoord(i);
      return { id: `n${i}`, label: String(v), x: pos.x, y: pos.y };
    });
    const edges: GraphEdgeData[] = [];
    for (let i = 1; i < heap.length; i++) {
      const p = Math.floor((i - 1) / 2);
      edges.push({ from: `n${p}`, to: `n${i}`, state: i === activeIdx ? "path" : "idle" });
    }
    return {
      data: {
        kind: "graph",
        nodes,
        edges,
        structureName: "Priority Queue",
        structureItems: [`Array (${heap.length}/${count}): [${heap.join(", ")}]`],
      },
      highlights: { [`n${activeIdx}`]: codeLine === 1 ? "active" : "sorted" },
      pointers: [],
      codeLine,
      note,
      metrics: { comparisons: cmp, swaps },
    };
  };

  for (const val of seed) {
    heap.push(val);
    let idx = heap.length - 1;
    yield buildSnapshot(idx, `Push ${val} at leaf index ${idx}.`, 1);
    while (idx > 0) {
      const p = Math.floor((idx - 1) / 2);
      cmp++;
      if (heap[idx] > heap[p]) {
        [heap[idx], heap[p]] = [heap[p], heap[idx]];
        swaps++;
        idx = p;
        yield buildSnapshot(idx, `Bubble ${val} up: swapped with parent -> now at index ${idx}!`, 2);
      } else {
        break;
      }
    }
  }
}

// ===================== TRIE =====================
export const TRIE_CODE: CodeLine[] = [
  { line: 1, text: "curr = root" },
  { line: 2, text: "for ch in 'ALG': follow/create child edge ch" },
  { line: 3, text: "mark curr.isEnd = true // O(L) lookup!" },
];

export function* trieGenerator(
  input?: number[]
): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const len = Math.max(3, Math.min(6, input?.length ?? 3));
  const word = "ALGOVE".slice(0, len);
  const nodes: GraphNodeData[] = [
    { id: "root", label: "•", x: 260, y: 40 },
    { id: "A", label: "A", x: 170, y: 100 },
    { id: "B", label: "B", x: 360, y: 100 },
    { id: "L", label: "L", x: 170, y: 155 },
    { id: "G", label: len === 3 ? "G*" : "G", x: 170, y: 210 },
    { id: "F", label: "F", x: 360, y: 155 },
  ];
  const edges: GraphEdgeData[] = [
    { from: "root", to: "A", state: "idle" },
    { from: "root", to: "B", state: "idle" },
    { from: "A", to: "L", state: "idle" },
    { from: "L", to: "G", state: "idle" },
    { from: "B", to: "F", state: "idle" },
  ];
  const extraCoords = [
    { id: "O", x: 170, y: 260, prev: "G" },
    { id: "V", x: 260, y: 260, prev: "O" },
    { id: "E", x: 350, y: 260, prev: "V" },
  ];
  for (let i = 3; i < len; i++) {
    const c = extraCoords[i - 3];
    nodes.push({ id: c.id, label: i === len - 1 ? `${c.id}*` : c.id, x: c.x, y: c.y });
    edges.push({ from: c.prev, to: c.id, state: "idle" });
  }
  const walk = ["root", ...word.split("")];

  for (let i = 0; i < walk.length; i++) {
    const curr = walk[i];
    if (i > 0) {
      const e = edges.find((x) => x.from === walk[i - 1] && x.to === curr);
      if (e) e.state = "path";
    }
    const hl: Record<string, HighlightKind> = {};
    for (let k = 0; k < i; k++) hl[walk[k]] = "visited";
    hl[curr] = i === walk.length - 1 ? "found" : "active";

    yield {
      data: {
        kind: "graph",
        nodes: nodes.map((n) => ({ ...n })),
        edges: edges.map((e) => ({ ...e })),
        structureName: "Queue",
        structureItems: [`Word: "${word}"`, `Prefix: "${walk.slice(1, i + 1).join("")}"`],
      },
      highlights: hl,
      pointers: [],
      codeLine: curr === "G" ? 3 : 2,
      note:
        curr === "G"
          ? 'Reached terminal node "G*" — word "ALG" found in O(L) = 3 steps!'
          : `Step ${i + 1}: follow Trie character edge to "${curr}".`,
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }
}
