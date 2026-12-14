"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from "lucide-react";
import { ScenarioQuizRunner } from "./ScenarioQuizRunner";
import {
  PRACTICE_SUITES,
  type PracticeQuestion,
  type PracticeSuite,
} from "@/data/questions";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

type AnswerState = {
  selectedIndices?: number[];
  dryRunValues?: string[];
  outputText?: string;
};

function isQuestionCorrect(q: PracticeQuestion, ans?: AnswerState): boolean {
  if (!ans) return false;
  if (q.format === "single-choice" || q.format === "multi-select") {
    const picked = [...(ans.selectedIndices ?? [])].sort().join(",");
    const expected = [...(q.correctIndices ?? [])].sort().join(",");
    return picked.length > 0 && picked === expected;
  }
  if (q.format === "dry-run") {
    const expected = q.correctCells ?? [];
    const values = ans.dryRunValues ?? [];
    return (
      expected.length > 0 &&
      expected.every(
        (val, i) => (values[i] ?? "").trim().toLowerCase() === val.toLowerCase()
      )
    );
  }
  if (q.format === "output-prediction") {
    const clean = (ans.outputText ?? "").replace(/\s+/g, "").toUpperCase();
    const target = (q.expectedOutput ?? "").replace(/\s+/g, "").toUpperCase();
    return clean.length > 0 && clean === target;
  }
  return false;
}

const MODE_META = {
  exam: {
    label: "Exam Mode",
    accent: "#E07A2F",
    icon: GraduationCap,
  },
  placement: {
    label: "Placement Mode",
    accent: "#38BDF8",
    icon: Briefcase,
  },
  mock: {
    label: "Mock Tests",
    accent: "#FBBF24",
    icon: Timer,
  },
} as const;

