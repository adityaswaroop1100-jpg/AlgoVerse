"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Flame,
  Lightbulb,
  Minus,
  PlayCircle,
  Plus,
  Shuffle,
  Sparkles,
  Trophy,
  Video,
} from "lucide-react";
import {
  ALGORITHMS,
  getAlgorithmBySlug,
  type AlgorithmRecord,
} from "@/data/algorithms";
import { FIRST_TIMER_GUIDES } from "@/data/algorithmFirstTimer";
import { VISUALIZER_REGISTRY } from "@/engine/registry";
import { generatePresetInput, parseCustomArrayInput } from "@/engine/runner";
import type { InputPresetId, SnapshotData, StepSnapshot } from "@/engine/types";
import { ZONE_MAP } from "@/lib/zones";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/AppShell";
import { Tabs, type TabItem } from "@/components/shared/Tabs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { StepPlayer } from "@/components/visualizer/StepPlayer";
import { ArrayVisualizer } from "@/components/visualizer/ArrayVisualizer";
import { GraphVisualizer } from "@/components/visualizer/GraphVisualizer";
import { DPVisualizer } from "@/components/visualizer/DPVisualizer";

type DetailTab = "learn" | "code" | "prep" | "play";

const TABS: TabItem<DetailTab>[] = [
  { id: "learn", label: "Learn & Guide" },
  { id: "code", label: "Code & Complexity" },
  { id: "prep", label: "Exam & Placement" },
  { id: "play", label: "Practice Quiz", badge: "Quiz" },
];

const PRESETS: { id: InputPresetId; label: string }[] = [
  { id: "random", label: "Random" },
  { id: "reversed", label: "Reversed" },
  { id: "nearlySorted", label: "Nearly Sorted" },
  { id: "duplicates", label: "Duplicates" },
];

const INITIAL_ARRAY = [64, 28, 82, 19, 53, 37, 91, 44];

const STRING_INPUT_DEFAULTS: Record<string, { defaultVal: string; label: string; placeholder: string }> = {
  lcs: {
    defaultVal: "ACE, ABCDE",
    label: "Two strings (comma-separated)",
    placeholder: "e.g. ACEBDF, ABCDEF",
  },
  "edit-distance": {
    defaultVal: "CAT, CUT",
    label: "Two words (comma-separated)",
    placeholder: "e.g. HORSE, ROS",
  },
  kmp: {
    defaultVal: "ABABDABACD",
    label: "Search text",
    placeholder: "e.g. ABABDABACDABABC",
  },
  "rabin-karp": {
    defaultVal: "ALGO_VERSE",
    label: "Search text",
    placeholder: "e.g. ALGO_VERSE_DSA",
  },
  trie: {
    defaultVal: "ALG",
    label: "Word to insert",
    placeholder: "e.g. ALGO",
  },
};

const NUMERIC_CUSTOM_SLUGS = new Set([
  "bst-ops",
  "tree-traversals",
  "avl-rotations",
  "binary-heap",
  "lis",
  "hash-tables",
  "collision-handling",
  "subset-sum",
]);

