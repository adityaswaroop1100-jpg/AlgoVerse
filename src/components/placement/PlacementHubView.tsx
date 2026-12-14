"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Layers,
  Lightbulb,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  COMPANY_PLACEMENTS,
  type CompanyCategory,
  type CompanyPlacementProfile,
} from "@/data/companyPlacements";
import { getAlgorithmBySlug } from "@/data/algorithms";
import { SCENARIOS } from "@/data/scenarios";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

type DossierTab = "all" | "rounds" | "patterns" | "roadmap";

const CATEGORIES: ("All" | CompanyCategory)[] = [
  "All",
  "Big Tech",
  "Product & FinTech",
  "Campus & Enterprise",
];

const DOSSIER_TABS: { id: DossierTab; label: string }[] = [
  { id: "all", label: "Full Blueprint" },
  { id: "rounds", label: "Rounds & Topics" },
  { id: "patterns", label: "Patterns & Tips" },
  { id: "roadmap", label: "Algo & Scenario Roadmap" },
];

const SCENARIO_BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));

export function PlacementHubView() {
  const { algorithmStatus, solvedScenarios } = useAppStore();
  const [category, setCategory] = React.useState<"All" | CompanyCategory>("All");
  const [query, setQuery] = React.useState("");
  const [selectedSlug, setSelectedSlug] = React.useState<string>(
    COMPANY_PLACEMENTS[0].slug
  );
  const [activeTab, setActiveTab] = React.useState<DossierTab>("all");

  const filteredCompanies = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPANY_PLACEMENTS.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.rolesTargeted.toLowerCase().includes(q) ||
        c.topTopics.some((t) => t.topic.toLowerCase().includes(q)) ||
        c.signaturePatterns.some(
          (p) =>
            p.problemTheme.toLowerCase().includes(q) ||
            p.pattern.toLowerCase().includes(q)
        )
      );
    });
  }, [category, query]);

  const activeCompany: CompanyPlacementProfile =
    filteredCompanies.find((c) => c.slug === selectedSlug) ??
    filteredCompanies[0] ??
    COMPANY_PLACEMENTS[0];

  const getReadiness = React.useCallback(
    (company: CompanyPlacementProfile) => {
      const algosDone = company.mustMasterAlgorithmSlugs.filter(
        (s) => algorithmStatus[s] === "mastered"
      ).length;
      const scensDone = company.mustSolveScenarioIds.filter((id) => {
        const sc = SCENARIO_BY_ID.get(id);
        return sc ? solvedScenarios.includes(sc.slug) : false;
      }).length;
      const total =
        company.mustMasterAlgorithmSlugs.length +
        company.mustSolveScenarioIds.length;
      const done = algosDone + scensDone;
      return {
        algosDone,
        algosTotal: company.mustMasterAlgorithmSlugs.length,
        scensDone,
        scensTotal: company.mustSolveScenarioIds.length,
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
      };
    },
    [algorithmStatus, solvedScenarios]
  );

  const activeStats = getReadiness(activeCompany);

  const showRounds = activeTab === "all" || activeTab === "rounds";
  const showPatterns = activeTab === "all" || activeTab === "patterns";
  const showRoadmap = activeTab === "all" || activeTab === "roadmap";

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Placement" }]}
        title="Placement Intelligence"
        subtitle="Verified interview rounds, high-frequency DSA topics, and direct AlgoVerse roadmaps for 10 top campus & tech recruiters."
      />

      {/* Split Workspace: Sticky Company Directory (Left) + Dossier (Right) */}
      <div className="grid gap-6 lg:grid-cols-[290px_1fr] lg:items-start">
        {/* Left Directory Rail */}
        <aside className="flex flex-col gap-3 lg:sticky lg:top-20">
          <GlassCard className="rounded-2xl p-3.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter company or topic..."
                className="h-9 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-8.5 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                const shortLabel =
                  cat === "Product & FinTech"
                    ? "Product"
                    : cat === "Campus & Enterprise"
                      ? "Campus"
                      : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition",
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 text-[var(--accent-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </GlassCard>

          {/* Company List */}
          {filteredCompanies.length === 0 ? (
            <GlassCard className="rounded-2xl p-5 text-center">
              <p className="text-xs text-[var(--text-secondary)]">
                No match for &ldquo;{query}&rdquo;.
              </p>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {filteredCompanies.map((company) => {
                const isSelected = activeCompany.slug === company.slug;
                const stats = getReadiness(company);
                return (
                  <button
                    key={company.slug}
                    type="button"
                    onClick={() => setSelectedSlug(company.slug)}
                    className={cn(
                      "group flex flex-col gap-2 rounded-2xl border p-3.5 text-left transition-all",
                      isSelected
                        ? "border-[var(--accent-primary)] bg-[var(--bg-glass-strong)] shadow-sm"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-[var(--border-strong)]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: company.accentColor }}
                        />
                        <span className="truncate font-heading text-sm font-bold text-[var(--text-primary)]">
                          {company.name}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                        {stats.pct}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
                      <span className="truncate">{company.difficultyBand}</span>
                      <span className="shrink-0 font-mono">
                        {stats.algosDone + stats.scensDone}/
                        {stats.algosTotal + stats.scensTotal}
                      </span>
                    </div>

                    <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]/60">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${stats.pct}%`,
                          backgroundColor: company.accentColor,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right Company Dossier */}
        <div className="flex min-w-0 flex-col gap-5">
          {/* Header Banner */}
          <GlassCard className="rounded-[24px] p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <Badge
                    className="border-transparent text-xs font-semibold"
                    style={{
                      backgroundColor: `${activeCompany.accentColor}20`,
                      color: activeCompany.accentColor,
                    }}
                  >
                    {activeCompany.category}
                  </Badge>
                  <Badge className="border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                    <Briefcase className="mr-1 h-3 w-3" />
                    {activeCompany.rolesTargeted}
                  </Badge>
                  <Badge className="border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                    <Target className="mr-1 h-3 w-3" />
                    {activeCompany.difficultyBand}
                  </Badge>
                </div>

                <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {activeCompany.name} Placement Blueprint
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeCompany.overview}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-4 xl:w-60">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Track Readiness
                </span>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span
                    className="font-heading text-3xl font-bold"
                    style={{ color: activeCompany.accentColor }}
                  >
                    {activeStats.pct}%
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    ready
                  </span>
                </div>
                <div className="mt-2.5 space-y-1 text-xs text-[var(--text-secondary)]">
                  <div className="flex justify-between">
                    <span>Must-Master Algos</span>
                    <span className="font-mono font-semibold text-[var(--text-primary)]">
                      {activeStats.algosDone}/{activeStats.algosTotal}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Key Scenarios</span>
                    <span className="font-mono font-semibold text-[var(--text-primary)]">
                      {activeStats.scensDone}/{activeStats.scensTotal}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Section View Switcher */}
            <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
              {DOSSIER_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </GlassCard>

          {/* Section 1: Rounds Timeline + Most Asked DSA Topics */}
          {showRounds && (
            <div className="grid gap-5 xl:grid-cols-2">
              <GlassCard className="rounded-[22px] p-6">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[var(--accent-cyan)]" />
                  <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                    OA &amp; Interview Rounds
                  </h3>
                </div>
                <ol className="relative space-y-4 border-l border-[var(--border-subtle)] pl-5">
                  {activeCompany.interviewRounds.map((r, i) => (
                    <li key={r.round} className="relative">
                      <span className="absolute -left-[29px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--accent-cyan)]/40 bg-[var(--bg-surface)] font-mono text-[10px] font-bold text-[var(--accent-cyan)]">
                        {i + 1}
                      </span>
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-heading text-sm font-bold text-[var(--text-primary)]">
                            {r.round}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                            {r.format}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {r.focus}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </GlassCard>

              <GlassCard className="rounded-[22px] p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[var(--accent-amber)]" />
                  <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                    Most Asked DSA Topics
                  </h3>
                </div>
                <div className="space-y-3">
                  {activeCompany.topTopics.map((t) => (
                    <div
                      key={t.topic}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {t.topic}
                        </span>
                        <Badge
                          className={cn(
                            "text-[10px]",
                            t.frequency === "Very High"
                              ? "border-[var(--accent-lime)]/40 bg-[var(--accent-lime)]/12 text-[var(--accent-lime)]"
                              : t.frequency === "High"
                                ? "border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/12 text-[var(--accent-cyan)]"
                                : "border-[var(--accent-amber)]/40 bg-[var(--accent-amber)]/12 text-[var(--accent-amber)]"
                          )}
                        >
                          {t.frequency}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {t.whyAsked}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {/* Section 2: Signature Patterns + Insider Tips */}
          {showPatterns && (
            <div className="grid gap-5 xl:grid-cols-3">
              <GlassCard className="rounded-[22px] p-6 xl:col-span-2">
                <div className="mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-[var(--accent-lime)]" />
                  <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                    Signature Interview Patterns
                  </h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {activeCompany.signaturePatterns.map((p) => (
                    <div
                      key={p.problemTheme}
                      className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-4"
                    >
                      <div>
                        <p className="text-xs font-semibold leading-snug text-[var(--text-primary)]">
                          {p.problemTheme}
                        </p>
                        <p className="mt-1.5 font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                          → {p.pattern}
                        </p>
                      </div>
                      <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {p.note}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="rounded-[22px] p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-[var(--accent-rose)]" />
                  <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                    Insider Prep Tips
                  </h3>
                </div>
                <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activeCompany.insiderTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-rose)]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          )}

          {/* Section 3: Actionable AlgoVerse Roadmap */}
          {showRoadmap && (
            <>
              <GlassCard className="rounded-[22px] p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-[var(--accent-primary)]" />
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      Must-Master Algorithms for {activeCompany.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {activeStats.algosDone} of {activeStats.algosTotal} completed
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {activeCompany.mustMasterAlgorithmSlugs.map((slug) => {
                    const algo = getAlgorithmBySlug(slug);
                    if (!algo) return null;
                    const isDone = algorithmStatus[slug] === "mastered";
                    return (
                      <Link
                        key={slug}
                        href={`/algorithms/${slug}`}
                        className={cn(
                          "group flex items-center justify-between rounded-xl border p-3.5 transition hover:-translate-y-0.5",
                          isDone
                            ? "border-[var(--accent-lime)]/40 bg-[var(--accent-lime)]/10"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)]"
                        )}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="flex items-center gap-1.5">
                            {isDone && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-lime)]" />
                            )}
                            <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
                              {algo.name}
                            </span>
                          </div>
                          <span className="mt-0.5 block font-mono text-[11px] text-[var(--text-muted)]">
                            {algo.timeAvg}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    );
                  })}
                </div>
              </GlassCard>

              <GlassCard className="rounded-[22px] p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Compass className="h-5 w-5 text-[var(--accent-cyan)]" />
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      High-Yield Placement Scenarios for {activeCompany.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {activeStats.scensDone} of {activeStats.scensTotal} solved
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {activeCompany.mustSolveScenarioIds.map((id) => {
                    const sc = SCENARIO_BY_ID.get(id);
                    if (!sc) return null;
                    const isSolved = solvedScenarios.includes(sc.slug);
                    return (
                      <Link
                        key={id}
                        href={`/scenarios/${sc.slug}`}
                        className={cn(
                          "group flex flex-col justify-between rounded-xl border p-4 transition hover:-translate-y-0.5",
                          isSolved
                            ? "border-[var(--accent-lime)]/40 bg-[var(--accent-lime)]/10"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)]"
                        )}
                      >
                        <div>
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                              #{sc.id} · {sc.level}
                            </span>
                            {isSolved && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
                            )}
                          </div>
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {sc.title}
                          </p>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--accent-cyan)]">
                          <span className="truncate font-mono font-medium">
                            {sc.technique}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </GlassCard>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
