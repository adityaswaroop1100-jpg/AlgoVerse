import type { CodeLine, DPSnapshotData, StepSnapshot } from "../types";

// ===================== N-QUEENS (4x4) =====================
export const N_QUEENS_CODE: CodeLine[] = [
  { line: 1, text: "function solveRow(row):" },
  { line: 2, text: "  if row == 4: return SOLVED" },
  { line: 3, text: "  for col = 0 to 3: if safe(row, col):" },
  { line: 4, text: "    place Queen(row, col); if solveRow(row + 1): return true" },
  { line: 5, text: "    remove Queen(row, col) // backtrack!" },
];

export function* nQueensGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const N = Math.max(4, Math.min(6, input?.length ?? 4));
  const rowLabels = Array.from({ length: N }, (_, i) => `R${i}`);
  const colLabels = Array.from({ length: N }, (_, i) => `C${i}`);
  const board: (string | null)[][] = Array.from({ length: N }, () =>
    Array(N).fill(null)
  );
  const cols = new Set<number>();
  const diag1 = new Set<number>();
  const diag2 = new Set<number>();
  let steps = 0;

  yield {
    data: {
      kind: "dp",
      rowLabels,
      colLabels,
      table: board.map((r) => [...r]),
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Start with an empty ${N}×${N} chessboard. Goal: place ${N} queens with no shared row, column, or diagonal.`,
    detail: `We place exactly one queen per row (from R0 down to R${N - 1}) and track occupied columns and both diagonals in O(1) sets.`,
    metrics: { comparisons: 0, swaps: 0 },
  };

  function* solve(
    row: number
  ): Generator<StepSnapshot<DPSnapshotData>, boolean, unknown> {
    if (row === N) return true;
    for (let c = 0; c < N; c++) {
      steps++;
      const safe = !cols.has(c) && !diag1.has(row - c) && !diag2.has(row + c);

      if (safe) {
        board[row][c] = "♛";
        cols.add(c);
        diag1.add(row - c);
        diag2.add(row + c);

        yield {
          data: {
            kind: "dp",
            rowLabels,
            colLabels,
            table: board.map((r) => [...r]),
            activeCell: [row, c],
          },
          highlights: {},
          pointers: [],
          codeLine: 4,
          note: `Row ${row}, Col ${c} is SAFE -> place Queen ♛ at (R${row}, C${c}) and recurse to Row ${row + 1}.`,
          detail: `Column ${c} and diagonals (r-c=${row - c}, r+c=${row + c}) are all clear, so we lock this choice and dive deeper.`,
          metrics: { comparisons: steps, swaps: 1 },
        };

        if (yield* solve(row + 1)) return true;

        // Flash backtrack X before clearing
        board[row][c] = "✕";
        yield {
          data: {
            kind: "dp",
            rowLabels,
            colLabels,
            table: board.map((r) => [...r]),
            activeCell: [row, c],
          },
          highlights: {},
          pointers: [],
          codeLine: 5,
          note: `Dead end in Row ${row + 1}! BACKTRACK: undo Queen at (R${row}, C${c}).`,
          detail: `No column in Row ${row + 1} was safe with Queen at (R${row}, C${c}), so the code removes it from the board and sets, then tries the next column in Row ${row}.`,
          metrics: { comparisons: steps, swaps: 1 },
        };

        board[row][c] = null;
        cols.delete(c);
        diag1.delete(row - c);
        diag2.delete(row + c);
      }
    }
    return false;
  }

  yield* solve(0);

  yield {
    data: {
      kind: "dp",
      rowLabels,
      colLabels,
      table: board.map((r) => [...r]),
    },
    highlights: {},
    pointers: [],
    codeLine: 2,
    note: `${N}-Queens Solved! All ${N} rows have a queen with zero conflicts.`,
    detail: `Base case \`row == ${N}\` returns true, unwinding the recursion stack with the valid solution preserved on the board.`,
    metrics: { comparisons: steps, swaps: 0 },
  };
}

