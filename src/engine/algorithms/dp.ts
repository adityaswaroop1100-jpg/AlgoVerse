import type { CodeLine, DPSnapshotData, StepSnapshot } from "../types";

// ===================== FIBONACCI DP =====================
export const FIB_DP_CODE: CodeLine[] = [
  { line: 1, text: "dp[0] = 0, dp[1] = 1" },
  { line: 2, text: "for i = 2 to n:" },
  { line: 3, text: "  dp[i] = dp[i - 1] + dp[i - 2]" },
];

export function* fibonacciDpGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const n = Math.max(4, Math.min(16, input?.length ?? 7));
  const dp: (number | null)[] = Array(n + 1).fill(null);
  dp[0] = 0;
  dp[1] = 1;
  const cols = Array.from({ length: n + 1 }, (_, i) => `F(${i})`);

  yield {
    data: { kind: "dp", rowLabels: ["dp[i]"], colLabels: cols, table: [[...dp]] },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Base cases: F(0) = 0 and F(1) = 1.",
    detail: "Tabulation fills each subproblem once from left to right in O(n), eliminating O(2^n) duplicate recursion.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  for (let i = 2; i <= n; i++) {
    dp[i] = (dp[i - 1] as number) + (dp[i - 2] as number);
    yield {
      data: {
        kind: "dp",
        rowLabels: ["dp[i]"],
        colLabels: cols,
        table: [[...dp]],
        activeCell: [0, i],
        dependencies: [
          [0, i - 1],
          [0, i - 2],
        ],
      },
      highlights: {},
      pointers: [],
      codeLine: 3,
      note: `F(${i}) = F(${i - 1}) + F(${i - 2}) = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`,
      metrics: { comparisons: i - 1, swaps: 0 },
    };
  }
}

// ===================== 0/1 KNAPSACK =====================
export const KNAPSACK_CODE: CodeLine[] = [
  { line: 1, text: "for item i in items:" },
  { line: 2, text: "  for w = 0 to W:" },
  { line: 3, text: "    skip = dp[i - 1][w]" },
  { line: 4, text: "    take = val[i] + dp[i - 1][w - wt[i]] (if wt[i] <= w)" },
  { line: 5, text: "    dp[i][w] = max(skip, take)" },
];

export function* knapsack01Generator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const allItems = [
    { name: "Item1 (w=1,v=15)", wt: 1, val: 15 },
    { name: "Item2 (w=3,v=40)", wt: 3, val: 40 },
    { name: "Item3 (w=4,v=50)", wt: 4, val: 50 },
    { name: "Item4 (w=2,v=25)", wt: 2, val: 25 },
    { name: "Item5 (w=5,v=65)", wt: 5, val: 65 },
    { name: "Item6 (w=2,v=30)", wt: 2, val: 30 },
  ];
  const count = Math.max(3, Math.min(allItems.length, input?.length ?? 3));
  const items = allItems.slice(0, count);
  const W = 5;
  const rows = ["0 items", ...items.map((x) => x.name)];
  const cols = Array.from({ length: W + 1 }, (_, w) => `W=${w}`);
  const dp: (number | null)[][] = rows.map((_, r) =>
    Array.from({ length: W + 1 }, () => (r === 0 ? 0 : null))
  );
  let ops = 0;

  yield {
    data: {
      kind: "dp",
      rowLabels: rows,
      colLabels: cols,
      table: dp.map((r) => [...r]),
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Initialized 0/1 Knapsack table: row 0 (0 items) has value 0 for every capacity W=0..5.",
    detail: "We will fill row by row; each cell checks whether skipping or taking the current item yields a higher value.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  for (let i = 1; i <= items.length; i++) {
    const { wt, val, name } = items[i - 1];
    for (let w = 0; w <= W; w++) {
      ops++;
      const skip = dp[i - 1][w] as number;
      const canTake = wt <= w;
      const take = canTake ? val + (dp[i - 1][w - wt] as number) : -1;
      dp[i][w] = Math.max(skip, take);
      const deps: [number, number][] = [[i - 1, w]];
      if (canTake) deps.push([i - 1, w - wt]);

      yield {
        data: {
          kind: "dp",
          rowLabels: rows,
          colLabels: cols,
          table: dp.map((r) => [...r]),
          activeCell: [i, w],
          dependencies: deps,
        },
        highlights: {},
        pointers: [],
        codeLine: 5,
        note: canTake
          ? `${name} at W=${w}: max(skip=${skip}, take=${take}) = ${dp[i][w]}.`
          : `${name} too heavy for W=${w} -> skip (${skip}).`,
        detail: "Amber cells show the exact two previous states feeding dp[i][w].",
        metrics: { comparisons: ops, swaps: 0 },
      };
    }
  }
}