export function PracticeHub() {
  const { quizHistory, recordQuizAttempt } = useAppStore();
  const [scenarioQuizOpen, setScenarioQuizOpen] = React.useState(false);
  const [activeSuite, setActiveSuite] = React.useState<PracticeSuite | null>(
    null
  );
  const [qIndex, setQIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, AnswerState>>({});
  const [secondsLeft, setSecondsLeft] = React.useState(0);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (!activeSuite || submitted) return;
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeSuite, submitted, secondsLeft]);

  const startSuite = (suite: PracticeSuite) => {
    setActiveSuite(suite);
    setQIndex(0);
    setAnswers({});
    setSecondsLeft(suite.timeLimitSeconds);
    setSubmitted(false);
  };

  const handleSubmit = () => {
    if (!activeSuite || submitted) return;
    const score = activeSuite.questions.filter((q) =>
      isQuestionCorrect(q, answers[q.id])
    ).length;
    const xpEarned = Math.max(15, score * activeSuite.xpPerCorrect);
    recordQuizAttempt({
      quizId: activeSuite.id,
      title: activeSuite.title,
      mode: activeSuite.mode,
      score,
      total: activeSuite.questions.length,
      xpEarned,
    });
    setSubmitted(true);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  if (scenarioQuizOpen) {
    return <ScenarioQuizRunner onExit={() => setScenarioQuizOpen(false)} />;
  }

  // Active Quiz Runner View
  if (activeSuite) {
    const currentQ = activeSuite.questions[qIndex];
    const currentAns = answers[currentQ.id] ?? {};
    const score = activeSuite.questions.filter((q) =>
      isQuestionCorrect(q, answers[q.id])
    ).length;

    return (
      <div className="mx-auto flex w-full max-w-[920px] flex-col gap-6 px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveSuite(null)}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Practice Modes</span>
          </Button>
          <div className="flex items-center gap-2">
            <Badge tone="violet">{activeSuite.title}</Badge>
            {!submitted && (
              <Badge tone={secondsLeft < 60 ? "pink" : "cyan"}>
                <Clock className="h-3.5 w-3.5" />
                {formatTime(secondsLeft)}
              </Badge>
            )}
          </div>
        </div>

        {submitted ? (
          /* Results Screen */
          <div className="flex flex-col gap-6">
            <GlassCard elevated glow="lime" className="rounded-[24px] p-6 sm:p-8 text-center">
              <Trophy className="mx-auto h-10 w-10 text-[#FBBF24]" />
              <h1 className="font-heading mt-3 text-3xl font-bold text-[var(--text-primary)]">
                You scored {score} / {activeSuite.questions.length}
              </h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Earned +{Math.max(15, score * activeSuite.xpPerCorrect)} XP · Saved to your Profile history.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button variant="primary" size="md" onClick={() => startSuite(activeSuite)}>
                  <RotateCcw className="h-4 w-4" />
                  <span>Retry Round</span>
                </Button>
                <Button variant="secondary" size="md" onClick={() => setActiveSuite(null)}>
                  <span>Choose Another Mode</span>
                </Button>
              </div>
            </GlassCard>

            {/* Per-Question Explanations */}
            <div className="flex flex-col gap-4">
              {activeSuite.questions.map((q, idx) => {
                const ok = isQuestionCorrect(q, answers[q.id]);
                return (
                  <GlassCard key={q.id} className="rounded-[20px] p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {ok ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#A3E635]" />
                        ) : (
                          <XCircle className="h-5 w-5 shrink-0 text-[#FB7185]" />
                        )}
                        <span className="font-heading text-sm font-bold text-[var(--text-primary)]">
                          Q{idx + 1} · {q.topic}
                        </span>
                      </div>
                      <Badge tone={ok ? "lime" : "pink"}>
                        {ok ? "Correct" : "Review"}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-[var(--text-primary)]">
                      {q.prompt}
                    </p>
                    <p className="mt-3 rounded-xl bg-[var(--bg-elevated)]/70 p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">
                        Explanation:{" "}
                      </strong>
                      {q.explanation}
                    </p>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        ) : (
          /* Active Question Card */
          <GlassCard elevated className="flex flex-col gap-5 rounded-[24px] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge tone="cyan">
                  Question {qIndex + 1} / {activeSuite.questions.length}
                </Badge>
                <Badge tone="neutral">{currentQ.topic}</Badge>
                {currentQ.companyTag && (
                  <Badge tone="amber">{currentQ.companyTag}</Badge>
                )}
              </div>
              <span className="font-mono text-xs uppercase text-[var(--text-muted)]">
                {currentQ.format.replace("-", " ")}
              </span>
            </div>

            <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
              {currentQ.prompt}
            </h2>

            {currentQ.codeSnippet && (
              <pre className="overflow-x-auto rounded-2xl bg-[var(--code-bg)] p-4 font-mono text-xs leading-6 text-slate-100">
                <code>{currentQ.codeSnippet}</code>
              </pre>
            )}

            {/* Single-Choice / Multi-Select */}
            {(currentQ.format === "single-choice" ||
              currentQ.format === "multi-select") &&
              currentQ.options && (
                <div className="grid gap-2.5">
                  {currentQ.options.map((opt, idx) => {
                    const selected = (currentAns.selectedIndices ?? []).includes(
                      idx
                    );
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => {
                            const prevPicked =
                              prev[currentQ.id]?.selectedIndices ?? [];
                            const nextPicked =
                              currentQ.format === "single-choice"
                                ? [idx]
                                : prevPicked.includes(idx)
                                  ? prevPicked.filter((x) => x !== idx)
                                  : [...prevPicked, idx];
                            return {
                              ...prev,
                              [currentQ.id]: {
                                ...prev[currentQ.id],
                                selectedIndices: nextPicked,
                              },
                            };
                          });
                        }}
                        className={cn(
                          "flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all cursor-pointer",
                          selected
                            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--text-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                        )}
                      >
                        <span>{opt}</span>
                        {selected && (
                          <CheckCircle2 className="h-4 w-4 text-[var(--accent-primary)]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

            {/* Dry-Run Table Fill */}
            {currentQ.format === "dry-run" && currentQ.dryRunCells && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {currentQ.dryRunCells.map((label, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`cell-${idx}`}
                      className="font-mono text-xs text-[var(--text-muted)]"
                    >
                      {label}
                    </label>
                    <input
                      id={`cell-${idx}`}
                      type="text"
                      value={currentAns.dryRunValues?.[idx] ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAnswers((prev) => {
                          const arr = [
                            ...(prev[currentQ.id]?.dryRunValues ??
                              Array(currentQ.dryRunCells!.length).fill("")),
                          ];
                          arr[idx] = val;
                          return {
                            ...prev,
                            [currentQ.id]: {
                              ...prev[currentQ.id],
                              dryRunValues: arr,
                            },
                          };
                        });
                      }}
                      placeholder="?"
                      className="h-12 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/80 px-3 text-center font-mono text-base font-bold text-[var(--text-primary)] focus:border-[var(--accent-cyan)]"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Output Prediction */}
            {currentQ.format === "output-prediction" && (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="output-pred-input"
                  className="text-xs font-semibold text-[var(--text-secondary)]"
                >
                  Your predicted output
                </label>
                <input
                  id="output-pred-input"
                  type="text"
                  value={currentAns.outputText ?? ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQ.id]: {
                        ...prev[currentQ.id],
                        outputText: e.target.value,
                      },
                    }))
                  }
                  placeholder="Type your exact answer..."
                  className="h-12 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/80 px-4 font-mono text-sm text-[var(--text-primary)] focus:border-[var(--accent-cyan)]"
                />
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-2 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <Button
                variant="secondary"
                size="sm"
                disabled={qIndex === 0}
                onClick={() => setQIndex((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous</span>
              </Button>

              {qIndex < activeSuite.questions.length - 1 ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setQIndex((i) => i + 1)}
                >
                  <span>Next Question</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button variant="primary" size="md" onClick={handleSubmit}>
                  <span>Submit &amp; Grade</span>
                  <CheckCircle2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </GlassCard>
        )}
      </div>
    );
  }

  // Mode Selection Hub
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6">
      <PageHeader
        title="Practice"
        subtitle="Sharpen speed and accuracy with Exam Mode dry-runs, company-tagged Placement MCQs, and full timed Mock Tests."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Practice" }]}
      />

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {/* Generated Scenario Quiz Card (132 Scenarios) */}
        <GlassCard
          elevated
          className="flex flex-col justify-between gap-6 rounded-2xl p-6"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                <Compass className="h-6 w-6" />
              </div>
              <Badge tone="violet">132 Scenarios</Badge>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Scenario Recognition
              </span>
              <h2 className="font-heading mt-1 text-xl font-bold text-[var(--text-primary)]">
                Scenario &amp; Twist Quiz
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Pick the right technique from 4 options using clue words, or
                test how a Twist changes the answer.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["11 Topic Groups", "Twist Variant", "Optional Timer"].map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => setScenarioQuizOpen(true)}
            className="w-full"
          >
            <span>Configure Scenario Quiz</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </GlassCard>

        {PRACTICE_SUITES.map((suite) => {
          const meta = MODE_META[suite.mode];
          const Icon = meta.icon;
          const pastAttempts = quizHistory.filter((h) => h.quizId === suite.id);
          const bestAttempt = pastAttempts.reduce<number | null>(
            (best, a) => (best === null ? a.score : Math.max(best, a.score)),
            null
          );

          return (
            <GlassCard
              key={suite.id}
              elevated
              className="flex flex-col justify-between gap-6 rounded-[24px] p-6"
              style={{ borderTop: `2px solid ${meta.accent}` }}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: `${meta.accent}1F`,
                      borderColor: `${meta.accent}44`,
                      color: meta.accent,
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge tone={bestAttempt !== null ? "lime" : "neutral"}>
                    {bestAttempt !== null
                      ? `Best: ${bestAttempt}/${suite.questions.length}`
                      : `${suite.questions.length} Questions`}
                  </Badge>
                </div>

                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: meta.accent }}
                  >
                    {meta.label}
                  </span>
                  <h2 className="font-heading mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {suite.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {suite.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {suite.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {suite.estimatedMinutes} min timer
                  </span>
                  <span className="font-mono font-semibold text-[#22D3EE]">
                    Up to +{suite.questions.length * suite.xpPerCorrect} XP
                  </span>
                </div>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => startSuite(suite)}
                  className="w-full"
                >
                  <span>Start {meta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
