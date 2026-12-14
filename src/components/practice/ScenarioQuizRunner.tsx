"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { SCENARIO_GROUPS, type ScenarioGroupId } from "@/data/scenarioGroups";
import {
  SCENARIOS,
  type ScenarioItem,
  type ScenarioLevel,
} from "@/data/scenarios";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

type QuizVariant = "technique" | "twist";

interface GeneratedQuestion {
  scenario: ScenarioItem;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string[];
}

function buildScenarioQuiz(
  variant: QuizVariant,
  groupFilter: "all" | ScenarioGroupId,
  levelFilter: "all" | ScenarioLevel,
  count = 6
): GeneratedQuestion[] {
  const pool = SCENARIOS.filter((s) => {
    if (groupFilter !== "all" && s.group !== groupFilter) return false;
    if (levelFilter !== "all" && s.level !== levelFilter) return false;
    return true;
  });

  const activePool = pool.length > 0 ? pool : SCENARIOS;
  const picked = [...activePool]
    .sort((a, b) => ((a.id * 37) % 120) - ((b.id * 37) % 120))
    .slice(0, Math.min(count, activePool.length));

  return picked.map((sc, qIdx) => {
    if (variant === "technique") {
      // 1 correct technique + 3 distractors from other techniques
      const distractors: string[] = [];
      const sameGroupOthers = SCENARIOS.filter(
        (other) =>
          other.group === sc.group &&
          other.technique.toLowerCase() !== sc.technique.toLowerCase()
      );
      const anyOthers = SCENARIOS.filter(
        (other) => other.technique.toLowerCase() !== sc.technique.toLowerCase()
      );

      for (const cand of [...sameGroupOthers, ...anyOthers]) {
        if (distractors.length >= 3) break;
        if (!distractors.includes(cand.technique)) {
          distractors.push(cand.technique);
        }
      }

      const raw = [sc.technique, ...distractors];
      const shift = (sc.id + qIdx) % raw.length;
      const options = [...raw.slice(shift), ...raw.slice(0, shift)];
      const correctIndex = options.indexOf(sc.technique);

      return {
        scenario: sc,
        prompt: sc.story,
        options,
        correctIndex,
        explanation: sc.steps,
      };
    } else {
      // Twist variant: show original scenario + ask how the twist changes the answer
      const distractors: string[] = [];
      const others = SCENARIOS.filter((o) => o.id !== sc.id && o.group === sc.group);
      const fallback = SCENARIOS.filter((o) => o.id !== sc.id);
      for (const cand of [...others, ...fallback]) {
        if (distractors.length >= 3) break;
        if (cand.twist !== sc.twist && !distractors.includes(cand.twist)) {
          distractors.push(cand.twist);
        }
      }
      const raw = [sc.twist, ...distractors];
      const shift = (sc.id + qIdx) % raw.length;
      const options = [...raw.slice(shift), ...raw.slice(0, shift)];
      const correctIndex = options.indexOf(sc.twist);

      return {
        scenario: sc,
        prompt: `Original: "${sc.story}" (Solved with ${sc.technique}). If a follow-up TWIST is introduced on "${sc.title}", which change & solution applies?`,
        options,
        correctIndex,
        explanation: [sc.twist, `Watch out: ${sc.watchOut}`],
      };
    }
  });
}