// ===================== LCS =====================
export const LCS_CODE: CodeLine[] = [
  { line: 1, text: "if s1[i - 1] == s2[j - 1]: dp[i][j] = 1 + dp[i - 1][j - 1]" },
  { line: 2, text: "else: dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])" },
];

export function* lcsGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const custom = (input as { customText?: string } | undefined)?.customText;
  const parts = custom
    ? custom.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean)
    : [];
  const len = Math.max(3, Math.min(10, input?.length ?? 3));
  const s1 = parts.length >= 2 ? parts[0].slice(0, 10) : "ACEBDFGHJK".slice(0, len);
  const s2 = parts.length >= 2 ? parts[1].slice(0, 12) : "ABCDEFGHJKLM".slice(0, Math.min(12, len + 2));
  const rows = ["∅", ...s1.split("")];
  const cols = ["∅", ...s2.split("")];
  const dp: (number | null)[][] = rows.map((_, r) =>
    cols.map((__, c) => (r === 0 || c === 0 ? 0 : null))
  );
  let ops = 0;

  yield {
    data: {
      kind: "dp",
      rowLabels: rows,
      colLabels: cols,
      table: dp.map((r) => [...r]),
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: `Initialized LCS table for "${s1}" vs "${s2}" with 0s along empty-string row and column.`,
    detail: "Matching letters add 1 to the top-left diagonal; mismatches inherit the larger of top or left.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      ops++;
      const match = s1[i - 1] === s2[j - 1];
      dp[i][j] = match
        ? 1 + (dp[i - 1][j - 1] as number)
        : Math.max(dp[i - 1][j] as number, dp[i][j - 1] as number);
      yield {
        data: {
          kind: "dp",
          rowLabels: rows,
          colLabels: cols,
          table: dp.map((r) => [...r]),
          activeCell: [i, j],
          dependencies: match ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1]],
        },
        highlights: {},
        pointers: [],
        codeLine: match ? 1 : 2,
        note: match
          ? `Match '${s1[i - 1]}' == '${s2[j - 1]}' -> diagonal + 1 = ${dp[i][j]}!`
          : `'${s1[i - 1]}' != '${s2[j - 1]}' -> max(top, left) = ${dp[i][j]}.`,
        metrics: { comparisons: ops, swaps: 0 },
      };
    }
  }
}

// ===================== LIS =====================
export const LIS_CODE: CodeLine[] = [
  { line: 1, text: "dp = [1] * n" },
  { line: 2, text: "for i = 1 to n - 1: for j = 0 to i - 1:" },
  { line: 3, text: "  if arr[j] < arr[i]: dp[i] = max(dp[i], dp[j] + 1)" },
];