function getVisualizerSizeConfig(
  slug: string,
  supportsArrayInput: boolean
): { min: number; max: number; defaultSize: number; label: string; supportsResize: boolean } {
  if (supportsArrayInput) {
    return { min: 3, max: 20, defaultSize: 8, label: "Elements", supportsResize: true };
  }
  switch (slug) {
    case "bfs":
    case "dfs":
    case "dijkstra":
    case "bellman-ford":
    case "prim":
    case "kruskal":
    case "topological-sort":
    case "a-star":
      return { min: 4, max: 12, defaultSize: 6, label: "Graph Nodes", supportsResize: true };
    case "floyd-warshall":
      return { min: 3, max: 6, defaultSize: 4, label: "Matrix Nodes", supportsResize: true };
    case "union-find":
      return { min: 4, max: 12, defaultSize: 7, label: "Elements", supportsResize: true };
    case "tree-traversals":
    case "bst-ops":
      return { min: 3, max: 15, defaultSize: 7, label: "Tree Nodes", supportsResize: true };
    case "avl-rotations":
      return { min: 3, max: 7, defaultSize: 3, label: "AVL Nodes", supportsResize: true };
    case "binary-heap":
      return { min: 4, max: 15, defaultSize: 6, label: "Heap Nodes", supportsResize: true };
    case "trie":
      return { min: 3, max: 10, defaultSize: 3, label: "Characters", supportsResize: true };
    case "fibonacci-dp":
      return { min: 4, max: 16, defaultSize: 7, label: "Terms (n)", supportsResize: true };
    case "knapsack-01":
    case "fractional-knapsack":
      return { min: 3, max: 6, defaultSize: 3, label: "Items", supportsResize: true };
    case "lcs":
    case "edit-distance":
      return { min: 3, max: 10, defaultSize: 3, label: "String Length", supportsResize: true };
    case "matrix-chain":
      return { min: 3, max: 5, defaultSize: 3, label: "Matrices", supportsResize: true };
    case "lis":
      return { min: 3, max: 16, defaultSize: 7, label: "Elements", supportsResize: true };
    case "coin-change":
      return { min: 4, max: 16, defaultSize: 6, label: "Target Amount", supportsResize: true };
    case "activity-selection":
      return { min: 3, max: 8, defaultSize: 5, label: "Activities", supportsResize: true };
    case "job-sequencing":
      return { min: 3, max: 6, defaultSize: 4, label: "Jobs", supportsResize: true };
    case "huffman-coding":
      return { min: 3, max: 6, defaultSize: 4, label: "Symbols", supportsResize: true };
    case "n-queens":
      return { min: 4, max: 6, defaultSize: 4, label: "Queens (N×N)", supportsResize: true };
    case "subset-sum":
      return { min: 3, max: 6, defaultSize: 4, label: "Numbers", supportsResize: true };
    case "sudoku-solver":
    case "rat-in-a-maze":
      return { min: 4, max: 6, defaultSize: 4, label: "Grid Size", supportsResize: true };
    case "hash-tables":
      return { min: 3, max: 16, defaultSize: 6, label: "Keys", supportsResize: true };
    case "collision-handling":
      return { min: 3, max: 12, defaultSize: 5, label: "Keys", supportsResize: true };
    case "kmp":
    case "rabin-karp":
      return { min: 6, max: 20, defaultSize: 10, label: "Text Length", supportsResize: true };
    default:
      return { min: 4, max: 12, defaultSize: 6, label: "Elements", supportsResize: true };
  }
}

