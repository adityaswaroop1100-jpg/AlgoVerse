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

type DossierTab = "overview" | "topics" | "roadmap";

const CATEGORIES: ("All" | CompanyCategory)[] = [
  "All",
  "Big Tech",
  "Product & FinTech",
  "Campus & Enterprise",
];

const DOSSIER_TABS: { id: DossierTab; label: string }[] = [
  { id: "overview", label: "1. Rounds & Tips" },
  { id: "topics", label: "2. DSA Topics & Patterns" },
  { id: "roadmap", label: "3. Algo & Scenario Roadmap" },
];

const COMPANY_MONOGRAM: Record<string, string> = {
  google: "G",
  microsoft: "MS",
  amazon: "AZ",
  atlassian: "AT",
  adobe: "AD",
  linkedin: "in",
  "goldman-sachs": "GS",
  oracle: "OR",
  tcs: "TCS",
  infosys: "INF",
};

const SCENARIO_BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));

export function PlacementHubView() {
  const { algorithmStatus, solvedScenarios } = useAppStore();
  const [category, setCategory] = React.useState<"All" | CompanyCategory>("All");
  const [query, setQuery] = React.useState("");
  const [selectedSlug, setSelectedSlug] = React.useState<string>(
    COMPANY_PLACEMENTS[0].slug
  );
  const [activeTab, setActiveTab] = React.useState<DossierTab>("overview");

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

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Placement" }]}
        title="Placement Intelligence"
        subtitle="Verified interview rounds, top DSA topics, and direct study roadmaps for 10 top recruiters."
      />

      {/* Clean Top Controls: Category Filter + Search */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer",
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 text-[var(--accent-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company or topic..."
            className="h-9 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-8.5 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Compact 10-Company Selector Strip */}
      {filteredCompanies.length === 0 ? (
        <GlassCard className="mb-6 rounded-2xl p-6 text-center">
          <p className="text-xs text-[var(--text-secondary)]">
            No companies match &ldquo;{query}&rdquo;.
          </p>
        </GlassCard>
      ) : (
        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {filteredCompanies.map((company) => {
            const isSelected = activeCompany.slug === company.slug;
            const stats = getReadiness(company);
            return (
              <button
                key={company.slug}
                type="button"
                onClick={() => setSelectedSlug(company.slug)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer",
                  isSelected
                    ? "border-[var(--accent-primary)] bg-[var(--bg-glass-strong)] shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-heading text-[10px] font-bold tracking-tight"
                    style={{
                      backgroundColor: `${company.accentColor}22`,
                      color: company.accentColor,
                      border: `1px solid ${company.accentColor}40`,
                    }}
                  >
                    {COMPANY_MONOGRAM[company.slug] ?? company.name[0]}
                  </span>
                  <span className="truncate font-heading text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                    {company.name}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                  {stats.pct}%
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Company Overview Header + Focused 3-Tab Switcher */}
      <GlassCard className="mb-6 rounded-[24px] p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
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

            <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {activeCompany.name} Placement Blueprint
            </h2>
            <p className="mt-2.5 max-w-3xl text-[15px] leading-[1.68] text-[var(--text-secondary)]">
              {activeCompany.overview}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 p-4 lg:w-56">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Your Readiness
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span
                className="font-heading text-3xl font-bold"
                style={{ color: activeCompany.accentColor }}
              >
                {activeStats.pct}%
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                ({activeStats.algosDone + activeStats.scensDone}/
                {activeStats.algosTotal + activeStats.scensTotal})
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]/60">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${activeStats.pct}%`,
                  backgroundColor: activeCompany.accentColor,
                }}
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
          {DOSSIER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition cursor-pointer",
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

      {/* TAB 1: Rounds & Insider Tips */}
      {activeTab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="rounded-[22px] p-6 lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[var(--accent-cyan)]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                OA &amp; Interview Round Structure
              </h3>
            </div>
            <ol className="relative space-y-4 border-l border-[var(--border-subtle)] pl-5">
              {activeCompany.interviewRounds.map((r, i) => (
                <li key={r.round} className="relative">
                  <span className="absolute -left-[29px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--accent-cyan)]/40 bg-[var(--bg-surface)] font-mono text-[10px] font-bold text-[var(--accent-cyan)]">
                    {i + 1}
                  </span>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-heading text-[15px] font-bold text-[var(--text-primary)] sm:text-base">
                        {r.round}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                        {r.format}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-[1.65] text-[var(--text-secondary)]">
                      {r.focus}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </GlassCard>

          <GlassCard className="rounded-[22px] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-[var(--accent-rose)]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Insider Prep Tips
              </h3>
            </div>
            <ul className="space-y-3.5 text-[14.5px] leading-[1.65] text-[var(--text-secondary)]">
              {activeCompany.insiderTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-rose)]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      )}

      {/* TAB 2: Most Asked DSA Topics & Signature Patterns */}
      {activeTab === "topics" && (
        <div className="flex flex-col gap-6">
          <GlassCard className="rounded-[22px] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--accent-amber)]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Most Asked DSA Topics
              </h3>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {activeCompany.topTopics.map((t) => (
                <div
                  key={t.topic}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-heading text-[15px] font-bold text-[var(--text-primary)]">
                      {t.topic}
                    </span>
                    <Badge
                      className={cn(
                        "text-[11px]",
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
                  <p className="mt-2 text-sm leading-[1.65] text-[var(--text-secondary)]">
                    {t.whyAsked}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="rounded-[22px] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-[var(--accent-lime)]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Signature Interview Patterns
              </h3>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {activeCompany.signaturePatterns.map((p) => (
                <div
                  key={p.problemTheme}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 p-4 sm:p-5"
                >
                  <div>
                    <p className="font-heading text-[15px] font-bold leading-snug text-[var(--text-primary)]">
                      {p.problemTheme}
                    </p>
                    <p className="mt-2 font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                      → {p.pattern}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-[1.62] text-[var(--text-secondary)]">
                    {p.note}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 3: Must-Master Algorithms & High-Yield Scenarios */}
      {activeTab === "roadmap" && (
        <div className="flex flex-col gap-6">
          <GlassCard className="rounded-[22px] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-[var(--accent-primary)]" />
                <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  Must-Master Algorithms ({activeStats.algosDone}/{activeStats.algosTotal})
                </h3>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 hover:border-[var(--border-strong)]"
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
                  High-Yield Placement Scenarios ({activeStats.scensDone}/{activeStats.scensTotal})
                </h3>
              </div>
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
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 hover:border-[var(--border-strong)]"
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
        </div>
      )}
    </div>
  );
}
