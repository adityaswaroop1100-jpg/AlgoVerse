"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  GraduationCap,
  Lightbulb,
  Minus,
  PlayCircle,
  Plus,
  Shuffle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { getAlgorithmBySlug } from "@/data/algorithms";
import { PATTERN_CHEAT_SHEET } from "@/data/patterns";
import { getScenarioCode, resolveScenarioAlgoSlug } from "@/data/scenarioCode";
import { VISUALIZER_REGISTRY } from "@/engine/registry";
import { generatePresetInput } from "@/engine/runner";
import type { SnapshotData, StepSnapshot } from "@/engine/types";
import { StepPlayer } from "@/components/visualizer/StepPlayer";
import { ArrayVisualizer } from "@/components/visualizer/ArrayVisualizer";
import { GraphVisualizer } from "@/components/visualizer/GraphVisualizer";
import { DPVisualizer } from "@/components/visualizer/DPVisualizer";
import {
  buildProblemBreakdown,
  decodeScenarioClues,
  highlightStoryClues,
  parseTwist,
} from "@/data/scenarioInsights";
import { SCENARIO_GROUP_MAP } from "@/data/scenarioGroups";
import { SCENARIOS, type ScenarioItem } from "@/data/scenarios";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

const FIVE_STEPS = [
  { id: 0, label: "Read" },
  { id: 1, label: "Clues" },
  { id: 2, label: "Shortlist" },
  { id: 3, label: "Solve & Code" },
  { id: 4, label: "Twist" },
] as const;

const TEACH_RAIL = [
  { id: 0, label: "1. Hook", mins: "2 min" },
  { id: 1, label: "2. Brute force", mins: "3 min" },
  { id: 2, label: "3. Bottleneck", mins: "2 min" },
  { id: 3, label: "4. Insight", mins: "4 min" },
  { id: 4, label: "5. Dry run", mins: "4 min" },
  { id: 5, label: "6. Code & cost", mins: "2 min" },
  { id: 6, label: "7. Twist", mins: "2 min" },
  { id: 7, label: "8. Recall", mins: "1 min" },
] as const;

interface ShortlistOption {
  label: string;
  isCorrect: boolean;
  reason: string;
}