export function* lisGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const arr =
    input && input.length >= 3
      ? input.slice(0, 16)
      : [10, 9, 2, 5, 3, 7, 101];
  const dp = arr.map(() => 1);
  let cmp = 0;

  for (let i = 1; i < arr.length; i++) {
    let bestJ = -1;
    for (let j = 0; j < i; j++) {
      cmp++;
      if (arr[j] < arr[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        bestJ = j;
      }
    }
    yield {
      data: {
        kind: "dp",
        rowLabels: ["arr", "LIS len"],
        colLabels: arr.map((_, idx) => `[${idx}]`),
        table: [arr, [...dp]],
        activeCell: [1, i],
        dependencies: bestJ >= 0 ? [[1, bestJ]] : [],
      },
      highlights: {},
      pointers: [],
      codeLine: 3,
      note:
        bestJ >= 0
          ? `Extend LIS ending at ${arr[bestJ]} (len ${dp[bestJ]}) with ${arr[i]} -> dp[${i}] = ${dp[i]}!`
          : `No smaller predecessor for ${arr[i]} -> LIS length stays 1.`,
      metrics: { comparisons: cmp, swaps: 0 },
    };
  }
}

// ===================== EDIT DISTANCE =====================
export const EDIT_DIST_CODE: CodeLine[] = [
  { line: 1, text: "if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]" },
  { line: 2, text: "else: dp[i][j] = 1 + min(insert, delete, replace)" },
];

export function* editDistanceGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const custom = (input as { customText?: string } | undefined)?.customText;
  const parts = custom
    ? custom.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean)
    : [];
  const len = Math.max(3, Math.min(10, input?.length ?? 3));
  const a = parts.length >= 2 ? parts[0].slice(0, 10) : "CATALYSTXZ".slice(0, len);
  const b = parts.length >= 2 ? parts[1].slice(0, 10) : "CUTELYSTXZ".slice(0, len);
  const rows = ["∅", ...a.split("")];
  const cols = ["∅", ...b.split("")];
  const dp: (number | null)[][] = rows.map((_, r) =>
    cols.map((__, c) => (r === 0 ? c : c === 0 ? r : null))
  );
  let ops = 0;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      ops++;
      const same = a[i - 1] === b[j - 1];
      dp[i][j] = same
        ? (dp[i - 1][j - 1] as number)
        : 1 + Math.min(dp[i - 1][j] as number, dp[i][j - 1] as number, dp[i - 1][j - 1] as number);
      yield {
        data: {
          kind: "dp",
          rowLabels: rows,
          colLabels: cols,
          table: dp.map((r) => [...r]),
          activeCell: [i, j],
          dependencies: same ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1], [i - 1, j - 1]],
        },
        highlights: {},
        pointers: [],
        codeLine: same ? 1 : 2,
        note: same
          ? `'${a[i - 1]}' == '${b[j - 1]}' -> 0 edit cost (dp = ${dp[i][j]}).`
          : `'${a[i - 1]}' != '${b[j - 1]}' -> 1 + min(ins, del, rep) = ${dp[i][j]}.`,
        metrics: { comparisons: ops, swaps: 0 },
      };
    }
  }
}

// ===================== MATRIX CHAIN =====================
export const MATRIX_CHAIN_CODE: CodeLine[] = [
  { line: 1, text: "for chainLen L = 2 to n:" },
  { line: 2, text: "  for each split k between i and j:" },
  { line: 3, text: "    dp[i][j] = min(dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j])" },
];