export function AlgorithmDetailView({ algo }: { algo: AlgorithmRecord }) {
  const zone = ZONE_MAP[algo.family];
  const {
    setLastVisited,
    setAlgorithmStatus,
    toggleAlgorithmDone,
    algorithmStatus,
    addXp,
    bookmarks,
    toggleBookmark,
    preferredCodeLang,
    setPreferredCodeLang,
  } = useAppStore();

  const [activeTab, setActiveTab] = React.useState<DetailTab>("learn");
  const codeLang = preferredCodeLang;
  const setCodeLang = setPreferredCodeLang;
  const [copied, setCopied] = React.useState(false);
  const [showVideoEmbed, setShowVideoEmbed] = React.useState(false);
  const firstTimer = FIRST_TIMER_GUIDES[algo.slug];

  const binding =
    VISUALIZER_REGISTRY[algo.slug] ?? VISUALIZER_REGISTRY["bubble-sort"];
  const sizeConfig = React.useMemo(
    () => getVisualizerSizeConfig(algo.slug, binding.supportsArrayInput),
    [algo.slug, binding.supportsArrayInput]
  );

  const [arrayInput, setArrayInput] = React.useState<number[]>(() =>
    generatePresetInput("random", sizeConfig.defaultSize).length === 8 && binding.supportsArrayInput
      ? INITIAL_ARRAY
      : INITIAL_ARRAY.slice(0, sizeConfig.defaultSize).length === sizeConfig.defaultSize
        ? INITIAL_ARRAY.slice(0, sizeConfig.defaultSize)
        : generatePresetInput("random", sizeConfig.defaultSize)
  );
  const [activePreset, setActivePreset] = React.useState<InputPresetId>("random");
  const [customText, setCustomText] = React.useState(() =>
    (binding.supportsArrayInput
      ? INITIAL_ARRAY
      : generatePresetInput("random", sizeConfig.defaultSize)
    ).join(", ")
  );
  const stringMeta = STRING_INPUT_DEFAULTS[algo.slug];
  const [customStringInput, setCustomStringInput] = React.useState<string>(
    stringMeta?.defaultVal ?? ""
  );
  const [inputError, setInputError] = React.useState<string | null>(null);
  const [sampleN, setSampleN] = React.useState(32);

  const [openAnswers, setOpenAnswers] = React.useState<Record<number, boolean>>(
    {}
  );
  const [placementPicked, setPlacementPicked] = React.useState<
    Record<number, number>
  >({});
  const [quizAnswers, setQuizAnswers] = React.useState<Record<number, number>>(
    {}
  );
  const [quizRewarded, setQuizRewarded] = React.useState(false);

  const tabsRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setLastVisited(algo.slug, algo.name);
  }, [algo.slug, algo.name, setLastVisited]);

  const currentIdx = ALGORITHMS.findIndex((a) => a.slug === algo.slug);
  const prevAlgo =
    currentIdx > 0
      ? ALGORITHMS[currentIdx - 1]
      : ALGORITHMS[ALGORITHMS.length - 1];
  const nextAlgo =
    currentIdx >= 0 && currentIdx < ALGORITHMS.length - 1
      ? ALGORITHMS[currentIdx + 1]
      : ALGORITHMS[0];

  const isBookmarked = bookmarks.includes(algo.slug);
  const isDone = algorithmStatus[algo.slug] === "mastered";

  const handlePreset = (preset: InputPresetId) => {
    setActivePreset(preset);
    const next = generatePresetInput(preset, arrayInput.length);
    setArrayInput(next);
    setCustomText(next.join(", "));
    setInputError(null);
  };

  const handleResizeArray = (targetSize: number) => {
    const clamped = Math.max(sizeConfig.min, Math.min(sizeConfig.max, targetSize));
    if (clamped === arrayInput.length) return;
    let next: number[];
    if (clamped < arrayInput.length) {
      next = arrayInput.slice(0, clamped);
    } else {
      const extra = generatePresetInput(activePreset, clamped);
      next = [
        ...arrayInput,
        ...extra.slice(arrayInput.length),
      ].slice(0, clamped);
    }
    setArrayInput(next);
    setCustomText(next.join(", "));
    setInputError(null);
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const { values, error } = parseCustomArrayInput(customText);
    if (error) {
      setInputError(error);
      return;
    }
    setInputError(null);
    setArrayInput(values);
  };

  const handleApplyCustomString = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customStringInput.trim();
    if (!trimmed) {
      setInputError("Enter text or comma-separated strings first.");
      return;
    }
    if ((algo.slug === "lcs" || algo.slug === "edit-distance") && trimmed.split(",").filter((s) => s.trim()).length < 2) {
      setInputError("Enter two strings separated by a comma (e.g. ACE, ABCDE).");
      return;
    }
    setInputError(null);
    const tagged = Object.assign([...arrayInput], { customText: trimmed });
    setArrayInput(tagged);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(algo.code[codeLang]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleJumpToQuiz = () => {
    setActiveTab("play");
    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const quizQuestions = algo.placementQuestions;
  const quizCorrectCount = quizQuestions.filter(
    (q, idx) => quizAnswers[idx] === q.correctIndex
  ).length;

  React.useEffect(() => {
    if (
      !quizRewarded &&
      quizQuestions.length > 0 &&
      quizCorrectCount === quizQuestions.length
    ) {
      setQuizRewarded(true);
      setAlgorithmStatus(algo.slug, "mastered");
      addXp(25, `Mastered ${algo.name} quiz`, "algorithm");
    }
  }, [
    quizCorrectCount,
    quizQuestions.length,
    quizRewarded,
    algo.slug,
    algo.name,
    setAlgorithmStatus,
    addXp,
  ]);

  const relatedAlgos = algo.relatedSlugs
    .map((s) => getAlgorithmBySlug(s))
    .filter((a): a is AlgorithmRecord => Boolean(a));

  const renderSnapshotVisual = React.useCallback(
    (snapshot: StepSnapshot<SnapshotData>) => {
      if (snapshot.data.kind === "graph") {
        return (
          <GraphVisualizer
            data={snapshot.data}
            highlights={snapshot.highlights}
            accentColor={zone.accent}
          />
        );
      }
      if (snapshot.data.kind === "dp") {
        return <DPVisualizer data={snapshot.data} />;
      }
      return (
        <ArrayVisualizer
          data={snapshot.data}
          highlights={snapshot.highlights}
          pointers={snapshot.pointers}
          accentColor={zone.accent}
        />
      );
    },
    [zone.accent]
  );

  const handleAnimationComplete = React.useCallback(() => {
    addXp(25, `Completed ${algo.name} animation`, "algorithm");
  }, [addXp, algo.name]);

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-7 px-4 py-8 pb-24 sm:px-6">
      {/* Top Studio Header Card */}
      <div>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Algorithms", href: "/algorithms" },
            { label: algo.name },
          ]}
        />

        <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-5 sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-85"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, var(--accent-primary) 35%, var(--accent-cyan) 70%, transparent 100%)",
            }}
          />

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
            <div className="flex max-w-2xl flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold"
                  style={{
                    backgroundColor: zone.accentSoft,
                    borderColor: `${zone.accent}44`,
                    color: zone.accent,
                  }}
                >
                  {zone.name}
                </span>
                <Badge tone="neutral">{algo.difficulty}</Badge>
                <span
                  className="inline-flex items-center gap-0.5 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2.5 py-0.5 text-xs font-semibold text-[#FBBF24]"
                  title={`Exam frequency: ${algo.examFrequency}/5`}
                >
                  {Array.from({ length: algo.examFrequency }).map((_, i) => (
                    <Flame key={i} className="h-3 w-3 fill-current" />
                  ))}
                  <span className="ml-1">Exam Freq</span>
                </span>
              </div>

              <h1 className="font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {algo.name}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {firstTimer?.plainEnglish ?? algo.intuition}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
                <Badge tone="cyan">Best: {algo.timeBest}</Badge>
                <Badge tone="violet">Avg: {algo.timeAvg}</Badge>
                <Badge tone="pink">Worst: {algo.timeWorst}</Badge>
                <Badge tone="lime">Space: {algo.space}</Badge>
                {algo.stable !== undefined && (
                  <Badge tone="neutral">
                    Stable: {algo.stable ? "Yes" : "No"}
                  </Badge>
                )}
              </div>
            </div>

            {/* Mark Done + Bookmark + Prev / Next Navigation */}
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Button
                variant={isDone ? "secondary" : "primary"}
                size="sm"
                onClick={() => toggleAlgorithmDone(algo.slug, algo.name)}
                aria-pressed={isDone}
              >
                <CheckCircle2
                  className={cn(
                    "h-3.5 w-3.5",
                    isDone && "text-[var(--accent-lime)]"
                  )}
                />
                <span>{isDone ? "Completed" : "Mark Done"}</span>
              </Button>
              <Button
                variant={isBookmarked ? "primary" : "secondary"}
                size="sm"
                onClick={() => toggleBookmark(algo.slug)}
                aria-pressed={isBookmarked}
              >
                <Bookmark
                  className={cn("h-3.5 w-3.5", isBookmarked && "fill-current")}
                />
                <span>{isBookmarked ? "Saved" : "Bookmark"}</span>
              </Button>
              <Link href={`/algorithms/${prevAlgo.slug}`}>
                <Button variant="secondary" size="sm">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{prevAlgo.name}</span>
                </Button>
              </Link>
              <Link href={`/algorithms/${nextAlgo.slug}`}>
                <Button variant="secondary" size="sm">
                  <span className="hidden sm:inline">{nextAlgo.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Live Interactive Visualizer + Studio Sidebar (Front & Center) */}
      <section className="grid gap-5 xl:grid-cols-[1fr_310px]">
        <div className="min-w-0">
          <StepPlayer
            title={algo.name}
            generator={binding.generator}
            input={arrayInput}
            codeLines={binding.codeLines}
            accentColor={zone.accent}
            renderVisual={renderSnapshotVisual}
            onComplete={handleAnimationComplete}
          />
        </div>

        {/* Right Studio Sidebar: 3-Step Rule + Interactive Input / Clues */}
        <div className="flex flex-col gap-5">
          {/* How It Works in 3 Steps — visible right beside the animation */}
          <GlassCard className="rounded-[22px] p-5">
            <div className="mb-3 flex items-center gap-2 text-[var(--accent-cyan)]">
              <Lightbulb className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                How It Works in 3 Steps
              </span>
            </div>
            <ol className="space-y-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
              {algo.coreSteps.map((stepText, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--accent-cyan)]/35 bg-[var(--accent-cyan)]/14 font-mono text-[11px] font-bold text-[var(--accent-cyan)]">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">
                    {stepText.split(/(`[^`]+`)/g).map((part, pIdx) =>
                      part.startsWith("`") && part.endsWith("`") ? (
                        <code
                          key={pIdx}
                          className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--accent-cyan)]"
                        >
                          {part.slice(1, -1)}
                        </code>
                      ) : (
                        <React.Fragment key={pIdx}>{part}</React.Fragment>
                      )
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </GlassCard>

          <GlassCard className="flex flex-1 flex-col justify-between gap-4 rounded-[22px] p-5">
            {sizeConfig.supportsResize && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    {sizeConfig.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleResizeArray(arrayInput.length - 1)}
                      disabled={arrayInput.length <= sizeConfig.min}
                      aria-label="Decrease number of elements"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[44px] text-center font-mono text-xs font-bold text-[var(--accent-cyan)]">
                      n = {arrayInput.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleResizeArray(arrayInput.length + 1)}
                      disabled={arrayInput.length >= sizeConfig.max}
                      aria-label="Increase number of elements"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={sizeConfig.min}
                  max={sizeConfig.max}
                  step={1}
                  value={arrayInput.length}
                  onChange={(e) => handleResizeArray(Number(e.target.value))}
                  aria-label="Number of elements"
                  className="algoverse-slider w-full"
                />
                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                  Visual &amp; explanations update live as you change {sizeConfig.label.toLowerCase()}.
                </p>
              </div>
            )}

            {binding.supportsArrayInput ? (
              <div className="flex flex-col gap-4">
                <div>
                  <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                    Try Your Own Input
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    Pick a preset or enter custom numbers.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {PRESETS.map((p) => (
                    <Button
                      key={p.id}
                      variant="secondary"
                      size="sm"
                      onClick={() => handlePreset(p.id)}
                      className="justify-start"
                    >
                      {p.id === "random" && (
                        <Shuffle className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                      )}
                      <span>{p.label}</span>
                    </Button>
                  ))}
                </div>

                <form onSubmit={handleApplyCustom} className="flex flex-col gap-2">
                  <label
                    htmlFor="algo-custom-array"
                    className="text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    Custom numbers
                  </label>
                  <input
                    id="algo-custom-array"
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    className="h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/80 px-3 font-mono text-xs text-[var(--text-primary)]"
                  />
                  {inputError && (
                    <p className="text-xs text-[#FB7185]">{inputError}</p>
                  )}
                  <Button type="submit" variant="primary" size="sm">
                    Apply Input
                  </Button>
                </form>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {stringMeta ? (
                  <form onSubmit={handleApplyCustomString} className="flex flex-col gap-2">
                    <label
                      htmlFor="algo-custom-strings"
                      className="text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {stringMeta.label}
                    </label>
                    <input
                      id="algo-custom-strings"
                      type="text"
                      value={customStringInput}
                      onChange={(e) => setCustomStringInput(e.target.value)}
                      placeholder={stringMeta.placeholder}
                      className="h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/80 px-3 font-mono text-xs text-[var(--text-primary)]"
                    />
                    {inputError && (
                      <p className="text-xs text-[#FB7185]">{inputError}</p>
                    )}
                    <Button type="submit" variant="primary" size="sm">
                      Apply Custom Data
                    </Button>
                  </form>
                ) : NUMERIC_CUSTOM_SLUGS.has(algo.slug) ? (
                  <form onSubmit={handleApplyCustom} className="flex flex-col gap-2">
                    <label
                      htmlFor="algo-custom-array"
                      className="text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      Enter your own numbers
                    </label>
                    <input
                      id="algo-custom-array"
                      type="text"
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="e.g. 80, 55, 65, 95, 42, 70"
                      className="h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/80 px-3 font-mono text-xs text-[var(--text-primary)]"
                    />
                    {inputError && (
                      <p className="text-xs text-[#FB7185]">{inputError}</p>
                    )}
                    <Button type="submit" variant="primary" size="sm">
                      Apply Custom Data
                    </Button>
                  </form>
                ) : null}

                <div>
                  <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                    Recognition Clues
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    Spot these words in an exam or placement question to think of{" "}
                    {algo.name}:
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {algo.clueWords.map((clue) => (
                    <Badge key={clue} tone="cyan">
                      {clue}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      </section>

      {/* 4 Streamlined Learning Tabs */}
      <section ref={tabsRef} className="flex flex-col gap-5">
        <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

        {/* TAB 1: Learn & Guide (Intuition + Tiny Dry Run + Video Lecture + Related) */}
        {activeTab === "learn" && (
          <div className="flex flex-col gap-5">
            {firstTimer ? (
              <div className="grid gap-5 lg:grid-cols-3">
                <GlassCard className="rounded-[22px] p-6 lg:col-span-2">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#A3E635]">
                      <Sparkles className="h-5 w-5" />
                      <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                        Seeing This for the First Time? Start Here
                      </h3>
                    </div>
                    <Badge className="border-[#A3E635]/35 bg-[#A3E635]/12 text-[#A3E635]">
                      Beginner Friendly
                    </Badge>
                  </div>

                  <p className="text-[16px] font-medium leading-[1.68] text-[var(--text-primary)] sm:text-[17px]">
                    {firstTimer.plainEnglish}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                    <strong className="font-semibold text-[var(--text-primary)]">
                      Picture it:{" "}
                    </strong>
                    {firstTimer.mentalPicture}
                  </p>

                  <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-4 sm:p-5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                      Step-by-Step on Tiny Numbers
                    </span>
                    <ol className="mt-2.5 space-y-2 font-mono text-[13px] leading-[1.72] text-[var(--text-primary)] sm:text-[13.5px]">
                      {firstTimer.tinyDryRun.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-bold text-[var(--accent-cyan)]">{i + 1}.</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#22D3EE]/25 bg-[#22D3EE]/8 p-4 text-[13.5px] leading-[1.62] text-[var(--text-secondary)]">
                      <span className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                        Why Not Brute Force?
                      </span>
                      {firstTimer.whyNotBruteForce}
                    </div>
                    <div className="rounded-xl border border-[#FB7185]/25 bg-[#FB7185]/8 p-4 text-[13.5px] leading-[1.62] text-[var(--text-secondary)]">
                      <span className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FB7185]">
                        #1 Beginner Mistake
                      </span>
                      {firstTimer.beginnerMistake}
                    </div>
                  </div>
                </GlassCard>

                <div className="flex flex-col gap-5">
                  <GlassCard className="flex flex-col justify-between rounded-[22px] p-6">
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-[#FB7185]">
                        <Video className="h-5 w-5" />
                        <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                          Video Lecture
                        </h3>
                      </div>
                      <p className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
                        {firstTimer.lecture.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        Channel: {firstTimer.lecture.channel}
                      </p>

                      {firstTimer.lecture.youtubeId && showVideoEmbed && (
                        <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black">
                          <div className="aspect-video w-full">
                            <iframe
                              className="h-full w-full"
                              src={`https://www.youtube-nocookie.com/embed/${firstTimer.lecture.youtubeId}`}
                              title={firstTimer.lecture.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex flex-col gap-2">
                      {firstTimer.lecture.youtubeId && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setShowVideoEmbed((v) => !v)}
                          className="w-full justify-center"
                        >
                          <PlayCircle className="h-4 w-4" />
                          {showVideoEmbed ? "Hide Video Player" : "Watch Lecture Here"}
                        </Button>
                      )}
                      <a
                        href={firstTimer.lecture.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {firstTimer.lecture.youtubeId
                          ? "Open Video on YouTube"
                          : "Find Top Lectures on YouTube"}
                      </a>
                      {firstTimer.lecture.playlistUrl && (
                        <a
                          href={firstTimer.lecture.playlistUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)]/70 px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                        >
                          <ExternalLink className="h-3 w-3" />
                          {firstTimer.lecture.playlistTitle ?? "Full Playlist"}
                        </a>
                      )}
                    </div>
                  </GlassCard>

                  <GlassCard className="rounded-[22px] p-6">
                    <div className="mb-3 flex items-center gap-2 text-[#FBBF24]">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Real-World Analogy
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {algo.analogy}
                    </p>
                  </GlassCard>

                  {relatedAlgos.length > 0 && (
                    <GlassCard className="rounded-[22px] p-6">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Related Algorithms
                      </span>
                      <div className="mt-3 flex flex-col gap-2">
                        {relatedAlgos.map((rel) => (
                          <Link
                            key={rel.slug}
                            href={`/algorithms/${rel.slug}`}
                            className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)]"
                          >
                            <span>{rel.name}</span>
                            <span className="font-mono text-[var(--accent-cyan)]">
                              {rel.timeAvg} →
                            </span>
                          </Link>
                        ))}
                      </div>
                    </GlassCard>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                <GlassCard className="rounded-[22px] p-6">
                  <div className="mb-3 flex items-center gap-2 text-[#22D3EE]">
                    <Lightbulb className="h-5 w-5" />
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      60-Second Mental Model
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {algo.intuition}
                  </p>
                </GlassCard>
                <GlassCard className="rounded-[22px] p-6">
                  <div className="mb-3 flex items-center gap-2 text-[#FBBF24]">
                    <Sparkles className="h-5 w-5" />
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      Real-World Analogy
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {algo.analogy}
                  </p>
                </GlassCard>
              </div>
            )}

            {/* Easy-to-Learn 10-Second Summary Card */}
            <GlassCard className="rounded-[22px] p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[var(--accent-primary)]">
                  <Lightbulb className="h-4.5 w-4.5" />
                  <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                    Quick Summary — Remember {algo.name} in 10 Seconds
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                  Avg {algo.timeAvg} · Space {algo.space}
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                    One-Line Rule
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-[13px]">
                    {algo.tagline}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#34D399]">
                    Use It When
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {algo.whenToUse[0]}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FB7185]">
                    Watch Out For
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {algo.avoidWhen[0] ?? algo.commonTrap}
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        )}

        {/* TAB 2: Code & Complexity */}
        {activeTab === "code" && (
          <div className="flex flex-col gap-5">
            <GlassCard className="overflow-hidden rounded-[22px] p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                <div>
                  <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                    Complete Runnable Implementation
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Full working code with sample input &amp; output — ready to copy and run in Python, C++, or Java.
                  </p>
                </div>
              </div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(["python", "cpp", "java"] as const).map((lang) => (
                    <Button
                      key={lang}
                      variant={codeLang === lang ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => setCodeLang(lang)}
                    >
                      {lang === "cpp"
                        ? "C++"
                        : lang === "java"
                          ? "Java"
                          : "Python"}
                    </Button>
                  ))}
                </div>
                <Button variant="ghost" size="sm" onClick={handleCopyCode}>
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A3E635]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy code</span>
                    </>
                  )}
                </Button>
              </div>
              <pre className="overflow-x-auto rounded-2xl bg-[var(--code-bg)] p-5 font-mono text-xs leading-6 text-slate-100 sm:text-sm">
                <code>{algo.code[codeLang]}</code>
              </pre>
            </GlassCard>

            <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <ComplexityCard label="Best Case" value={algo.timeBest} color="#A3E635" />
                  <ComplexityCard label="Average Case" value={algo.timeAvg} color="#22D3EE" />
                  <ComplexityCard label="Worst Case" value={algo.timeWorst} color="#FB7185" />
                  <ComplexityCard label="Aux. Space" value={algo.space} color="#E07A2F" />
                </div>
                <GlassCard className="rounded-[20px] p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Derivation / Why This Bound?
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {algo.recurrenceOrProof}
                  </p>
                </GlassCard>
              </div>

              <GlassCard className="flex flex-col gap-4 rounded-[22px] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                    Operation Growth Simulator
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                    n = {sampleN}
                  </span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={256}
                  step={8}
                  value={sampleN}
                  onChange={(e) => setSampleN(Number(e.target.value))}
                  aria-label="Input size n"
                  className="algoverse-slider w-full"
                />
                <div className="space-y-2.5 text-xs">
                  <GrowthBar label="O(log n)" ops={Math.round(Math.log2(sampleN))} maxOps={sampleN * sampleN} color="#A3E635" />
                  <GrowthBar label="O(n)" ops={sampleN} maxOps={sampleN * sampleN} color="#22D3EE" />
                  <GrowthBar label="O(n log n)" ops={Math.round(sampleN * Math.log2(sampleN))} maxOps={sampleN * sampleN} color="#E07A2F" />
                  <GrowthBar label="O(n²)" ops={sampleN * sampleN} maxOps={sampleN * sampleN} color="#FB7185" />
                </div>
              </GlassCard>
            </div>
          </div>
        )}

        {/* TAB 3: Exam & Placement (When to Use + Viva Q&A + Company Questions) */}
        {activeTab === "prep" && (
          <div className="flex flex-col gap-6">
            <div className="grid gap-5 md:grid-cols-2">
              <GlassCard className="flex flex-col gap-5 rounded-[22px] p-6">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#A3E635]">
                    Use {algo.name} when
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-secondary)]">
                    {algo.whenToUse.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A3E635]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Clue Words in Problem Statements
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {algo.clueWords.map((c) => (
                      <Badge key={c} tone="cyan">
                        {c}
                      </Badge>
                    ))}
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="flex flex-col gap-5 rounded-[22px] p-6">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#FB7185]">
                    Avoid when &amp; vs Alternatives
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                    {algo.avoidWhen.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#FBBF24]/35 bg-[#FBBF24]/10 p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#FBBF24]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>Classic Exam / Interview Trap</span>
                  </div>
                  {algo.commonTrap}
                </div>

                <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  {algo.vsAlternatives.map((alt, i) => (
                    <div
                      key={i}
                      className="text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      <strong className="text-[var(--text-primary)]">
                        vs {alt.other}:{" "}
                      </strong>
                      {alt.difference}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {algo.examQuestions.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                  Exam &amp; Viva Questions
                </h3>
                <div className="flex flex-col gap-3">
                  {algo.examQuestions.map((q, idx) => {
                    const revealed = !!openAnswers[idx];
                    return (
                      <GlassCard key={idx} className="rounded-[22px] p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge tone="violet">{q.type}</Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setOpenAnswers((prev) => ({
                                ...prev,
                                [idx]: !prev[idx],
                              }))
                            }
                          >
                            {revealed ? "Hide Answer" : "Reveal Model Answer"}
                          </Button>
                        </div>
                        <p className="mt-3 font-heading text-base font-semibold text-[var(--text-primary)]">
                          {q.prompt}
                        </p>
                        {revealed && (
                          <div className="mt-4 rounded-xl border border-[#A3E635]/35 bg-[#A3E635]/10 p-4 text-sm text-[var(--text-primary)]">
                            {q.answer}
                          </div>
                        )}
                      </GlassCard>
                    );
                  })}
                </div>
              </div>
            )}

            {algo.placementQuestions.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                  Company Placement Practice
                </h3>
                <div className="flex flex-col gap-3">
                  {algo.placementQuestions.map((pq, qIdx) => {
                    const picked = placementPicked[qIdx];
                    return (
                      <GlassCard key={qIdx} className="rounded-[22px] p-5">
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {pq.companies.map((c) => (
                            <Badge key={c} tone="cyan">
                              {c}
                            </Badge>
                          ))}
                        </div>
                        <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                          {pq.question}
                        </p>
                        <div className="mt-4 grid gap-2 sm:grid-cols-2">
                          {pq.options.map((opt, oIdx) => {
                            const isSelected = picked === oIdx;
                            const isCorrect = oIdx === pq.correctIndex;
                            const showResult = picked !== undefined;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() =>
                                  setPlacementPicked((prev) => ({
                                    ...prev,
                                    [qIdx]: oIdx,
                                  }))
                                }
                                className={cn(
                                  "rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer",
                                  showResult && isCorrect
                                    ? "border-[#A3E635]/70 bg-[#A3E635]/15 text-[var(--text-primary)]"
                                    : showResult && isSelected && !isCorrect
                                      ? "border-[#FB7185]/70 bg-[#FB7185]/15 text-[var(--text-primary)]"
                                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                                )}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {picked !== undefined && (
                          <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                            <strong className="text-[var(--text-primary)]">
                              Explanation:{" "}
                            </strong>
                            {pq.explanation}
                          </p>
                        )}
                      </GlassCard>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 7: Play (Multi-Question Mastery Quiz) */}
        {activeTab === "play" && (
          <GlassCard elevated className="flex flex-col gap-6 rounded-[24px] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-[#FBBF24]" />
                <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                  {algo.name} Mastery Check
                </h3>
              </div>
              <Badge tone={quizRewarded ? "lime" : "violet"}>
                {quizRewarded
                  ? "Mastered · +25 XP"
                  : `Score ${quizCorrectCount} / ${quizQuestions.length}`}
              </Badge>
            </div>

            <div className="flex flex-col gap-5">
              {quizQuestions.map((q, qIdx) => {
                const picked = quizAnswers[qIdx];
                return (
                  <div
                    key={qIdx}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 p-5"
                  >
                    <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                      Q{qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isRight = oIdx === q.correctIndex;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({
                                ...prev,
                                [qIdx]: oIdx,
                              }))
                            }
                            className={cn(
                              "rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer",
                              picked !== undefined && isRight
                                ? "border-[#A3E635] bg-[#A3E635]/15 text-[var(--text-primary)]"
                                : isPicked && !isRight
                                  ? "border-[#FB7185] bg-[#FB7185]/15 text-[var(--text-primary)]"
                                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]"
                            )}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked !== undefined && (
                      <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </GlassCard>
        )}
      </section>

      {/* Sticky Bottom Action Bar (sits cleanly above mobile bottom tab bar) */}
      <div className="fixed inset-x-0 bottom-[58px] z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] backdrop-blur-xl md:bottom-0">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <Button variant="secondary" size="sm" onClick={handleJumpToQuiz}>
            <Trophy className="h-4 w-4 text-[#FBBF24]" />
            <span>Take the quiz</span>
          </Button>
          <Link href={`/algorithms/${nextAlgo.slug}`}>
            <Button variant="primary" size="sm">
              <span>Next: {nextAlgo.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ComplexityCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <GlassCard className="flex flex-col justify-between gap-2 rounded-[20px] p-5">
      <span className="text-xs font-medium text-[var(--text-muted)]">
        {label}
      </span>
      <span className="font-mono text-xl font-bold" style={{ color }}>
        {value}
      </span>
    </GlassCard>
  );
}

function GrowthBar({
  label,
  ops,
  maxOps,
  color,
}: {
  label: string;
  ops: number;
  maxOps: number;
  color: string;
}) {
  const pct = Math.max(4, Math.min(100, Math.round((ops / maxOps) * 100)));
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between font-mono">
        <span className="text-[var(--text-secondary)]">{label}</span>
        <span className="font-semibold text-[var(--text-primary)]">
          {ops.toLocaleString()} ops
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
