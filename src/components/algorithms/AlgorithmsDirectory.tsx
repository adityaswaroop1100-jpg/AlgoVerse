"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  CheckCircle2,
  Coins,
  Compass,
  Flame,
  GitBranch,
  Grid3X3,
  Hash,
  Network,
  PlayCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  ALGORITHMS,
  type AlgoDifficulty,
  type AlgoTier,
} from "@/data/algorithms";
import { ZONES, ZONE_MAP, type ZoneId, type ZoneMeta } from "@/lib/zones";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { FilterChips, type ChipOption } from "@/components/shared/FilterChips";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

type SortOption = "exam" | "difficulty" | "az";

const ZONE_ICONS: Record<
  ZoneMeta["icon"],
  React.ComponentType<{ className?: string }>
> = {
  ArrowUpDown,
  Search,
  Network,
  GitBranch,
  Grid3X3,
  Coins,
  Compass,
  Hash,
};

const DIFF_ORDER: Record<AlgoDifficulty, number> = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

const DIFF_DOT: Record<AlgoDifficulty, string> = {
  Easy: "#A3E635",
  Medium: "#FBBF24",
  Hard: "#FB7185",
};

const TIER_OPTIONS: ChipOption<"all" | AlgoTier>[] = [
  { value: "all", label: "All Tiers" },
  { value: "must-know", label: "Must-Know", accent: "#E07A2F" },
  { value: "important", label: "Important", accent: "#38BDF8" },
  { value: "good-to-know", label: "Good-to-know", accent: "#94A3B8" },
];