// ===================== SUDOKU SOLVER (4x4 MINI) =====================
export const SUDOKU_CODE: CodeLine[] = [
  { line: 1, text: "find next empty cell (r, c)" },
  { line: 2, text: "for digit in 1..4: if valid in row, col, 2x2 box:" },
  { line: 3, text: "  grid[r][c] = digit; recurse(); else undo" },
];

export function* sudokuSolverGenerator(): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const grid: (number | null)[][] = [
    [1, null, 3, 4],
    [3, 4, null, 2],
    [2, 1, 4, null],
    [4, null, 2, 1],
  ];

  yield {
    data: {
      kind: "dp",
      rowLabels: ["R0", "R1", "R2", "R3"],
      colLabels: ["C0", "C1", "C2", "C3"],
      table: grid.map((row) => [...row]),
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Initial 4×4 Sudoku grid with 4 empty cells (·). Each row, column, and 2×2 box must contain 1–4.",
    detail: "The solver scans for the first empty cell and tests digits 1..4 against row, column, and box constraints.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  const fills: [number, number, number, string][] = [
    [0, 1, 2, "Row 0 already has {1, 3, 4}, so only digit 2 satisfies row, col 1, and top-left 2×2 box."],
    [1, 2, 1, "Row 1 has {3, 4, 2}, so digit 1 fits cleanly without conflict in col 2 or top-right box."],
    [2, 3, 3, "Row 2 has {2, 1, 4}, so digit 3 completes Row 2 and bottom-right box."],
    [3, 1, 3, "Row 3 has {4, 2, 1}, so digit 3 completes the entire 4×4 Sudoku!"],
  ];

  for (let i = 0; i < fills.length; i++) {
    const [r, c, val, why] = fills[i];
    grid[r][c] = val;
    yield {
      data: {
        kind: "dp",
        rowLabels: ["R0", "R1", "R2", "R3"],
        colLabels: ["C0", "C1", "C2", "C3"],
        table: grid.map((row) => [...row]),
        activeCell: [r, c],
      },
      highlights: {},
      pointers: [],
      codeLine: 3,
      note: `Fill empty cell (R${r}, C${c}) with ${val}.`,
      detail: why,
      metrics: { comparisons: i + 1, swaps: i + 1 },
    };
  }
}

// ===================== SUBSET SUM =====================
export const SUBSET_SUM_CODE: CodeLine[] = [
  { line: 1, text: "function backtrack(idx, currSum, chosen):" },
  { line: 2, text: "  if currSum == target: record solution!" },
  { line: 3, text: "  if currSum > target: prune branch!" },
  { line: 4, text: "  try include nums[idx], then exclude nums[idx]" },
];

