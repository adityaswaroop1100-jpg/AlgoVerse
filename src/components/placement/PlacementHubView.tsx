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

const CATEGORIES: ("All" | CompanyCategory)[] = [
  "All",
  "Big Tech",
  "Product & FinTech",
  "Campus & Enterprise",
];

const SCENARIO_BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));

export function PlacementHubView() {
  const { algorithmStatus, solvedScenarios } = useAppStore();
  const [category, setCategory] = React.useState<"All" | CompanyCategory>("All");
  const [query, setQuery] = React.useState("");
  const [selectedSlug, setSelectedSlug] = React.useState<string>(
    COMPANY_PLACEMENTS[0].slug
  );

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
        subtitle="Authentic, company-verified interview rounds, high-frequency DSA topics, and direct AlgoVerse algorithm & scenario roadmaps for 10 top recruiters."
      />

      {/* Filter & Search Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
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
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company, topic, or pattern..."
            className="h-9 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* 10 Company Selector Grid */}
      {filteredCompanies.length === 0 ? (
        <GlassCard className="mb-8 rounded-2xl p-8 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No companies match &ldquo;{query}&rdquo;. Clear the search to view all 10 recruiters.
          </p>
        </GlassCard>
      ) : (
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {filteredCompanies.map((company) => {
            const isSelected = activeCompany.slug === company.slug;
            const stats = getReadiness(company);
            return (
              <button
                key={company.slug}
                type="button"
                onClick={() => setSelectedSlug(company.slug)}
                className={cn(
                  "group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all",
                  isSelected
                    ? "border-[var(--accent-primary)] bg-[var(--bg-glass-strong)] shadow-[0_8px_28px_-8px_rgba(0,0,0,0.35)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                )}
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: company.accentColor }}
                    />
                    <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                      {stats.pct}% ready
                    </span>
                  </div>
                  <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                    {company.name}
                  </h2>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-muted)]">
                    {company.category}
                  </p>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]/60">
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

      {/* Active Company Dossier */}
      <div className="flex flex-col gap-6">
        {/* Hero Overview Card */}
        <GlassCard className="rounded-[24px] p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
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
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {activeCompany.overview}
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-4 lg:w-64">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Your {activeCompany.name} Readiness
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span
                  className="font-heading text-3xl font-bold"
                  style={{ color: activeCompany.accentColor }}
                >
                  {activeStats.pct}%
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  track complete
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
        </GlassCard>

        {/* Rounds + Top Topics */}
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard className="rounded-[22px] p-6">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[#22D3EE]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                OA &amp; Interview Round Structure
              </h3>
            </div>
            <div className="space-y-3">
              {activeCompany.interviewRounds.map((r, i) => (
                <div
                  key={r.round}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-heading text-sm font-bold text-[var(--text-primary)]">
                      {i + 1}. {r.round}
                    </span>
                    <span className="font-mono text-[11px] text-[#22D3EE]">
                      {r.format}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {r.focus}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="rounded-[22px] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#FBBF24]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Most Asked DSA Topics
              </h3>
            </div>
            <div className="space-y-3">
              {activeCompany.topTopics.map((t) => (
                <div
                  key={t.topic}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {t.topic}
                    </span>
                    <Badge
                      className={cn(
                        "text-[10px]",
                        t.frequency === "Very High"
                          ? "border-[#A3E635]/40 bg-[#A3E635]/12 text-[#A3E635]"
                          : t.frequency === "High"
                            ? "border-[#22D3EE]/40 bg-[#22D3EE]/12 text-[#22D3EE]"
                            : "border-[#FBBF24]/40 bg-[#FBBF24]/12 text-[#FBBF24]"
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

        {/* Signature Patterns + Insider Tips */}
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="rounded-[22px] p-6 lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-[#A3E635]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Signature Problem Patterns
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {activeCompany.signaturePatterns.map((p) => (
                <div
                  key={p.problemTheme}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 p-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      {p.problemTheme}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] font-semibold text-[#22D3EE]">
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
              <Lightbulb className="h-5 w-5 text-[#FB7185]" />
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Insider Tips
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {activeCompany.insiderTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB7185]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* Must-Master Algorithms */}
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

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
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
                      ? "border-[#A3E635]/40 bg-[#A3E635]/8"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-strong)]"
                  )}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      {isDone && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#A3E635]" />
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

        {/* High-Yield Scenarios */}
        <GlassCard className="rounded-[22px] p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#22D3EE]" />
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
                      ? "border-[#A3E635]/40 bg-[#A3E635]/8"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-strong)]"
                  )}
                >
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                        #{sc.id} · {sc.level}
                      </span>
                      {isSolved && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#A3E635]" />
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {sc.title}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#22D3EE]">
                    <span className="truncate font-mono">{sc.technique}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