export function AlgorithmsDirectory() {
  const searchParams = useSearchParams();
  const initialFamily = (searchParams.get("family") as ZoneId | null) ?? "all";
  const initialTier = (searchParams.get("tier") as AlgoTier | null) ?? "all";

  const algorithmStatus = useAppStore((s) => s.algorithmStatus);
  const toggleAlgorithmDone = useAppStore((s) => s.toggleAlgorithmDone);

  const [query, setQuery] = React.useState("");
  const [family, setFamily] = React.useState<"all" | ZoneId>(
    initialFamily in ZONE_MAP ? initialFamily : "all"
  );
  const [tier, setTier] = React.useState<"all" | AlgoTier>(
    initialTier === "must-know" ||
      initialTier === "important" ||
      initialTier === "good-to-know"
      ? initialTier
      : "all"
  );
  const [sortBy, setSortBy] = React.useState<SortOption>("exam");

  const familyOptions: ChipOption<"all" | ZoneId>[] = React.useMemo(
    () => [
      { value: "all", label: "All Families", count: ALGORITHMS.length },
      ...ZONES.map((z) => ({
        value: z.id,
        label: z.name.split(" ")[0],
        accent: z.accent,
        count: ALGORITHMS.filter((a) => a.family === z.id).length,
      })),
    ],
    []
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALGORITHMS.filter((algo) => {
      if (family !== "all" && algo.family !== family) return false;
      if (tier !== "all" && algo.tier !== tier) return false;
      if (
        q &&
        !algo.name.toLowerCase().includes(q) &&
        !algo.tagline.toLowerCase().includes(q) &&
        !ZONE_MAP[algo.family].name.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "exam") {
        if (b.examFrequency !== a.examFrequency) {
          return b.examFrequency - a.examFrequency;
        }
        return a.status === "ready" ? -1 : b.status === "ready" ? 1 : 0;
      }
      if (sortBy === "difficulty") {
        return DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty];
      }
      return a.name.localeCompare(b.name);
    });
  }, [query, family, tier, sortBy]);

  const mustKnowCount = ALGORITHMS.filter((a) => a.tier === "must-know").length;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6">
      <PageHeader
        title="Algorithms"
        subtitle="Learn every exam and placement algorithm with clear intuition, complexity guides, and interactive visuals."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Algorithms" }]}
      />

      {/* Must-Know 40 Banner */}
      <GlassCard
        elevated
        glow="primary"
        className="mb-8 flex flex-col items-start justify-between gap-4 rounded-[24px] p-5 sm:flex-row sm:items-center sm:p-6"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/14 text-[var(--accent-primary)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                The Must-Know Core List
              </h2>
              <Badge tone="violet">{mustKnowCount} High-Yield Topics</Badge>
            </div>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Short on time before exams or placements? Focus on Tier 1 algorithms
              that appear in 90% of tests.
            </p>
          </div>
        </div>

        <Button
          variant={tier === "must-know" ? "secondary" : "primary"}
          size="md"
          onClick={() =>
            setTier((prev) => (prev === "must-know" ? "all" : "must-know"))
          }
          className="shrink-0"
        >
          <span>
            {tier === "must-know" ? "Showing Must-Know" : "Filter Must-Know"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </GlassCard>

      {/* Search + Sort + Filters */}
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search algorithms (e.g. Dijkstra, Merge Sort, Knapsack)..."
              aria-label="Search algorithms"
              className="h-11 w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="algo-sort"
              className="text-xs font-medium text-[var(--text-muted)] whitespace-nowrap"
            >
              Sort by
            </label>
            <select
              id="algo-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-11 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
            >
              <option value="exam">Most asked in exams</option>
              <option value="difficulty">Difficulty (Easy → Hard)</option>
              <option value="az">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>

        <FilterChips
          label="Filter by algorithm family"
          options={familyOptions}
          value={family}
          onChange={setFamily}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterChips
            label="Filter by study tier"
            options={TIER_OPTIONS}
            value={tier}
            onChange={setTier}
          />
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Showing {filtered.length} of {ALGORITHMS.length}
          </span>
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <GlassCard className="flex flex-col items-center gap-3 rounded-[24px] p-12 text-center">
          <Search className="h-8 w-8 text-[var(--text-muted)]" />
          <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
            No matching algorithms
          </h3>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Try clearing your search or switching back to All Families and All Tiers.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setQuery("");
              setFamily("all");
              setTier("all");
            }}
          >
            Reset filters
          </Button>
        </GlassCard>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((algo) => {
            const zone = ZONE_MAP[algo.family];
            const Icon = ZONE_ICONS[zone.icon];
            const status = algorithmStatus[algo.slug] ?? "new";

            return (
              <Link key={algo.slug} href={`/algorithms/${algo.slug}`} className="group">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="h-full"
                >
                  <GlassCard className="flex h-full flex-col justify-between gap-4 rounded-[22px] p-5 transition-all group-hover:border-[var(--border-strong)] group-hover:shadow-[var(--glow-primary)]">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border"
                        style={{
                          backgroundColor: zone.accentSoft,
                          borderColor: `${zone.accent}44`,
                          color: zone.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {algo.status === "ready" ? (
                          <Badge tone="lime">
                            <PlayCircle className="h-3 w-3" />
                            Interactive
                          </Badge>
                        ) : (
                          <Badge tone="neutral">Guide Ready</Badge>
                        )}
                        {status === "mastered" && (
                          <Badge tone="lime">Done</Badge>
                        )}
                        {status === "in_progress" && (
                          <Badge tone="cyan">In progress</Badge>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleAlgorithmDone(algo.slug, algo.name);
                          }}
                          aria-pressed={status === "mastered"}
                          title={status === "mastered" ? "Mark as not done" : "Mark as done"}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer",
                            status === "mastered"
                              ? "border-[var(--accent-lime)]/40 bg-[var(--accent-lime)]/14 text-[var(--accent-lime)]"
                              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                          )}
                        >
                          {status === "mastered" ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Check className="h-3 w-3" />
                          )}
                          <span>{status === "mastered" ? "Completed" : "Mark Done"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                        {algo.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {algo.tagline}
                      </p>
                    </div>

                    {/* Metadata row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                          {algo.timeAvg}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: DIFF_DOT[algo.difficulty] }}
                          />
                          {algo.difficulty}
                        </span>
                      </div>

                      {/* Exam frequency flames */}
                      <div
                        className="flex items-center gap-0.5"
                        title={`Exam frequency: ${algo.examFrequency}/5`}
                        aria-label={`Exam frequency ${algo.examFrequency} out of 5`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Flame
                            key={i}
                            className={cn(
                              "h-3.5 w-3.5",
                              i < algo.examFrequency
                                ? "fill-[#FBBF24] text-[#FBBF24]"
                                : "text-[var(--border-strong)]"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