export function ScenarioQuizRunner({ onExit }: { onExit: () => void }) {
  const { recordQuizAttempt } = useAppStore();
  const [variant, setVariant] = React.useState<QuizVariant>("technique");
  const [groupFilter, setGroupFilter] = React.useState<"all" | ScenarioGroupId>(
    "all"
  );
  const [levelFilter, setLevelFilter] = React.useState<"all" | ScenarioLevel>(
    "all"
  );
  const [useTimer, setUseTimer] = React.useState(false);
  const [started, setStarted] = React.useState(false);

  const [questions, setQuestions] = React.useState<GeneratedQuestion[]>([]);
  const [qIdx, setQIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<number, number>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [secondsLeft, setSecondsLeft] = React.useState(240);

  React.useEffect(() => {
    if (!started || !useTimer || submitted || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [started, useTimer, submitted, secondsLeft]);

  const handleStart = () => {
    const qs = buildScenarioQuiz(variant, groupFilter, levelFilter, 6);
    setQuestions(qs);
    setQIdx(0);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(240);
    setStarted(true);
  };

  const handleSubmit = () => {
    const score = questions.filter(
      (q, i) => answers[i] === q.correctIndex
    ).length;
    recordQuizAttempt({
      quizId: `scenario-${variant}-${groupFilter}`,
      title: variant === "technique" ? "Scenario Recognition Quiz" : "Scenario Twist Quiz",
      mode: "placement",
      score,
      total: questions.length,
      xpEarned: Math.max(15, score * 20),
    });
    setSubmitted(true);
  };

  if (!started) {
    return (
      <div className="mx-auto flex w-full max-w-[820px] flex-col gap-6 px-4 py-10 sm:px-6">
        <Button variant="ghost" size="sm" onClick={onExit} className="w-fit">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Practice Modes</span>
        </Button>

        <GlassCard elevated className="flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-[var(--accent-primary)]" />
            <h1 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
              Scenario Quiz Generator
            </h1>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            Generated directly from the 120 Placement Scenarios. Choose a quiz
            style, filter by topic group or difficulty, and start whenever you
            are ready.
          </p>

          {/* Quiz Variant */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Quiz Mode
            </span>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setVariant("technique")}
                className={cn(
                  "rounded-xl border p-4 text-left transition-all cursor-pointer",
                  variant === "technique"
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/10"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                )}
              >
                <div className="font-heading text-sm font-bold text-[var(--text-primary)]">
                  Pick the Technique
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Read the story and clue words, then choose the right technique
                  from 4 options.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setVariant("twist")}
                className={cn(
                  "rounded-xl border p-4 text-left transition-all cursor-pointer",
                  variant === "twist"
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/10"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                )}
              >
                <div className="font-heading text-sm font-bold text-[var(--text-primary)]">
                  Twist Quiz Variant
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Test how changing one condition alters the solution.
                </p>
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sq-group"
                className="text-xs font-semibold text-[var(--text-secondary)]"
              >
                Topic Group
              </label>
              <select
                id="sq-group"
                value={groupFilter}
                onChange={(e) =>
                  setGroupFilter(e.target.value as "all" | ScenarioGroupId)
                }
                className="h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="all">All 11 Groups (120)</option>
                {SCENARIO_GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sq-level"
                className="text-xs font-semibold text-[var(--text-secondary)]"
              >
                Difficulty Level
              </label>
              <select
                id="sq-level"
                value={levelFilter}
                onChange={(e) =>
                  setLevelFilter(e.target.value as "all" | ScenarioLevel)
                }
                className="h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="all">Any Level</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={() => setUseTimer((v) => !v)}
                aria-pressed={useTimer}
                className={cn(
                  "h-10 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer",
                  useTimer
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                )}
              >
                {useTimer ? "Timer: 4 min ON" : "Timer: Off (Calm)"}
              </button>
            </div>
          </div>

          <Button variant="primary" size="lg" onClick={handleStart}>
            <Sparkles className="h-4 w-4" />
            <span>Start 6-Question Scenario Quiz</span>
          </Button>
        </GlassCard>
      </div>
    );
  }

  if (submitted) {
    const score = questions.filter(
      (q, i) => answers[i] === q.correctIndex
    ).length;

    return (
      <div className="mx-auto flex w-full max-w-[880px] flex-col gap-6 px-4 py-10 sm:px-6">
        <GlassCard elevated className="rounded-2xl p-8 text-center">
          <Trophy className="mx-auto h-10 w-10 text-[var(--accent-amber)]" />
          <h1 className="font-heading mt-3 text-3xl font-bold text-[var(--text-primary)]">
            {score} / {questions.length} Correct
          </h1>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="md" onClick={handleStart}>
              <RotateCcw className="h-4 w-4" />
              <span>New Scenario Set</span>
            </Button>
            <Button variant="secondary" size="md" onClick={onExit}>
              <span>Back to Practice</span>
            </Button>
          </div>
        </GlassCard>

        {questions.map((q, idx) => {
          const ok = answers[idx] === q.correctIndex;
          return (
            <GlassCard key={q.scenario.id} className="rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-sm font-bold text-[var(--text-primary)]">
                  #{q.scenario.id} {q.scenario.title}
                </span>
                <Badge tone={ok ? "lime" : "pink"}>
                  {ok ? "Correct" : "Review"}
                </Badge>
              </div>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {q.prompt}
              </p>
              <p className="mt-2 text-xs font-semibold text-[var(--accent-lime)]">
                Answer: {q.options[q.correctIndex]}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                {q.explanation.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
              <Link
                href={`/scenarios/${q.scenario.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Open full scenario</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </GlassCard>
          );
        })}
      </div>
    );
  }

  const current = questions[qIdx];
  const picked = answers[qIdx];

  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={() => setStarted(false)}>
          <ArrowLeft className="h-4 w-4" />
          <span>Change Filters</span>
        </Button>
        <div className="flex items-center gap-2">
          <Badge tone="violet">
            Question {qIdx + 1} / {questions.length}
          </Badge>
          {useTimer && (
            <Badge tone="amber">
              {Math.floor(secondsLeft / 60)}:
              {String(secondsLeft % 60).padStart(2, "0")}
            </Badge>
          )}
        </div>
      </div>

      <GlassCard elevated className="flex flex-col gap-5 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">Scenario #{current.scenario.id}</Badge>
          <Badge tone="cyan">{current.scenario.level}</Badge>
        </div>

        <h2 className="font-heading text-xl font-bold leading-snug text-[var(--text-primary)]">
          {current.prompt}
        </h2>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-semibold text-[var(--text-muted)]">Clues:</span>
          {current.scenario.clues.map((c) => (
            <Badge key={c} tone="amber">
              {c}
            </Badge>
          ))}
        </div>

        <div className="grid gap-2.5">
          {current.options.map((opt, oIdx) => {
            const selected = picked === oIdx;
            return (
              <button
                key={oIdx}
                type="button"
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                }
                className={cn(
                  "flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all cursor-pointer",
                  selected
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                )}
              >
                <span>{opt}</span>
                {selected && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
          <Button
            variant="secondary"
            size="sm"
            disabled={qIdx === 0}
            onClick={() => setQIdx((i) => Math.max(0, i - 1))}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </Button>
          {qIdx < questions.length - 1 ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setQIdx((i) => i + 1)}
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="primary" size="md" onClick={handleSubmit}>
              <span>Submit &amp; See Explanations</span>
              <XCircle className="hidden" />
            </Button>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
