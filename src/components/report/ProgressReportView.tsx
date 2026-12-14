"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  Flame,
  Layers,
  Printer,
  Search,
  Sparkles,
  Target,
  Trophy,
  UserCheck,
  User as UserIcon,
  Zap,
} from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase/client";
import { ALGORITHMS } from "@/data/algorithms";
import { SCENARIOS } from "@/data/scenarios";
import { SCENARIO_GROUPS } from "@/data/scenarioGroups";
import { ZONES } from "@/lib/zones";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  ConcentricReadinessRings,
  IsometricZoneSkyline,
  ScenarioMosaicMatrix,
  StudyCrystal3D,
  Tilt3DCard,
  ZoneMasteryRadar,
} from "./ReportCharts";

type ChecklistTab = "algorithms" | "scenarios";
type StatusFilter = "all" | "done" | "remaining";

export function ProgressReportView() {
  const {
    xp,
    level,
    streak,
    algorithmStatus,
    solvedScenarios,
    quizHistory,
    studyPlanChecks,
    authMode,
    activeUserId,
    toggleAlgorithmDone,
    toggleScenarioSolved,
  } = useAppStore();

  const [tab, setTab] = React.useState<ChecklistTab>("algorithms");
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");
  const [query, setQuery] = React.useState("");
  const [authUser, setAuthUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      setAuthUser(data.user ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setAuthUser(session?.user ?? null);
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  const displayName =
    (authUser?.user_metadata?.full_name as string | undefined) ??
    (authUser?.user_metadata?.name as string | undefined) ??
    authUser?.email?.split("@")[0] ??
    "Guest Explorer";
  const displayProvider =
    (authUser?.app_metadata?.provider as string | undefined) ?? "guest";
  const accountIdShort = (authUser?.id ?? activeUserId)?.slice(0, 8);

  const totalAlgos = ALGORITHMS.length;
  const completedAlgosCount = ALGORITHMS.filter(
    (a) => algorithmStatus[a.slug] === "mastered"
  ).length;
  const inProgressAlgosCount = ALGORITHMS.filter(
    (a) => algorithmStatus[a.slug] === "in_progress"
  ).length;
  const algoPct =
    totalAlgos > 0 ? Math.round((completedAlgosCount / totalAlgos) * 100) : 0;

  const totalScenarios = SCENARIOS.length;
  const completedScenariosCount = SCENARIOS.filter((s) =>
    solvedScenarios.includes(s.slug)
  ).length;
  const scenarioPct =
    totalScenarios > 0
      ? Math.round((completedScenariosCount / totalScenarios) * 100)
      : 0;

  const totalItems = totalAlgos + totalScenarios;
  const totalCompleted = completedAlgosCount + completedScenariosCount;
  const overallPct =
    totalItems > 0 ? Math.round((totalCompleted / totalItems) * 100) : 0;

  const avgQuizPct = React.useMemo(() => {
    if (quizHistory.length === 0) return null;
    const sum = quizHistory.reduce(
      (acc, q) => acc + (q.total > 0 ? (q.score / q.total) * 100 : 0),
      0
    );
    return Math.round(sum / quizHistory.length);
  }, [quizHistory]);

  const zoneBreakdown = React.useMemo(() => {
    return ZONES.map((z) => {
      const items = ALGORITHMS.filter((a) => a.family === z.id);
      const done = items.filter(
        (a) => algorithmStatus[a.slug] === "mastered"
      ).length;
      const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
      return { zone: z, total: items.length, done, pct };
    });
  }, [algorithmStatus]);

  const groupBreakdown = React.useMemo(() => {
    return SCENARIO_GROUPS.map((g) => {
      const items = SCENARIOS.filter((s) => s.group === g.id);
      const done = items.filter((s) => solvedScenarios.includes(s.slug)).length;
      const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
      return { group: g, total: items.length, done, pct };
    });
  }, [solvedScenarios]);

  const nextRecommendedAlgo = React.useMemo(
    () =>
      ALGORITHMS.find((a) => algorithmStatus[a.slug] !== "mastered") ??
      ALGORITHMS[0],
    [algorithmStatus]
  );

  const nextRecommendedScenario = React.useMemo(
    () =>
      SCENARIOS.find((s) => !solvedScenarios.includes(s.slug)) ?? SCENARIOS[0],
    [solvedScenarios]
  );

  const filteredAlgorithms = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALGORITHMS.filter((a) => {
      const isDone = algorithmStatus[a.slug] === "mastered";
      if (statusFilter === "done" && !isDone) return false;
      if (statusFilter === "remaining" && isDone) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.family.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q)
      );
    });
  }, [algorithmStatus, query, statusFilter]);

  const filteredScenarios = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCENARIOS.filter((s) => {
      const isDone = solvedScenarios.includes(s.slug);
      if (statusFilter === "done" && !isDone) return false;
      if (statusFilter === "remaining" && isDone) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.technique.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q) ||
        String(s.id) === q
      );
    });
  }, [solvedScenarios, query, statusFilter]);

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-8 pb-20 sm:px-6">
      <PageHeader
        title="Progress Report"
        subtitle="See exactly how many algorithms and placement scenarios you've completed, and mark topics done as you finish them."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Profile", href: "/profile" },
          { label: "Progress Report" },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={authMode === "authenticated" ? "lime" : "neutral"}>
              {authMode === "authenticated"
                ? "Cloud Synced"
                : "Saved Locally (Guest)"}
            </Badge>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => window.print()}
              className="print:hidden"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </Button>
          </div>
        }
      />

      {/* 0. Per-User Identity Banner with 3D Study Crystal */}
      <GlassCard className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 sm:px-6">
        <div className="flex items-center gap-4">
          <StudyCrystal3D
            level={level}
            xpPct={Math.round(((xp % 250) / 250) * 100)}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-base font-bold text-[var(--text-primary)]">
                {displayName}&apos;s Study Report
              </span>
              <Badge tone="cyan">Level {level}</Badge>
              <Badge tone={authUser ? "lime" : "neutral"}>
                {authUser ? (
                  <span className="inline-flex items-center gap-1 capitalize">
                    <UserCheck className="h-3 w-3" />
                    {displayProvider} Account
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <UserIcon className="h-3 w-3" />
                    Guest Session
                  </span>
                )}
              </Badge>
              {accountIdShort && (
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  ID: {accountIdShort}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {authUser
                ? `Synced to ${authUser.email} — every algorithm & scenario marked done is saved to your personal account.`
                : "Progress is saved privately in this browser. Sign in anytime to sync this report across devices."}
            </p>
          </div>
        </div>
        {!authUser && (
          <Link href="/login" className="print:hidden">
            <Button variant="secondary" size="sm">
              <span>Sign In to Sync</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        )}
      </GlassCard>

      {/* 1. Top 4 3D-Tilt KPI Summary Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tilt3DCard>
          <GlassCard className="flex h-full flex-col justify-between gap-3 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="font-medium">Algorithms Completed</span>
              <Layers className="h-4 w-4 text-[var(--accent-cyan)]" />
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-[var(--text-primary)]">
                {completedAlgosCount}{" "}
                <span className="text-base font-medium text-[var(--text-muted)]">
                  / {totalAlgos}
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0284C7] transition-all duration-300"
                  style={{ width: `${algoPct}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span>{algoPct}% mastered</span>
              <span>{inProgressAlgosCount} in progress</span>
            </div>
          </GlassCard>
        </Tilt3DCard>

        <Tilt3DCard>
          <GlassCard className="flex h-full flex-col justify-between gap-3 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="font-medium">Scenarios Completed</span>
              <Compass className="h-4 w-4 text-[var(--accent-primary)]" />
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-[var(--text-primary)]">
                {completedScenariosCount}{" "}
                <span className="text-base font-medium text-[var(--text-muted)]">
                  / {totalScenarios}
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FBBF24] to-[#E07A2F] transition-all duration-300"
                  style={{ width: `${scenarioPct}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span>{scenarioPct}% solved</span>
              <span>{totalScenarios - completedScenariosCount} remaining</span>
            </div>
          </GlassCard>
        </Tilt3DCard>

        <Tilt3DCard>
          <GlassCard className="flex h-full flex-col justify-between gap-3 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="font-medium">Overall Readiness</span>
              <Target className="h-4 w-4 text-[var(--accent-lime)]" />
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-[var(--text-primary)]">
                {overallPct}%
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#34D399] to-[#059669] transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {xp} XP (Lvl {level})
              </span>
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-[#FBBF24]" />
                {streak}d streak
              </span>
            </div>
          </GlassCard>
        </Tilt3DCard>

        <Tilt3DCard>
          <GlassCard className="flex h-full flex-col justify-between gap-3 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="font-medium">Quizzes &amp; Study Plan</span>
              <Trophy className="h-4 w-4 text-[#FBBF24]" />
            </div>
            <div className="font-heading text-3xl font-bold text-[var(--text-primary)]">
              {quizHistory.length}{" "}
              <span className="text-base font-medium text-[var(--text-muted)]">
                quizzes
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span>
                {avgQuizPct !== null ? `Avg score: ${avgQuizPct}%` : "No quizzes yet"}
              </span>
              <span>{studyPlanChecks.length} plan tasks</span>
            </div>
          </GlassCard>
        </Tilt3DCard>
      </div>

      {/* 1.5 Unique Interactive Visual Graphs (Concentric Rings + 8-Axis Zone Radar) */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <GlassCard elevated className="flex flex-col justify-between gap-4 rounded-2xl p-6">
          <div>
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              Mastery Rings
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Dual progress rings tracking your algorithm mastery and scenario solving together
            </p>
          </div>
          <ConcentricReadinessRings
            algoPct={algoPct}
            algoDone={completedAlgosCount}
            algoTotal={totalAlgos}
            scenarioPct={scenarioPct}
            scenarioDone={completedScenariosCount}
            scenarioTotal={totalScenarios}
            overallPct={overallPct}
          />
        </GlassCard>

        <GlassCard elevated className="flex flex-col justify-between gap-3 rounded-2xl p-6">
          <div>
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              Zone Mastery Radar
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Your completion balance across all 8 algorithm families
            </p>
          </div>
          <ZoneMasteryRadar
            zones={zoneBreakdown.map((z) => ({
              id: z.zone.id,
              label: z.zone.name.split(" ")[0],
              done: z.done,
              total: z.total,
              pct: z.pct,
              accent: z.zone.accent,
            }))}
          />
        </GlassCard>
      </div>

      {/* 1.7 3D Isometric Algorithm Zone Skyline */}
      <GlassCard elevated className="mb-8 rounded-2xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              3D Zone Progress Skyline
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Each extruded 3D pillar rises inside its zone capacity frame as you mark algorithms done
            </p>
          </div>
          <Badge tone="cyan">
            {completedAlgosCount} / {totalAlgos} Mastered
          </Badge>
        </div>
        <IsometricZoneSkyline
          zones={zoneBreakdown.map((z) => ({
            id: z.zone.id,
            label: z.zone.name.split(" ")[0],
            done: z.done,
            total: z.total,
            pct: z.pct,
            accent: z.zone.accent,
          }))}
        />
      </GlassCard>

      {/* 1.8 Interactive 132-Scenario Completion Mosaic */}
      <GlassCard className="mb-8 min-w-0 overflow-hidden rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              132-Scenario Completion Mosaic
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Each tile (#1–#132) lights up in its pattern group color as you complete it
            </p>
          </div>
          <Badge tone="amber">
            {completedScenariosCount} / {totalScenarios} Solved
          </Badge>
        </div>
        <ScenarioMosaicMatrix
          scenarios={SCENARIOS}
          solvedSlugs={solvedScenarios}
          onToggle={toggleScenarioSolved}
        />
      </GlassCard>

      {/* 2. Smart Next-Step Recommendations */}
      <div className="mb-8 grid min-w-0 gap-4 md:grid-cols-2 print:hidden">
        {nextRecommendedAlgo && (
          <GlassCard className="flex min-w-0 items-center justify-between gap-3 rounded-2xl p-4 sm:gap-4 sm:p-5">
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Next Algorithm to Complete</span>
              </div>
              <div className="font-heading mt-1 truncate text-base font-bold text-[var(--text-primary)]">
                {nextRecommendedAlgo.name}
              </div>
              <p className="truncate text-xs text-[var(--text-muted)]">
                {nextRecommendedAlgo.tagline}
              </p>
            </div>
            <Link
              href={`/algorithms/${nextRecommendedAlgo.slug}`}
              className="shrink-0"
            >
              <Button variant="secondary" size="sm">
                <span>Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </GlassCard>
        )}

        {nextRecommendedScenario && (
          <GlassCard className="flex min-w-0 items-center justify-between gap-3 rounded-2xl p-4 sm:gap-4 sm:p-5">
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <Award className="h-3.5 w-3.5" />
                <span>Next Scenario to Solve</span>
              </div>
              <div className="font-heading mt-1 truncate text-base font-bold text-[var(--text-primary)]">
                #{nextRecommendedScenario.id} {nextRecommendedScenario.title}
              </div>
              <p className="truncate text-xs text-[var(--text-muted)]">
                {nextRecommendedScenario.technique} · {nextRecommendedScenario.level}
              </p>
            </div>
            <Link
              href={`/scenarios/${nextRecommendedScenario.slug}`}
              className="shrink-0"
            >
              <Button variant="secondary" size="sm">
                <span>Solve</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </GlassCard>
        )}
      </div>

      {/* 3. Topic & Group Progress Bars */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <GlassCard className="rounded-2xl p-6">
          <h2 className="font-heading mb-4 text-lg font-bold text-[var(--text-primary)]">
            Algorithms by Zone
          </h2>
          <div className="space-y-3">
            {zoneBreakdown.map(({ zone, total, done, pct }) => (
              <div key={zone.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {zone.name}
                  </span>
                  <span className="font-mono text-[var(--text-muted)]">
                    {done} / {total} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: zone.accent,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="rounded-2xl p-6">
          <h2 className="font-heading mb-4 text-lg font-bold text-[var(--text-primary)]">
            Scenarios by Pattern Group
          </h2>
          <div className="space-y-3">
            {groupBreakdown.map(({ group, total, done, pct }) => (
              <div key={group.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {group.name}
                  </span>
                  <span className="font-mono text-[var(--text-muted)]">
                    {done} / {total} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: group.accent,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* 4. Interactive Complete Checklist (Mark Done for every Algorithm & Scenario) */}
      <GlassCard className="min-w-0 overflow-hidden rounded-2xl p-4 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab("algorithms")}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
                tab === "algorithms"
                  ? "bg-[var(--accent-primary)] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              Algorithms ({completedAlgosCount}/{totalAlgos})
            </button>
            <button
              type="button"
              onClick={() => setTab("scenarios")}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
                tab === "scenarios"
                  ? "bg-[var(--accent-primary)] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              Scenarios ({completedScenariosCount}/{totalScenarios})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  tab === "algorithms"
                    ? "Filter algorithms..."
                    : "Filter scenarios..."
                }
                aria-label="Filter checklist items"
                className="h-9 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
            </div>

            <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-xs">
              {(["all", "done", "remaining"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStatusFilter(f)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 font-medium capitalize transition-colors cursor-pointer",
                    statusFilter === f
                      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {tab === "algorithms" ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {filteredAlgorithms.map((algo) => {
              const isDone = algorithmStatus[algo.slug] === "mastered";
              return (
                <div
                  key={algo.slug}
                  className={cn(
                    "flex min-w-0 items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 transition-colors sm:gap-3 sm:px-4",
                    isDone
                      ? "border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/6"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55"
                  )}
                >
                  <div className="min-w-0">
                    <Link
                      href={`/algorithms/${algo.slug}`}
                      className="font-heading block truncate text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                    >
                      {algo.name}
                    </Link>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      <span className="capitalize">{algo.family}</span>
                      <span>·</span>
                      <span>{algo.difficulty}</span>
                      <span>·</span>
                      <span className="font-mono">{algo.timeAvg}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleAlgorithmDone(algo.slug, algo.name)}
                    aria-pressed={isDone}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      isDone
                        ? "border-[var(--accent-lime)]/45 bg-[var(--accent-lime)]/16 text-[var(--accent-lime)] hover:bg-[var(--accent-lime)]/24"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Done</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Mark Done</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
            {filteredAlgorithms.length === 0 && (
              <p className="col-span-full py-8 text-center text-sm text-[var(--text-muted)]">
                No algorithms match this filter.
              </p>
            )}
          </div>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {filteredScenarios.map((sc) => {
              const isDone = solvedScenarios.includes(sc.slug);
              return (
                <div
                  key={sc.id}
                  className={cn(
                    "flex min-w-0 items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 transition-colors sm:gap-3 sm:px-4",
                    isDone
                      ? "border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/6"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55"
                  )}
                >
                  <div className="min-w-0">
                    <Link
                      href={`/scenarios/${sc.slug}`}
                      className="font-heading block truncate text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                    >
                      #{sc.id} {sc.title}
                    </Link>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      <span className="truncate">{sc.technique}</span>
                      <span>·</span>
                      <span>{sc.level}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleScenarioSolved(sc.slug, sc.title)}
                    aria-pressed={isDone}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      isDone
                        ? "border-[var(--accent-lime)]/45 bg-[var(--accent-lime)]/16 text-[var(--accent-lime)] hover:bg-[var(--accent-lime)]/24"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Done</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Mark Done</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
            {filteredScenarios.length === 0 && (
              <p className="col-span-full py-8 text-center text-sm text-[var(--text-muted)]">
                No scenarios match this filter.
              </p>
            )}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