export function* subsetSumGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const nums =
    input && input.length >= 3
      ? input.slice(0, 6)
      : [3, 5, 2, 6];
  const target = nums.length >= 2 ? nums[0] + nums[1] : 8;

  yield {
    data: {
      kind: "dp",
      rowLabels: ["Value", "Choice"],
      colLabels: [...nums.map((n) => `${n}`), "Sum"],
      table: [[...nums, target], [null, null, null, null, 0]],
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Start Subset Sum on [3, 5, 2, 6] with target = 8 and running sum = 0.",
    detail: "At each element we branch two ways (include YES or exclude NO), pruning immediately whenever running sum exceeds 8.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  const trace: { pick: (string | null)[]; sum: number; note: string; detail: string; line: number }[] = [
    { pick: ["YES", null, null, null], sum: 3, note: "Include 3 -> running sum = 3 (< 8).", detail: "Sum 3 is still below target 8, so we recurse to the next number (5).", line: 4 },
    { pick: ["YES", "YES", null, null], sum: 8, note: "Include 5 -> running sum = 8 == target! Found subset {3, 5}.", detail: "Base case `currSum == target` hits — record {3, 5} as a valid solution!", line: 2 },
    { pick: ["YES", "NO", "YES", null], sum: 5, note: "Backtrack: exclude 5, include 2 -> sum = 5.", detail: "After recording {3, 5}, we backtrack to index 1, switch 5 to NO, and try including 2.", line: 4 },
    { pick: ["YES", "NO", "YES", "YES"], sum: 11, note: "Include 6 -> sum = 11 > 8 -> PRUNE branch!", detail: "Since all numbers are positive, exceeding 8 means no further additions can ever hit 8 — cut this subtree immediately.", line: 3 },
    { pick: ["NO", "NO", "YES", "YES"], sum: 8, note: "Backtrack to {2, 6} -> sum = 8 == target! Second solution found.", detail: "Excluding 3 and 5 lets {2, 6} reach exact target 8.", line: 2 },
  ];

  for (let i = 0; i < trace.length; i++) {
    const t = trace[i];
    yield {
      data: {
        kind: "dp",
        rowLabels: ["Value", "Choice"],
        colLabels: [...nums.map((n) => `${n}`), "Sum"],
        table: [[...nums, target], [...t.pick, t.sum]],
        activeCell: [1, nums.length],
      },
      highlights: {},
      pointers: [],
      codeLine: t.line,
      note: t.note,
      detail: t.detail,
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }
}

// ===================== RAT IN A MAZE =====================
export const RAT_MAZE_CODE: CodeLine[] = [
  { line: 1, text: "function dfsMaze(r, c):" },
  { line: 2, text: "  if (r, c) == (3, 3): path found!" },
  { line: 3, text: "  mark visited, try Down / Right; unmark on backtrack" },
];

export function* ratInAMazeGenerator(): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const base: (string | null)[][] = [
    [null, "■", null, null],
    [null, null, null, "■"],
    ["■", null, "■", null],
    [null, null, null, null],
  ];

  yield {
    data: {
      kind: "dp",
      rowLabels: ["R0", "R1", "R2", "R3"],
      colLabels: ["C0", "C1", "C2", "C3"],
      table: base.map((r) => [...r]),
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "4×4 Maze initialized. Walls are ■. Goal: travel from (R0, C0) to exit (R3, C3).",
    detail: "At each open cell, the rat marks it visited (•) and explores Down, then Right, backtracking if boxed in by walls.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  const walk: [number, number, string, string][] = [
    [0, 0, "Enter start cell (R0, C0).", "Mark (0,0) visited so we never loop back onto it."],
    [1, 0, "Move Down to (R1, C0) — Right (R0, C1) is a wall ■.", "Blocked cells are skipped immediately before recursing."],
    [1, 1, "Move Right to (R1, C1) — Down (R2, C0) is a wall ■.", "Down is blocked by ■, so the code tries the next direction: Right."],
    [2, 1, "Move Down to (R2, C1).", "Open corridor downward; mark visited and continue."],
    [3, 1, "Move Down to (R3, C1).", "Reached bottom row R3; now steer right toward the exit."],
    [3, 2, "Move Right to (R3, C2).", "One step left to reach (R3, C3)."],
    [3, 3, "Reached exit (R3, C3) ★! Valid maze path complete.", "Base case `(r, c) == (3, 3)` triggers and records the full path."],
  ];

  const grid = base.map((r) => [...r]);
  for (let i = 0; i < walk.length; i++) {
    const [r, c, note, detail] = walk[i];
    grid[r][c] = i === walk.length - 1 ? "★" : "•";
    yield {
      data: {
        kind: "dp",
        rowLabels: ["R0", "R1", "R2", "R3"],
        colLabels: ["C0", "C1", "C2", "C3"],
        table: grid.map((row) => [...row]),
        activeCell: [r, c],
      },
      highlights: {},
      pointers: [],
      codeLine: i === walk.length - 1 ? 2 : 3,
      note,
      detail,
      metrics: { comparisons: i + 1, swaps: 0 },
    };
  }
}