function buildShortlist(scenario: ScenarioItem): ShortlistOption[] {
  const distractors: ShortlistOption[] = [];
  const techLower = scenario.technique.toLowerCase();

  for (const row of PATTERN_CHEAT_SHEET) {
    if (distractors.length >= 2) break;
    const candidateLower = row.technique.toLowerCase();
    if (
      candidateLower !== techLower &&
      !techLower.includes(candidateLower.split(" ")[0]) &&
      !candidateLower.includes(techLower.split(" ")[0])
    ) {
      // Deterministic selection seeded by scenario.id so options don't jump on re-render
      if ((row.id.length + scenario.id) % 3 === 0) {
        distractors.push({
          label: row.technique,
          isCorrect: false,
          reason: `Usually fits "${row.clue}", which does not match this scenario's core clues (${scenario.clues.join(", ")}).`,
        });
      }
    }
  }

  // Fallback distractors if modulo didn't pick 2
  for (const row of PATTERN_CHEAT_SHEET) {
    if (distractors.length >= 2) break;
    if (
      row.technique.toLowerCase() !== techLower &&
      !distractors.some((d) => d.label === row.technique)
    ) {
      distractors.push({
        label: row.technique,
        isCorrect: false,
        reason: `Better suited for "${row.clue}" rather than ${scenario.technique}.`,
      });
    }
  }

  const options: ShortlistOption[] = [
    ...distractors,
    {
      label: scenario.technique,
      isCorrect: true,
      reason: `Matches the clues (${scenario.clues.join(", ")}) and achieves ${scenario.cost}.`,
    },
  ];

  // Deterministic rotation so the correct answer isn't always last
  const shift = scenario.id % options.length;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

export function ScenarioPlayer({ scenario }: { scenario: ScenarioItem }) {
  const router = useRouter();
  const group = SCENARIO_GROUP_MAP[scenario.group];
  const {
    solvedScenarios,
    markScenarioSolved,
    preferredCodeLang,
    setPreferredCodeLang,
  } = useAppStore();

  const [mode, setMode] = React.useState<"solve" | "teach">("solve");
  const [step, setStep] = React.useState(0);
  const [teachStep, setTeachStep] = React.useState(0);
  const [tappedClues, setTappedClues] = React.useState<string[]>([]);
  const [pickedShortlist, setPickedShortlist] = React.useState<string[]>([]);
  const [revealedStepsCount, setRevealedStepsCount] = React.useState(1);
  const [twistRevealed, setTwistRevealed] = React.useState(false);
  const [hintLevel, setHintLevel] = React.useState<0 | 1 | 2 | 3>(0);
  const [copied, setCopied] = React.useState(false);

  // Reset local interactive state when navigating to another scenario
  React.useEffect(() => {
    setStep(0);
    setTeachStep(0);
    setTappedClues([]);
    setPickedShortlist([]);
    setRevealedStepsCount(1);
    setTwistRevealed(false);
    setHintLevel(0);
  }, [scenario.id]);

  const shortlist = React.useMemo(() => buildShortlist(scenario), [scenario]);
  const codeBundle = React.useMemo(() => getScenarioCode(scenario), [scenario]);
  const matchedAlgoSlug = React.useMemo(
    () => resolveScenarioAlgoSlug(scenario),
    [scenario]
  );
  const vizBinding =
    VISUALIZER_REGISTRY[matchedAlgoSlug] ?? VISUALIZER_REGISTRY["bubble-sort"];
  const [vizCount, setVizCount] = React.useState(6);
  const [vizOpen, setVizOpen] = React.useState(false);
  const vizInput = React.useMemo(
    () => generatePresetInput("random", vizCount),
    [vizCount]
  );
  const renderVizSnapshot = React.useCallback(
    (snapshot: StepSnapshot<SnapshotData>) => {
      if (snapshot.data.kind === "graph") {
        return (
          <GraphVisualizer
            data={snapshot.data}
            highlights={snapshot.highlights}
            accentColor={group.accent}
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
          accentColor={group.accent}
        />
      );
    },
    [group.accent]
  );
  const isSolved = solvedScenarios.includes(scenario.slug);

  const groupScenarios = React.useMemo(
    () => SCENARIOS.filter((s) => s.group === scenario.group),
    [scenario.group]
  );
  const posInGroup = groupScenarios.findIndex((s) => s.id === scenario.id);
  const prevInGroup =
    posInGroup > 0
      ? groupScenarios[posInGroup - 1]
      : groupScenarios[groupScenarios.length - 1];
  const nextInGroup =
    posInGroup >= 0 && posInGroup < groupScenarios.length - 1
      ? groupScenarios[posInGroup + 1]
      : groupScenarios[0];

  const primaryAlgo = scenario.relatedAlgorithms
    .map((slug) => getAlgorithmBySlug(slug))
    .find(Boolean);

  const decodedClues = React.useMemo(
    () => decodeScenarioClues(scenario),
    [scenario]
  );
  const storySegments = React.useMemo(
    () => highlightStoryClues(scenario.story, scenario.clues),
    [scenario.story, scenario.clues]
  );
  const breakdown = React.useMemo(
    () => buildProblemBreakdown(scenario),
    [scenario]
  );
  const parsedTwist = React.useMemo(
    () => parseTwist(scenario.twist, scenario.technique),
    [scenario.twist, scenario.technique]
  );

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeBundle[preferredCodeLang]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleRandomScenario = () => {
    const others = SCENARIOS.filter((s) => s.id !== scenario.id);
    const pick = others[Math.floor(Math.random() * others.length)];
    if (pick) router.push(`/scenarios/${pick.slug}`);
  };

  const handleMarkSolved = () => {
    markScenarioSolved(scenario.slug, scenario.title, 35);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 px-4 py-10 sm:px-6">
      {/* Studio Header Card */}
      <div>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Scenarios", href: "/scenarios" },
            { label: `#${scenario.id} ${scenario.title}` },
          ]}
        />

        <div className="glass-panel-strong relative mt-3 overflow-hidden rounded-3xl p-5 sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-85"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, var(--accent-primary) 35%, var(--accent-cyan) 70%, transparent 100%)",
            }}
          />

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold"
                  style={{
                    backgroundColor: group.accentSoft,
                    borderColor: `${group.accent}35`,
                    color: group.accent,
                  }}
                >
                  {group.name}
                </span>
                <Badge
                  tone={
                    scenario.level === "Easy"
                      ? "lime"
                      : scenario.level === "Medium"
                        ? "amber"
                        : "pink"
                  }
                >
                  {scenario.level}
                </Badge>
                <Badge tone="neutral">{scenario.cost}</Badge>
                {scenario.seenIn.length > 0 && (
                  <span
                    title="Commonly reported in public compilations, not guaranteed."
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                  >
                    <Building2 className="h-3 w-3" />
                    <span>Seen in: {scenario.seenIn.join(", ")}</span>
                  </span>
                )}
              </div>

              {/* Mode Toggle + Random + Optional Solved */}
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant={mode === "teach" ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => setMode((m) => (m === "solve" ? "teach" : "solve"))}
                  aria-pressed={mode === "teach"}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>{mode === "teach" ? "Exit Teach Mode" : "Teach Mode"}</span>
                </Button>

                <Button
                  variant={isSolved ? "secondary" : "primary"}
                  size="sm"
                  onClick={() =>
                    useAppStore
                      .getState()
                      .toggleScenarioSolved(scenario.slug, scenario.title)
                  }
                  aria-pressed={isSolved}
                >
                  <CheckCircle2
                    className={cn(
                      "h-3.5 w-3.5",
                      isSolved && "text-[var(--accent-lime)]"
                    )}
                  />
                  <span>{isSolved ? "Done" : "Mark Done"}</span>
                </Button>

                <Button variant="ghost" size="sm" onClick={handleRandomScenario}>
                  <Shuffle className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Random</span>
                </Button>
              </div>
            </div>

            <h1 className="font-heading text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              #{scenario.id}. {scenario.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ==================== TEACH MODE (8-PART LESSON RAIL) ==================== */}
      {mode === "teach" ? (
        <div className="flex flex-col gap-5">
          {/* 8-part lesson progress rail */}
          <div
            role="tablist"
            aria-label="8-part teaching lesson template"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8"
          >
            {TEACH_RAIL.map((part) => {
              const active = teachStep === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTeachStep(part.id)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer",
                    active
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <span className="text-[11px] font-bold leading-tight">
                    {part.label}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 font-mono text-[10px]",
                      active ? "text-white/80" : "text-[var(--text-muted)]"
                    )}
                  >
                    {part.mins}
                  </span>
                </button>
              );
            })}
          </div>

          <GlassCard elevated className="flex flex-col gap-5 rounded-2xl p-6 sm:p-8">
            {teachStep === 0 && (
              <>
                <Badge tone="violet" className="w-fit">
                  Part 1 · Hook (2 min)
                </Badge>
                <p className="text-lg font-medium leading-relaxed text-[var(--text-primary)]">
                  {scenario.story}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  Ask the learner: <em>&ldquo;Before writing any code, how would you solve this by hand on 5 items?&rdquo;</em>
                </p>
              </>
            )}

            {teachStep === 1 && (
              <>
                <Badge tone="amber" className="w-fit">
                  Part 2 · Brute Force (3 min)
                </Badge>
                <p className="text-base leading-relaxed text-[var(--text-primary)]">
                  Start with the most obvious slow approach — check every pair,
                  every subset, or rescan from scratch — and count how many steps
                  it takes on a tiny 5-element example.
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  Target optimal bound to beat: <strong className="font-mono text-[var(--text-primary)]">{scenario.cost}</strong>
                </p>
              </>
            )}

            {teachStep === 2 && (
              <>
                <Badge tone="pink" className="w-fit">
                  Part 3 · Bottleneck (2 min)
                </Badge>
                <p className="text-base leading-relaxed text-[var(--text-primary)]">
                  Ask: <em>&ldquo;Where is the exact same work being repeated?&rdquo;</em>{" "}
                  Notice the clue words in the story:{" "}
                  <strong className="text-[var(--accent-primary)]">
                    {scenario.clues.join(" · ")}
                  </strong>
                  .
                </p>
              </>
            )}

            {teachStep === 3 && (
              <>
                <Badge tone="lime" className="w-fit">
                  Part 4 · Insight &amp; Analogy (4 min)
                </Badge>
                <div className="rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/8 p-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    Teaching Analogy
                  </span>
                  <p className="mt-2 text-base font-medium leading-relaxed text-[var(--text-primary)]">
                    {scenario.teach.analogy}
                  </p>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  Key Technique: <strong className="text-[var(--text-primary)]">{scenario.technique}</strong>
                </p>
              </>
            )}

            {teachStep === 4 && (
              <>
                <Badge tone="cyan" className="w-fit">
                  Part 5 · Dry Run &amp; Steps (4 min)
                </Badge>
                <ol className="space-y-2.5 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                  {scenario.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)]/15 font-mono text-xs font-bold text-[var(--accent-primary)]">
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {teachStep === 5 && (
              <>
                <Badge tone="violet" className="w-fit">
                  Part 6 · Code &amp; Complexity (2 min)
                </Badge>
                <p className="font-mono text-sm font-semibold text-[var(--accent-primary)]">
                  Complexity: {scenario.cost}
                </p>
                <CodeBlockSection
                  codeBundle={codeBundle}
                  codeLang={preferredCodeLang}
                  setCodeLang={setPreferredCodeLang}
                  copied={copied}
                  onCopy={handleCopyCode}
                />
              </>
            )}

            {teachStep === 6 && (
              <>
                <Badge tone="pink" className="w-fit">
                  Part 7 · Twist (2 min)
                </Badge>
                <p className="text-base font-medium leading-relaxed text-[var(--text-primary)]">
                  {scenario.twist}
                </p>
                <div className="rounded-xl border border-[var(--accent-amber)]/35 bg-[var(--accent-amber)]/10 p-4 text-sm text-[var(--text-primary)]">
                  <strong className="text-[var(--accent-amber)]">Watch out: </strong>
                  {scenario.watchOut}
                </div>
              </>
            )}

            {teachStep === 7 && (
              <>
                <Badge tone="lime" className="w-fit">
                  Part 8 · Recall Checkpoint (1 min)
                </Badge>
                <div className="rounded-xl border border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/10 p-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-lime)]">
                    Checkpoint Question to Ask
                  </span>
                  <p className="mt-2 font-heading text-lg font-bold text-[var(--text-primary)]">
                    {scenario.teach.checkpoint}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Have the learner summarize the solution in one sentence using
                  the clue words: {scenario.clues.join(", ")}.
                </p>
              </>
            )}

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <Button
                variant="secondary"
                size="sm"
                disabled={teachStep === 0}
                onClick={() => setTeachStep((s) => Math.max(0, s - 1))}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous Part</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={teachStep === TEACH_RAIL.length - 1}
                onClick={() =>
                  setTeachStep((s) => Math.min(TEACH_RAIL.length - 1, s + 1))
                }
              >
                <span>Next Part</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </GlassCard>
        </div>
      ) : (
        /* ==================== LEARN & SOLVE MODE (5-STEP STEPPER) ==================== */
        <>
          {/* 5-Step Free-Jump Horizontal Stepper */}
          <ol className="grid grid-cols-5 gap-2" aria-label="5-step scenario method">
            {FIVE_STEPS.map((s) => {
              const active = step === s.id;
              const done = step > s.id;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setStep(s.id)}
                    className={cn(
                      "flex w-full flex-col items-center gap-0.5 rounded-xl border px-2 py-2.5 text-center transition-all cursor-pointer",
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                        : done
                          ? "border-[var(--accent-lime)]/45 bg-[var(--accent-lime)]/10 text-[var(--accent-lime)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span className="font-mono text-[10px] font-bold">
                      0{s.id + 1}
                    </span>
                    <span className="text-[11px] font-semibold sm:text-xs">
                      {s.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Main Step Card */}
          <GlassCard elevated className="flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
            {/* STEP 1: READ */}
            {step === 0 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="violet">Step 1 · Read the Story</Badge>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    What are we given, and what exactly is asked?
                  </span>
                </div>

                <p className="text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:text-xl">
                  {scenario.story}
                </p>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-sm text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">
                    Analogy to picture it:{" "}
                  </strong>
                  {scenario.teach.analogy}
                </div>

                {/* Plain-English Breakdown */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--accent-pink)]/25 bg-[var(--accent-pink)]/6 p-4 text-xs sm:text-sm">
                    <div className="mb-1 font-semibold text-[var(--accent-pink)]">
                      Why Brute Force Fails
                    </div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      {breakdown.bruteForceTrap}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--accent-cyan)]/25 bg-[var(--accent-cyan)]/6 p-4 text-xs sm:text-sm">
                    <div className="mb-1 font-semibold text-[var(--accent-cyan)]">
                      Key Mental Model
                    </div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      {breakdown.keyInsight}
                    </p>
                  </div>
                </div>

                {/* Optional Hint Ladder */}
                <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                      <Lightbulb className="h-4 w-4 text-[var(--accent-amber)]" />
                      Optional Hint Ladder
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <Button
                        variant={hintLevel >= 1 ? "primary" : "secondary"}
                        size="sm"
                        onClick={() => setHintLevel(1)}
                      >
                        1. Nudge
                      </Button>
                      <Button
                        variant={hintLevel >= 2 ? "primary" : "secondary"}
                        size="sm"
                        onClick={() => setHintLevel(2)}
                      >
                        2. Partial Hint
                      </Button>
                      <Button
                        variant={hintLevel >= 3 ? "primary" : "secondary"}
                        size="sm"
                        onClick={() => setHintLevel(3)}
                      >
                        3. Full Steps
                      </Button>
                    </div>
                  </div>

                  {hintLevel >= 1 && (
                    <div className="rounded-xl border border-[var(--accent-amber)]/35 bg-[var(--accent-amber)]/8 p-3.5 text-xs sm:text-sm text-[var(--text-primary)]">
                      <strong>Nudge (Clue words): </strong>
                      {scenario.clues.join(" · ")}
                    </div>
                  )}
                  {hintLevel >= 2 && (
                    <div className="rounded-xl border border-[var(--accent-cyan)]/35 bg-[var(--accent-cyan)]/8 p-3.5 text-xs sm:text-sm text-[var(--text-primary)]">
                      <strong>First steps: </strong>
                      {scenario.steps.slice(0, 2).join(" → ")}
                    </div>
                  )}
                  {hintLevel >= 3 && (
                    <ol className="space-y-1.5 rounded-xl border border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/8 p-3.5 text-xs sm:text-sm text-[var(--text-primary)]">
                      {scenario.steps.map((st, idx) => (
                        <li key={idx}>
                          <strong>{idx + 1}. </strong>
                          {st}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            )}

            {/* STEP 2: CLUES */}
            {step === 1 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="cyan">Step 2 · Decode the Clue Words</Badge>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {tappedClues.length} / {decodedClues.length} clues decoded
                    </span>
                    {tappedClues.length < decodedClues.length && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setTappedClues(decodedClues.map((d) => d.clue))
                        }
                      >
                        Decode All
                      </Button>
                    )}
                  </div>
                </div>

                {/* Story with inline clickable clue highlights */}
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5">
                  <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Tap a highlighted phrase or clue chip below to decode why it matters
                  </div>
                  <p className="text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
                    {storySegments.map((seg, i) =>
                      seg.matchedClue ? (
                        <button
                          key={i}
                          type="button"
                          onClick={() =>
                            setTappedClues((prev) =>
                              prev.includes(seg.matchedClue!)
                                ? prev
                                : [...prev, seg.matchedClue!]
                            )
                          }
                          className={cn(
                            "mx-0.5 inline rounded-md border px-1.5 py-0.5 font-semibold transition-colors cursor-pointer",
                            tappedClues.some(
                              (c) =>
                                c.toLowerCase() === seg.matchedClue!.toLowerCase()
                            )
                              ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/18 text-[var(--accent-primary)]"
                              : "border-[var(--accent-cyan)]/45 bg-[var(--accent-cyan)]/14 text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/24"
                          )}
                        >
                          {seg.text}
                        </button>
                      ) : (
                        <React.Fragment key={i}>{seg.text}</React.Fragment>
                      )
                    )}
                  </p>
                </div>

                {/* Clue Chips */}
                <div className="flex flex-wrap gap-2.5">
                  {decodedClues.map((item) => {
                    const tapped = tappedClues.some(
                      (c) => c.toLowerCase() === item.clue.toLowerCase()
                    );
                    return (
                      <button
                        key={item.clue}
                        type="button"
                        onClick={() =>
                          setTappedClues((prev) =>
                            prev.includes(item.clue)
                              ? prev
                              : [...prev, item.clue]
                          )
                        }
                        className={cn(
                          "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all cursor-pointer",
                          tapped
                            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]"
                            : "border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                        )}
                      >
                        {tapped && <Check className="h-3.5 w-3.5" />}
                        <span>&ldquo;{item.clue}&rdquo;</span>
                      </button>
                    );
                  })}
                </div>

                {/* Individual Clue-by-Clue Decoded Explanations */}
                {tappedClues.length > 0 && (
                  <div className="flex flex-col gap-3">
                    {decodedClues
                      .filter((item) =>
                        tappedClues.some(
                          (c) => c.toLowerCase() === item.clue.toLowerCase()
                        )
                      )
                      .map((item) => (
                        <div
                          key={item.clue}
                          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4"
                        >
                          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                            <span className="font-heading text-sm font-bold text-[var(--text-primary)]">
                              Clue: &ldquo;{item.clue}&rdquo;
                            </span>
                            <Badge tone="cyan">{item.signal}</Badge>
                          </div>
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.meaning}
                          </p>
                          <div className="mt-2 text-xs text-[var(--text-muted)]">
                            <strong className="text-[var(--accent-pink)]">
                              Rules out:{" "}
                            </strong>
                            {item.eliminates}
                          </div>
                        </div>
                      ))}

                    <div className="rounded-xl border border-[var(--accent-primary)]/35 bg-[var(--accent-primary)]/8 p-4 text-sm text-[var(--text-primary)]">
                      <strong>Combined Pattern Verdict: </strong>
                      <span className="font-semibold text-[var(--accent-primary)]">
                        {scenario.technique}
                      </span>{" "}
                      ({group.name}) · Target complexity{" "}
                      <span className="font-mono font-semibold">{scenario.cost}</span>.
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: SHORTLIST & ELIMINATE */}
            {step === 2 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="amber">Step 3 · Shortlist &amp; Eliminate</Badge>
                  <span className="text-xs text-[var(--text-muted)]">
                    Click to test or eliminate each candidate technique
                  </span>
                </div>

                <div className="grid gap-3">
                  {shortlist.map((opt) => {
                    const revealed = pickedShortlist.includes(opt.label);
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() =>
                          setPickedShortlist((prev) =>
                            prev.includes(opt.label)
                              ? prev
                              : [...prev, opt.label]
                          )
                        }
                        className={cn(
                          "flex flex-col gap-1.5 rounded-xl border p-4 text-left transition-all cursor-pointer",
                          revealed && opt.isCorrect
                            ? "border-[var(--accent-lime)] bg-[var(--accent-lime)]/10"
                            : revealed && !opt.isCorrect
                              ? "border-[var(--accent-pink)]/50 bg-[var(--accent-pink)]/8 opacity-80"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-primary)]"
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "font-heading text-base font-bold",
                              revealed && !opt.isCorrect
                                ? "line-through text-[var(--text-muted)]"
                                : "text-[var(--text-primary)]"
                            )}
                          >
                            {opt.label}
                          </span>
                          {revealed && opt.isCorrect && (
                            <CheckCircle2 className="h-5 w-5 text-[var(--accent-lime)]" />
                          )}
                          {revealed && !opt.isCorrect && (
                            <XCircle className="h-5 w-5 text-[var(--accent-pink)]" />
                          )}
                        </div>
                        {revealed && (
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                            {opt.reason}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: SOLVE & CODE */}
            {step === 3 && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="lime">
                    Step 4 · How to Reach the Solution &amp; Code
                  </Badge>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    {scenario.technique} · {scenario.cost}
                  </span>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">
                    Why {scenario.cost}:{" "}
                  </strong>
                  {breakdown.complexityWhy}
                </div>

                {/* Progressive Step Reveal */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                      Step-by-Step Solution ({revealedStepsCount} /{" "}
                      {scenario.steps.length})
                    </h2>
                    <div className="flex gap-2">
                      {revealedStepsCount < scenario.steps.length && (
                        <>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() =>
                              setRevealedStepsCount((c) =>
                                Math.min(scenario.steps.length, c + 1)
                              )
                            }
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Reveal Next Step</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setRevealedStepsCount(scenario.steps.length)
                            }
                          >
                            Reveal All
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  <ol className="space-y-2.5">
                    {scenario.steps
                      .slice(0, revealedStepsCount)
                      .map((st, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] text-xs font-bold text-white">
                            {idx + 1}
                          </span>
                          <span>{st}</span>
                        </li>
                      ))}
                  </ol>
                </div>

                {/* Clean Python / C++ / Java Code */}
                <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[var(--accent-primary)]" />
                    <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                      Clean Reference Code
                    </h3>
                  </div>
                  <CodeBlockSection
                    codeBundle={codeBundle}
                    codeLang={preferredCodeLang}
                    setCodeLang={setPreferredCodeLang}
                    copied={copied}
                    onCopy={handleCopyCode}
                  />
                </div>

                {/* Watch Out + Checkpoint Question */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--accent-pink)]/35 bg-[var(--accent-pink)]/8 p-4 text-xs sm:text-sm">
                    <div className="mb-1 flex items-center gap-1.5 font-semibold text-[var(--accent-pink)]">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Most Common Mistake (Watch Out)</span>
                    </div>
                    <p className="leading-relaxed text-[var(--text-primary)]">
                      {scenario.watchOut}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/8 p-4 text-xs sm:text-sm">
                    <div className="mb-1 flex items-center gap-1.5 font-semibold text-[var(--accent-primary)]">
                      <BookOpen className="h-4 w-4" />
                      <span>Self-Check Question</span>
                    </div>
                    <p className="leading-relaxed text-[var(--text-primary)]">
                      {scenario.teach.checkpoint}
                    </p>
                  </div>
                </div>

                {/* Watch It Run link */}
                {primaryAlgo && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-3">
                    <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                      Want to see{" "}
                      <strong className="text-[var(--text-primary)]">
                        {primaryAlgo.name}
                      </strong>{" "}
                      animate step by step?
                    </span>
                    <Link href={`/algorithms/${primaryAlgo.slug}`}>
                      <Button variant="primary" size="sm">
                        <PlayCircle className="h-4 w-4" />
                        <span>Watch it run</span>
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* STEP 5: TWIST ROUND */}
            {step === 4 && (
              <div className="flex flex-col gap-5">
                <Badge tone="pink" className="w-fit">
                  Step 5 · Final Twist Round
                </Badge>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  One changed condition often switches the best algorithm in an
                  interview follow-up. Think through how your solution changes
                  before revealing the answer!
                </p>

                {!twistRevealed ? (
                  <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-pink)]">
                      Changed Condition
                    </span>
                    <p className="font-heading text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      What if: &ldquo;{parsedTwist.condition}&rdquo;?
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                      Think about whether {scenario.technique} is still needed or if a simpler/stronger algorithm now wins.
                    </p>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => setTwistRevealed(true)}
                    >
                      <Eye className="h-4 w-4" />
                      <span>Reveal the Twist &amp; Answer</span>
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/8 p-5">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                      Twist Answer · {parsedTwist.condition}
                    </span>
                    <p className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      Switch to: {parsedTwist.newAnswer}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {parsedTwist.whyItChanges}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Button
                        variant={isSolved ? "secondary" : "primary"}
                        size="sm"
                        onClick={handleMarkSolved}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>
                          {isSolved ? "Marked as Solved" : "Mark Scenario Solved"}
                        </span>
                      </Button>
                      <Link href={`/scenarios/${nextInGroup.slug}`}>
                        <Button variant="secondary" size="sm">
                          <span>Next in {group.name}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </GlassCard>

          {/* Bottom Stepper Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="secondary"
              size="md"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous Step</span>
            </Button>

            {step < 4 ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
              >
                <span>Next Step</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Link href="/scenarios">
                <Button variant="secondary" size="md">
                  <span>Back to All {SCENARIOS.length} Scenarios</span>
                </Button>
              </Link>
            )}
          </div>
        </>
      )}

      {/* Interactive Visual Pattern + 10-Second Quick Summary */}
      <GlassCard className="rounded-[22px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-[var(--accent-cyan)]" />
            <div>
              <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                Visual Pattern Explorer ({scenario.technique})
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                See the underlying algorithm step-by-step and adjust the number of elements live.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/algorithms/${matchedAlgoSlug}`}>
              <Button variant="ghost" size="sm">
                <span>Full Algorithm Page</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
            <Button
              variant={vizOpen ? "secondary" : "primary"}
              size="sm"
              onClick={() => setVizOpen((v) => !v)}
            >
              <PlayCircle className="h-4 w-4" />
              <span>{vizOpen ? "Hide Visualizer" : "Open Live Visualizer"}</span>
            </Button>
          </div>
        </div>

        {vizOpen && (
          <div className="mt-5 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-4 py-2.5">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                Elements / Size: <span className="font-mono text-[var(--accent-cyan)]">n = {vizCount}</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVizCount((c) => Math.max(3, c - 1))}
                  disabled={vizCount <= 3}
                  aria-label="Decrease scenario elements"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="range"
                  min={3}
                  max={14}
                  step={1}
                  value={vizCount}
                  onChange={(e) => setVizCount(Number(e.target.value))}
                  aria-label="Scenario visualizer element count"
                  className="algoverse-slider w-28 sm:w-40"
                />
                <button
                  type="button"
                  onClick={() => setVizCount((c) => Math.min(14, c + 1))}
                  disabled={vizCount >= 14}
                  aria-label="Increase scenario elements"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <StepPlayer
              title={scenario.technique}
              generator={vizBinding.generator}
              input={vizInput}
              codeLines={vizBinding.codeLines}
              accentColor={group.accent}
              renderVisual={renderVizSnapshot}
            />
          </div>
        )}
      </GlassCard>

      {/* 10-Second Quick Summary Card */}
      <GlassCard className="rounded-[22px] p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[var(--accent-primary)]">
            <Lightbulb className="h-4.5 w-4.5" />
            <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
              Quick Summary — Remember #{scenario.id} in 10 Seconds
            </h2>
          </div>
          <span className="font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
            {scenario.cost}
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
              Winning Pattern
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-[13px]">
              {scenario.technique}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#34D399]">
              Clues to Spot
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
              {scenario.clues.join(" · ")}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FB7185]">
              Watch Out For
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
              {scenario.watchOut}
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Prev / Next Within Group Footer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs">
        <Link
          href={`/scenarios/${prevInGroup.slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>
            Prev: #{prevInGroup.id} {prevInGroup.title}
          </span>
        </Link>
        <Link
          href={`/scenarios/${nextInGroup.slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          <span>
            Next: #{nextInGroup.id} {nextInGroup.title}
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function CodeBlockSection({
  codeBundle,
  codeLang,
  setCodeLang,
  copied,
  onCopy,
}: {
  codeBundle: { python: string; cpp: string; java: string };
  codeLang: "python" | "cpp" | "java";
  setCodeLang: (lang: "python" | "cpp" | "java") => void;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {(["python", "cpp", "java"] as const).map((lang) => (
            <Button
              key={lang}
              variant={codeLang === lang ? "primary" : "secondary"}
              size="sm"
              onClick={() => setCodeLang(lang)}
            >
              {lang === "cpp" ? "C++" : lang === "java" ? "Java" : "Python"}
            </Button>
          ))}
        </div>
        <Button variant="ghost" size="sm" onClick={onCopy}>
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </Button>
      </div>
      <pre className="overflow-x-auto rounded-xl bg-[var(--code-bg)] p-4 font-mono text-xs leading-6 text-slate-100">
        <code>{codeBundle[codeLang]}</code>
      </pre>
    </div>
  );
}
