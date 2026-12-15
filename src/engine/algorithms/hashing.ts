import type {
  DPSnapshotData,
  CodeLine,
  StepSnapshot,
} from "../types";

// ===================== HASH TABLES =====================
export const HASH_TABLE_CODE: CodeLine[] = [
  { line: 1, text: "function insert(table, key):" },
  { line: 2, text: "  bucket = key % 7" },
  { line: 3, text: "  table[bucket].append(key) // O(1) avg" },
];

export function* hashTablesGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const keys =
    input && input.length >= 3
      ? input.slice(0, 16)
      : [15, 22, 8, 30, 17, 29];
  const slots: (string | null)[] = Array(7).fill(null);

  yield {
    data: {
      kind: "dp",
      rowLabels: ["Bucket"],
      colLabels: ["0", "1", "2", "3", "4", "5", "6"],
      table: [[...slots]],
    },
    highlights: {},
    pointers: [],
    codeLine: 1,
    note: "Hash Table (size 7) using h(k) = k mod 7 with Separate Chaining.",
    detail: "Each key maps directly to a bucket index in O(1) time without scanning.",
    metrics: { comparisons: 0, swaps: 0 },
  };

  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const b = k % 7;
    slots[b] = slots[b] ? `${slots[b]}→${k}` : `${k}`;

    yield {
      data: {
        kind: "dp",
        rowLabels: ["Bucket"],
        colLabels: ["0", "1", "2", "3", "4", "5", "6"],
        table: [[...slots]],
        activeCell: [0, b],
      },
      highlights: {},
      pointers: [],
      codeLine: 3,
      note: `Insert ${k}: h(${k}) = ${k} % 7 = ${b} -> stored in bucket ${b}.`,
      detail: slots[b]!.includes("→")
        ? `Collision at bucket ${b}! Separate chaining links ${k} right onto the bucket's chain.`
        : `Bucket ${b} was empty — O(1) direct insertion.`,
      metrics: { comparisons: i + 1, swaps: i + 1 },
    };
  }
}

// ===================== COLLISION HANDLING (LINEAR PROBING) =====================
export const COLLISION_CODE: CodeLine[] = [
  { line: 1, text: "function insertLinearProbe(table, key):" },
  { line: 2, text: "  idx = key % 7" },
  { line: 3, text: "  while table[idx] is occupied: idx = (idx + 1) % 7" },
  { line: 4, text: "  table[idx] = key" },
];

export function* collisionHandlingGenerator(
  input?: number[]
): Generator<
  StepSnapshot<DPSnapshotData>,
  void,
  unknown
> {
  const keys =
    input && input.length >= 3
      ? input.slice(0, 12)
      : [14, 21, 28, 15, 22];
  const tableSize = Math.max(7, keys.length + 2);
  const slots: (number | null)[] = Array(tableSize).fill(null);
  const colLabels = Array.from({ length: tableSize }, (_, i) => String(i));
  let probes = 0;

  for (const k of keys) {
    let idx = k % tableSize;
    const start = idx;
    while (slots[idx] !== null) {
      probes++;
      yield {
        data: {
          kind: "dp",
          rowLabels: ["Slot"],
          colLabels,
          table: [[...slots]],
          activeCell: [0, idx],
          dependencies: [[0, start]],
        },
        highlights: {},
        pointers: [],
        codeLine: 3,
        note: `Collision for ${k} at slot ${idx} (occupied by ${slots[idx]}) -> probe next slot ${(idx + 1) % tableSize}.`,
        detail: "Linear probing steps +1 modulo table size, which can create primary clustering.",
        metrics: { comparisons: probes, swaps: 0 },
      };
      idx = (idx + 1) % tableSize;
    }
    slots[idx] = k;
    yield {
      data: {
        kind: "dp",
        rowLabels: ["Slot"],
        colLabels,
        table: [[...slots]],
        activeCell: [0, idx],
      },
      highlights: {},
      pointers: [],
      codeLine: 4,
      note: `Placed key ${k} into open slot ${idx} (home was ${start}).`,
      metrics: { comparisons: probes, swaps: 1 },
    };
  }
}