export function* matrixChainGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const mCount = Math.max(3, Math.min(5, input?.length ?? 3));
  const p = [10, 30, 5, 60, 20, 40].slice(0, mCount + 1);
  const labels = Array.from({ length: mCount }, (_, i) => `M${i + 1}`);
  const dp: (number | null)[][] = Array.from({ length: mCount }, (_, r) =>
    Array.from({ length: mCount }, (_, c) => (r === c ? 0 : null))
  );

  for (let len = 2; len <= mCount; len++) {
    for (let i = 0; i <= mCount - len; i++) {
      const j = i + len - 1;
      let best = Infinity;
      let bestK = i;
      for (let k = i; k < j; k++) {
        const cost = (dp[i][k] as number) + (dp[k + 1][j] as number) + p[i] * p[k + 1] * p[j + 1];
        if (cost < best) {
          best = cost;
          bestK = k;
        }
      }
      dp[i][j] = best;
      yield {
        data: {
          kind: "dp",
          rowLabels: labels,
          colLabels: labels,
          table: dp.map((r) => [...r]),
          activeCell: [i, j],
          dependencies: [[i, bestK], [bestK + 1, j]],
        },
        highlights: {},
        pointers: [],
        codeLine: 3,
        note: `Best split for M${i + 1}..M${j + 1} is at k=${bestK + 1}: cost = ${best.toLocaleString()}.`,
        metrics: { comparisons: j - i, swaps: 0 },
      };
    }
  }
  return;
  const steps: { i: number; j: number; val: number; deps: [number, number][]; note: string }[] = [
    { i: 0, j: 1, val: 10 * 30 * 5, deps: [[0, 0], [1, 1]], note: "Cost(M1×M2) = 10×30×5 = 1,500." },
    { i: 1, j: 2, val: 30 * 5 * 60, deps: [[1, 1], [2, 2]], note: "Cost(M2×M3) = 30×5×60 = 9,000." },
    {
      i: 0,
      j: 2,
      val: 1500 + 10 * 5 * 60,
      deps: [[0, 1], [2, 2]],
      note: "Best split for M1..M3 is (M1×M2)×M3 = 1,500 + 3,000 = 4,500 (vs 27,000 for M1×(M2×M3))!",
    },
  ];

  for (let idx = 0; idx < steps.length; idx++) {
    const s = steps[idx];
    dp[s.i][s.j] = s.val;
    yield {
      data: {
        kind: "dp",
        rowLabels: labels,
        colLabels: labels,
        table: dp.map((r) => [...r]),
        activeCell: [s.i, s.j],
        dependencies: s.deps,
      },
      highlights: {},
      pointers: [],
      codeLine: 3,
      note: s.note,
      metrics: { comparisons: idx + 1, swaps: 0 },
    };
  }
}

// ===================== COIN CHANGE =====================
export const COIN_CHANGE_CODE: CodeLine[] = [
  { line: 1, text: "dp = [0, INF, ..., INF]" },
  { line: 2, text: "for amt = 1 to target: for coin in [1, 3, 4]:" },
  { line: 3, text: "  if coin <= amt: dp[amt] = min(dp[amt], 1 + dp[amt - coin])" },
];

export function* coinChangeGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const coins = [1, 3, 4];
  const target = Math.max(4, Math.min(16, input?.length ?? 6));
  const dp: (number | null)[] = Array.from({ length: target + 1 }, (_, i) =>
    i === 0 ? 0 : null
  );
  const cols = Array.from({ length: target + 1 }, (_, i) => `amt=${i}`);
  let ops = 0;

  yield {
    data: {
      kind: "dp",
      rowLabels: ["Min Coins"],
      colLabels: cols,
      table: [[...dp]],
      activeCell: [0, 0],
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Base case: dp[0] = 0 (0 coins needed to make amount 0). Coins available: [1, 3, 4].",
    detail: "We compute minimum coins from amt=1 up to amt=6, reusing already-solved smaller amounts.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  for (let a = 1; a <= target; a++) {
    let best = Infinity;
    let bestPrev = 0;
    let usedCoin = 1;
    for (const c of coins) {
      if (c <= a) {
        ops++;
        const cand = 1 + (dp[a - c] as number);
        if (cand < best) {
          best = cand;
          bestPrev = a - c;
          usedCoin = c;
        }
      }
    }
    dp[a] = best;
    yield {
      data: {
        kind: "dp",
        rowLabels: ["Min Coins"],
        colLabels: cols,
        table: [[...dp]],
        activeCell: [0, a],
        dependencies: [[0, bestPrev]],
      },
      highlights: {},
      pointers: [],
      codeLine: 3,
      note: `Amount ${a}: use coin ${usedCoin} + dp[${bestPrev}] -> ${best} coin(s)!`,
      detail:
        a === 6
          ? "Notice DP finds 2 coins (3 + 3) for amount 6, beating Greedy's 3 coins (4 + 1 + 1)!"
          : "Checking every coin against already-solved smaller amounts guarantees optimality.",
      metrics: { comparisons: ops, swaps: 0 },
    };
  }
}
