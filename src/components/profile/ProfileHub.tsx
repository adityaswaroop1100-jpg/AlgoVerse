"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Gamepad2,
  Settings,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import {
  SEVEN_DAY_PLAN,
  SIXTY_DAY_PLAN,
  THIRTY_DAY_PLAN,
} from "@/data/handbook";
import { SCENARIO_BY_ID } from "@/data/scenarios";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { CloudSyncCard } from "./CloudSyncCard";

function buildLast28Days(dailyActivityMap: Record<string, number>) {
  const days: { key: string; label: string; dayNum: number; count: number; intensity: number }[] = [];
  for (let i = 27; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const key = `${y}-${m}-${day}`;
    const count = dailyActivityMap[key] ?? 0;
    const intensity = count >= 4 ? 3 : count >= 2 ? 2 : count >= 1 ? 1 : 0;
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    days.push({ key, label, dayNum: d.getDate(), count, intensity });
  }
  return days;
}

export function ProfileHub() {
  const {
    xp,
    level,
    streak,
    dailyActivityMap,
    learningPath,
    algorithmStatus,
    solvedScenarios,
    weakTopics,
    quizHistory,
    arcadeHighScores,
    recentActivity,
    studyPlanChecks,
    toggleStudyPlanItem,
  } = useAppStore();
  const [planTab, setPlanTab] = React.useState<"7" | "30" | "60">("7");

  const [streakDays, setStreakDays] = React.useState<
    { key: string; label: string; dayNum: number; count: number; intensity: number }[]
  >([]);

  React.useEffect(() => {
    setStreakDays(buildLast28Days(dailyActivityMap));
  }, [dailyActivityMap]);

  const xpInLevel = xp % 250;
  const xpPct = Math.min(100, Math.round((xpInLevel / 250) * 100));
  const masteredCount = Object.values(algorithmStatus).filter(
    (s) => s === "mastered"
  ).length;

  const badges = [
    {
      id: "first-spark",
      title: "First Spark",
      desc: "Earned your first 100 XP",
      unlocked: xp >= 100,
    },
    {
      id: "streak-3",
      title: "On Fire",
      desc: "Maintained a 3-day learning streak",
      unlocked: streak >= 3,
    },
    {
      id: "clue-hunter",
      title: "Clue Hunter",
      desc: "Solved at least 1 Scenario Trainer story",
      unlocked: solvedScenarios.length >= 1,
    },
    {
      id: "algo-master",
      title: "Algorithm Master",
      desc: "Mastered an algorithm quick check",
      unlocked: masteredCount >= 1,
    },
    {
      id: "arcade-ace",
      title: "Arcade Ace",
      desc: "Recorded a high score in the Arcade",
      unlocked: Object.keys(arcadeHighScores).length >= 1,
    },
    {
      id: "exam-ready",
      title: "Exam Ready",
      desc: "Completed a timed Practice round",
      unlocked: quizHistory.length >= 1,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 py-10 sm:px-6">
      <PageHeader
        title="Your Profile"
        subtitle="Track your bookmarks, quiz history, weak topics, and optional progress stats."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Profile" }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/report">
              <Button variant="primary" size="sm">
                <CheckCircle2 className="h-4 w-4" />
                <span>Progress Report</span>
              </Button>
            </Link>
            <Link href="/settings">
              <Button variant="secondary" size="sm">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Button>
            </Link>
          </div>
        }
      />

      {/* Top Stats Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard elevated className="rounded-[22px] p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Experience</span>
            <Zap className="h-4 w-4 text-[#22D3EE]" />
          </div>
          <div className="mt-2 font-heading text-3xl font-bold text-[var(--text-primary)]">
            {xp} XP
          </div>
          <div className="mt-3">
            <div className="mb-1 flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
              <span>Level {level}</span>
              <span>{xpInLevel}/250</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#E07A2F]"
                style={{ width: `${xpPct}%` }}
              />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="rounded-[22px] p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Current Streak</span>
            <Flame className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]" />
          </div>
          <div className="mt-2 font-heading text-3xl font-bold text-[#FBBF24]">
            {streak} {streak === 1 ? "day" : "days"}
          </div>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            Path: <strong className="capitalize text-[var(--text-primary)]">{learningPath}</strong>
          </p>
        </GlassCard>

        <GlassCard className="rounded-[22px] p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Scenarios Solved</span>
            <Target className="h-4 w-4 text-[#A3E635]" />
          </div>
          <div className="mt-2 font-heading text-3xl font-bold text-[#A3E635]">
            {solvedScenarios.length}
          </div>
          <Link
            href="/scenarios"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:underline"
          >
            <span>Solve more</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </GlassCard>

        <GlassCard className="rounded-[22px] p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Practice Rounds</span>
            <Trophy className="h-4 w-4 text-[#E07A2F]" />
          </div>
          <div className="mt-2 font-heading text-3xl font-bold text-[var(--text-primary)]">
            {quizHistory.length}
          </div>
          <Link
            href="/practice"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:underline"
          >
            <span>Start a quiz</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </GlassCard>
      </div>

      {/* Streak Calendar + Weak Topics */}
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="rounded-[24px] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              28-Day Streak Calendar
            </h2>
            <Badge tone="amber">{streak}-day active run</Badge>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {streakDays.map((d) => (
              <div
                key={d.key}
                title={`${d.label}: ${d.count} ${d.count === 1 ? "activity" : "activities"}`}
                className={cn(
                  "flex h-10 items-center justify-center rounded-xl border font-mono text-xs font-semibold",
                  d.intensity === 3
                    ? "border-[#A3E635]/60 bg-[#A3E635]/25 text-[#A3E635]"
                    : d.intensity === 2
                      ? "border-[#22D3EE]/50 bg-[#22D3EE]/20 text-[#22D3EE]"
                      : d.intensity === 1
                        ? "border-[#E07A2F]/40 bg-[#E07A2F]/14 text-[#E07A2F]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 text-[var(--text-muted)]"
                )}
              >
                {d.dayNum}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-4 rounded-[24px] p-6">
          <div>
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              Weak Topics to Strengthen
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Resurfaced automatically so you focus where it raises your score most.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              {weakTopics.length === 0 ? (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  No weak topics flagged yet — take a{" "}
                  <Link href="/practice" className="font-semibold text-[var(--accent-cyan)] hover:underline">
                    Practice quiz
                  </Link>{" "}
                  or solve{" "}
                  <Link href="/scenarios" className="font-semibold text-[var(--accent-primary)] hover:underline">
                    Scenarios
                  </Link>{" "}
                  to surface topics that need review.
                </div>
              ) : (
                weakTopics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center justify-between rounded-2xl border border-[#FB7185]/25 bg-[#FB7185]/8 px-4 py-3"
                  >
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {topic}
                    </span>
                    <Link
                      href="/scenarios"
                      className="text-xs font-semibold text-[#22D3EE] hover:underline"
                    >
                      Train →
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>

          <Link href="/revise">
            <Button variant="secondary" size="sm" className="w-full">
              <span>Open Revision Flowchart</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </GlassCard>
      </div>

      {/* Badges */}
      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
          Badges
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => (
            <GlassCard
              key={b.id}
              className={cn(
                "flex items-center gap-4 rounded-[20px] p-5",
                !b.unlocked && "opacity-60"
              )}
            >
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                  b.unlocked
                    ? "border-[#A3E635]/50 bg-[#A3E635]/15 text-[#A3E635]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                )}
              >
                {b.unlocked ? (
                  <Award className="h-6 w-6" />
                ) : (
                  <Gamepad2 className="h-5 w-5" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading text-sm font-bold text-[var(--text-primary)]">
                    {b.title}
                  </h3>
                  {b.unlocked && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#A3E635]" />
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {b.desc}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Optional Study Plans (Handbook Section 6) */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
              Optional Study Plans
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              7-day crash plan, 30-day full sweep, or 60-day deep mastery — check
              items off at your own pace.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            {(
              [
                { id: "7", label: "7-Day Crash" },
                { id: "30", label: "30-Day Plan" },
                { id: "60", label: "60-Day Mastery" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPlanTab(opt.id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  planTab === opt.id
                    ? "bg-[var(--accent-primary)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {planTab === "7" && (
          <div className="grid gap-3 md:grid-cols-2">
            {SEVEN_DAY_PLAN.map((row) => {
              const key = `7d-${row.day}`;
              const checked = studyPlanChecks.includes(key);
              return (
                <GlassCard key={key} className="flex flex-col gap-3 rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleStudyPlanItem(key)}
                      className="inline-flex items-center gap-2 text-left cursor-pointer"
                    >
                      <CalendarCheck
                        className={cn(
                          "h-4 w-4 shrink-0",
                          checked
                            ? "text-[var(--accent-lime)]"
                            : "text-[var(--text-muted)]"
                        )}
                      />
                      <span
                        className={cn(
                          "font-heading text-sm font-bold",
                          checked
                            ? "line-through text-[var(--text-muted)]"
                            : "text-[var(--text-primary)]"
                        )}
                      >
                        Day {row.day}: {row.focus}
                      </span>
                    </button>
                    <Badge tone={checked ? "lime" : "neutral"}>
                      {checked ? "Done" : `${row.scenarioIds.length} scenarios`}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {row.scenarioIds.map((sid) => {
                      const sc = SCENARIO_BY_ID[sid];
                      if (!sc) return null;
                      return (
                        <Link
                          key={sid}
                          href={`/scenarios/${sc.slug}`}
                          title={sc.title}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          #{sid}
                        </Link>
                      );
                    })}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}

        {planTab === "30" && (
          <div className="grid gap-3 md:grid-cols-2">
            {THIRTY_DAY_PLAN.map((row) => {
              const key = `30d-${row.week}`;
              const checked = studyPlanChecks.includes(key);
              return (
                <GlassCard key={key} className="flex items-center justify-between gap-3 rounded-2xl p-4">
                  <button
                    type="button"
                    onClick={() => toggleStudyPlanItem(key)}
                    className="flex items-center gap-3 text-left cursor-pointer"
                  >
                    <CalendarCheck
                      className={cn(
                        "h-5 w-5 shrink-0",
                        checked
                          ? "text-[var(--accent-lime)]"
                          : "text-[var(--text-muted)]"
                      )}
                    />
                    <div>
                      <div className="font-heading text-sm font-bold text-[var(--text-primary)]">
                        Week {row.week}: {row.focus}
                      </div>
                      <div className="font-mono text-xs text-[var(--text-muted)]">
                        Scenarios #{row.range[0]} to #{row.range[1]}
                      </div>
                    </div>
                  </button>
                  <Link href="/scenarios">
                    <Button variant="secondary" size="sm">
                      Open
                    </Button>
                  </Link>
                </GlassCard>
              );
            })}
          </div>
        )}

        {planTab === "60" && (
          <div className="grid gap-3 md:grid-cols-3">
            {SIXTY_DAY_PLAN.map((row) => {
              const key = `60d-${row.phase}`;
              const checked = studyPlanChecks.includes(key);
              return (
                <GlassCard key={key} className="flex flex-col justify-between gap-3 rounded-2xl p-4">
                  <button
                    type="button"
                    onClick={() => toggleStudyPlanItem(key)}
                    className="flex items-start gap-2.5 text-left cursor-pointer"
                  >
                    <CalendarCheck
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        checked
                          ? "text-[var(--accent-lime)]"
                          : "text-[var(--text-muted)]"
                      )}
                    />
                    <div>
                      <div className="font-heading text-sm font-bold text-[var(--text-primary)]">
                        {row.phase}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {row.detail}
                      </p>
                    </div>
                  </button>
                </GlassCard>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Activity & Quiz History */}
      <section className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="rounded-[24px] p-6">
          <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
            Recent Activity
          </h2>
          <div className="mt-4 space-y-2.5">
            {recentActivity.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    {act.title}
                  </p>
                  <span className="text-xs text-[var(--text-muted)]">
                    {act.date}
                  </span>
                </div>
                <Badge tone="cyan">+{act.xp} XP</Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="rounded-[24px] p-6">
          <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
            Practice Quiz History
          </h2>
          {quizHistory.length === 0 ? (
            <div className="mt-4 flex flex-col items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 p-5">
              <p className="text-sm text-[var(--text-secondary)]">
                No completed practice rounds yet. Complete an Exam, Placement,
                or Mock round to track your scores here.
              </p>
              <Link href="/practice">
                <Button variant="primary" size="sm">
                  <span>Take your first quiz</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {quizHistory.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      {q.title}
                    </p>
                    <span className="text-xs text-[var(--text-muted)]">
                      {q.date} · {q.mode.toUpperCase()}
                    </span>
                  </div>
                  <Badge tone="lime">
                    {q.score}/{q.total}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </section>

      <CloudSyncCard />
    </div>
  );
}
