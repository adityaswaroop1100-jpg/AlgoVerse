import type {
  CodeLine,
  GraphEdgeData,
  GraphNodeData,
  GraphSnapshotData,
  HighlightKind,
  StepSnapshot,
} from "../types";

const BST_NODES: GraphNodeData[] = [
  { id: "50", label: "50", x: 260, y: 50 },
  { id: "30", label: "30", x: 150, y: 130 },
  { id: "70", label: "70", x: 370, y: 130 },
  { id: "20", label: "20", x: 95, y: 225 },
  { id: "40", label: "40", x: 205, y: 225 },
  { id: "60", label: "60", x: 315, y: 225 },
  { id: "80", label: "80", x: 425, y: 225 },
];

const BST_EDGES: GraphEdgeData[] = [
  { from: "50", to: "30", state: "idle" },
  { from: "50", to: "70", state: "idle" },
  { from: "30", to: "20", state: "idle" },
  { from: "30", to: "40", state: "idle" },
  { from: "70", to: "60", state: "idle" },
  { from: "70", to: "80", state: "idle" },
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
  const order = ["20", "30", "40", "50", "60", "70", "80"].filter((id) =>
    idSet.has(id)
  );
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

export function* bstOpsGenerator(): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const path = ["50", "70", "60"];
  const notes = [
    "At root 50: target 60 > 50 -> steer RIGHT (eliminating entire left subtree!).",
    "At node 70: target 60 < 70 -> steer LEFT.",
    "Found 60 in just 3 comparisons — O(h) = O(log n)!",
  ];

  for (let i = 0; i < path.length; i++) {
    const curr = path[i];
    const hl: Record<string, HighlightKind> = {};
    for (let k = 0; k < i; k++) hl[path[k]] = "visited";
    hl[curr] = i === path.length - 1 ? "found" : "active";

    yield {
      data: {
        kind: "graph",
        nodes: BST_NODES.map((n) => ({ ...n })),
        edges: BST_EDGES.map((e) => ({
          ...e,
          state:
            (e.from === "50" && e.to === "70" && i >= 1) ||
            (e.from === "70" && e.to === "60" && i >= 2)
              ? "path"
              : "idle",
        })),
        structureName: "Stack",
        structureItems: [`Target: 60`, ...path.slice(0, i + 1).map((x) => `Visited ${x}`)],
      },
      highlights: hl,
      pointers: [],
      codeLine: i === 2 ? 2 : i === 0 ? 4 : 3,
      note: notes[i],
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

export function* avlRotationsGenerator(): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  yield {
    data: {
      kind: "graph",
      nodes: [
        { id: "30", label: "30", x: 300, y: 80, distance: "bf:+1" },
        { id: "20", label: "20", x: 200, y: 175, distance: "bf:0" },
      ],
      edges: [{ from: "30", to: "20", state: "idle" }],
      structureName: "Stack",
      structureItems: ["Balanced AVL", "Next: insert(10)"],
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
    note: "Right Rotation lifts 20 to root and drops 30 as its right child — tree is balanced in O(1)!",
    metrics: { comparisons: 2, swaps: 1 },
  };
}

// ===================== BINARY HEAP =====================
export const HEAP_CODE: CodeLine[] = [
  { line: 1, text: "heap.push(95) at next leaf slot" },
  { line: 2, text: "while child > parent: swap(child, parent) // bubble up" },
];

export function* binaryHeapGenerator(): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const states: { vals: [string, string, string, string]; active: string; note: string }[] = [
    {
      vals: ["80", "55", "65", "95"],
      active: "n3",
      note: "Insert 95 at next complete-tree leaf slot (index 3).",
    },
    {
      vals: ["80", "95", "65", "55"],
      active: "n1",
      note: "95 > parent 55 -> bubble 95 up to index 1!",
    },
    {
      vals: ["95", "80", "65", "55"],
      active: "n0",
      note: "95 > root 80 -> bubble 95 to root! Max-Heap restored in O(log n).",
    },
  ];

  for (let i = 0; i < states.length; i++) {
    const s = states[i];
    yield {
      data: {
        kind: "graph",
        nodes: [
          { id: "n0", label: s.vals[0], x: 260, y: 60 },
          { id: "n1", label: s.vals[1], x: 160, y: 155 },
          { id: "n2", label: s.vals[2], x: 360, y: 155 },
          { id: "n3", label: s.vals[3], x: 110, y: 245 },
        ],
        edges: [
          { from: "n0", to: "n1", state: i === 2 ? "path" : "idle" },
          { from: "n0", to: "n2", state: "idle" },
          { from: "n1", to: "n3", state: i === 1 ? "path" : "idle" },
        ],
        structureName: "Priority Queue",
        structureItems: [`Array: [${s.vals.join(", ")}]`],
      },
      highlights: { [s.active]: i === 2 ? "sorted" : "active" },
      pointers: [],
      codeLine: i === 0 ? 1 : 2,
      note: s.note,
      metrics: { comparisons: i + 1, swaps: i },
    };
  }
}

// ===================== TRIE =====================
export const TRIE_CODE: CodeLine[] = [
  { line: 1, text: "curr = root" },
  { line: 2, text: "for ch in 'ALG': follow/create child edge ch" },
  { line: 3, text: "mark curr.isEnd = true // O(L) lookup!" },
];

export function* trieGenerator(): Generator<
  StepSnapshot<GraphSnapshotData>,
  void,
  unknown
> {
  const nodes: GraphNodeData[] = [
    { id: "root", label: "•", x: 260, y: 45 },
    { id: "A", label: "A", x: 180, y: 120 },
    { id: "B", label: "B", x: 340, y: 120 },
    { id: "L", label: "L", x: 180, y: 195 },
    { id: "G", label: "G*", x: 180, y: 265 },
    { id: "F", label: "F", x: 340, y: 195 },
  ];
  const edges: GraphEdgeData[] = [
    { from: "root", to: "A", state: "idle" },
    { from: "root", to: "B", state: "idle" },
    { from: "A", to: "L", state: "idle" },
    { from: "L", to: "G", state: "idle" },
    { from: "B", to: "F", state: "idle" },
  ];
  const walk = ["root", "A", "L", "G"];

  for (let i = 0; i < walk.length; i++) {
    const curr = walk[i];
    if (i > 0) {
      const e = edges.find((x) => x.from === walk[i - 1] && x.to === curr);
      if (e) e.state = "path";
    }
    const hl: Record<string, HighlightKind> = {};
    for (let k = 0; k < i; k++) hl[walk[k]] = "visited";
    hl[curr] = curr === "G" ? "found" : "active";

    yield {
      data: {
        kind: "graph",
        nodes: nodes.map((n) => ({ ...n })),
        edges: edges.map((e) => ({ ...e })),
        structureName: "Queue",
        structureItems: [`Prefix: "${walk.slice(1, i + 1).join("")}"`],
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