// ===================== KMP STRING MATCHING =====================
export const KMP_CODE: CodeLine[] = [
  { line: 1, text: "lps = computeLPS(pattern)" },
  { line: 2, text: "while i < len(text):" },
  { line: 3, text: "  if text[i] == pat[j]: i++, j++" },
  { line: 4, text: "  elif j > 0: j = lps[j - 1] // smart jump!" },
  { line: 5, text: "  else: i++" },
];

export function* kmpGenerator(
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
  const tLen = Math.max(7, Math.min(20, input?.length ?? 10));
  const text = parts.length >= 1 ? parts[0].slice(0, 20) : "ABABDABACDABABCABAB_X".slice(0, tLen);
  const pat = "ABABC";
  const lps = [0, 0, 1, 2, 0];
  let i = 0;
  let j = 0;
  let cmp = 0;

  while (i < text.length && j < pat.length) {
    cmp++;
    const match = text[i] === pat[j];
    const patRow: (string | null)[] = Array(text.length).fill(null);
    const offset = i - j;
    for (let k = 0; k < pat.length; k++) {
      if (offset + k >= 0 && offset + k < text.length) {
        patRow[offset + k] = pat[k];
      }
    }

    yield {
      data: {
        kind: "dp",
        rowLabels: ["Text", "Pattern"],
        colLabels: text.split("").map((_, idx) => `${idx}`),
        table: [text.split(""), patRow],
        activeCell: [1, i],
        dependencies: [[0, i]],
      },
      highlights: {},
      pointers: [],
      codeLine: match ? 3 : j > 0 ? 4 : 5,
      note: match
        ? `Match text[${i}] == pat[${j}] ('${text[i]}') -> advance both.`
        : j > 0
          ? `Mismatch '${text[i]}' != '${pat[j]}': jump j from ${j} to lps[${j - 1}] = ${lps[j - 1]} without backing up i!`
          : `Mismatch at j=0: advance i to ${i + 1}.`,
      detail: "KMP never moves the text pointer i backward, guaranteeing O(n + m) time.",
      metrics: { comparisons: cmp, swaps: 0 },
    };

    if (match) {
      i++;
      j++;
    } else if (j > 0) {
      j = lps[j - 1];
    } else {
      i++;
    }
  }
}

// ===================== RABIN-KARP ROLLING HASH =====================
export const RABIN_KARP_CODE: CodeLine[] = [
  { line: 1, text: "patHash = hash(pattern)" },
  { line: 2, text: "for each window s[i..i+m-1]:" },
  { line: 3, text: "  if winHash == patHash: verify characters" },
  { line: 4, text: "  winHash = rollHash(winHash, outChar, inChar)" },
];

export function* rabinKarpGenerator(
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
  const tLen = Math.max(6, Math.min(20, input?.length ?? 10));
  const text = parts.length >= 1 ? parts[0].slice(0, 20) : "ALGO_VERSE_DSA_LABS".slice(0, tLen);
  const pat = "VER";
  const hashOf = (s: string) =>
    s.split("").reduce((acc, ch) => acc + ch.charCodeAt(0) - 64, 0);
  const patHash = hashOf(pat);

  for (let i = 0; i <= text.length - pat.length; i++) {
    const win = text.slice(i, i + pat.length);
    const wHash = hashOf(win);
    const hit = wHash === patHash && win === pat;
    const winRow: (string | null)[] = Array(text.length).fill(null);
    for (let k = 0; k < pat.length; k++) winRow[i + k] = pat[k];

    yield {
      data: {
        kind: "dp",
        rowLabels: ["Text", "Window"],
        colLabels: text.split("").map((_, idx) => `${idx}`),
        table: [text.split(""), winRow],
        activeCell: [1, i],
        dependencies: [
          [0, i],
          [0, i + 1],
          [0, i + 2],
        ],
      },
      highlights: {},
      pointers: [],
      codeLine: hit ? 3 : 4,
      note: hit
        ? `Hash match (${wHash} == ${patHash}) & characters verified! Found "${pat}" at index ${i}.`
        : `Window "${win}" hash = ${wHash} != ${patHash} -> roll hash in O(1) to next window.`,
      detail: "Updating the rolling hash subtracts the outgoing char and adds the incoming char in O(1).",
      metrics: { comparisons: i + 1, swaps: 0 },
    };

    if (hit) return;
  }
}
