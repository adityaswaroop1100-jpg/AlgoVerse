export type HighlightKind =
  | "compare"
  | "swap"
  | "sorted"
  | "pivot"
  | "active"
  | "found"
  | "eliminated"
  | "visited"
  | "frontier"
  | "path";

export interface ArrayItem {
  id: string;
  value: number;
}

export interface Pointer {
  label: string;
  index: number;
  tone?: "violet" | "cyan" | "lime" | "amber" | "pink";
}

export interface StepMetrics {
  comparisons: number;
  swaps: number;
  writes?: number;
  visits?: number;
}

export interface ArraySnapshotData {
  kind: "array";
  items: ArrayItem[];
  /** Indices currently arcing/swapping past each other */
  swappingPair?: [number, number];
}

export interface GraphNodeData {
  id: string;
  label: string;
  x: number;
  y: number;
  distance?: number | string;
}

export interface GraphEdgeData {
  from: string;
  to: string;
  weight?: number;
  directed?: boolean;
  state?: "idle" | "active" | "visited" | "path";
}

export interface GraphSnapshotData {
  kind: "graph";
  nodes: GraphNodeData[];
  edges: GraphEdgeData[];
  structureName?: "Queue" | "Stack" | "Priority Queue";
  structureItems?: string[];
}

export interface DPSnapshotData {
  kind: "dp";
  rowLabels: string[];
  colLabels: string[];
  table: (number | string | null)[][];
  activeCell?: [number, number];
  dependencies?: [number, number][];
}

export type SnapshotData =
  | ArraySnapshotData
  | GraphSnapshotData
  | DPSnapshotData;

/**
 * Core snapshot contract yielded by every AlgoVerse algorithm generator.
 * Matches: yield { data, highlights, pointers, codeLine, note }
 */
export interface StepSnapshot<TData extends SnapshotData = SnapshotData> {
  data: TData;
  highlights: Record<number | string, HighlightKind>;
  pointers: Pointer[];
  /** 1-indexed line in the reference pseudocode/code view */
  codeLine: number;
  /** Concise live narration shown in the player HUD */
  note: string;
  /** Deeper intuition shown when the user opens "Explain this step" */
  detail?: string;
  metrics: StepMetrics;
}

export type AlgorithmGenerator<
  TInput = number[],
  TData extends SnapshotData = SnapshotData,
> = (input: TInput) => Generator<StepSnapshot<TData>, void, unknown>;

export type InputPresetId =
  | "random"
  | "sorted"
  | "reversed"
  | "nearlySorted"
  | "duplicates";

export interface CodeLine {
  line: number;
  text: string;
}
