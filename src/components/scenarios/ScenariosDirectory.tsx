"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Search,
  Shuffle,
  X,
} from "lucide-react";
import {
  SCENARIO_GROUPS,
  SCENARIO_GROUP_MAP,
  type ScenarioGroupId,
} from "@/data/scenarioGroups";
import {
  SCENARIOS,
  type ScenarioItem,
  type ScenarioLevel,
} from "@/data/scenarios";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { FilterChips, type ChipOption } from "@/components/shared/FilterChips";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

type SortMode = "handbook" | "level" | "az";

const LEVEL_ORDER: Record<ScenarioLevel, number> = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

const LEVEL_DOT: Record<ScenarioLevel, string> = {
  Easy: "#34D399",
  Medium: "#FBBF24",
  Hard: "#FB7185",
};

const LEVEL_OPTIONS: ChipOption<"all" | ScenarioLevel>[] = [
  { value: "all", label: "Any Level" },
  { value: "Easy", label: "Easy", accent: "#34D399" },
  { value: "Medium", label: "Medium", accent: "#FBBF24" },
  { value: "Hard", label: "Hard", accent: "#FB7185" },
];

export function ScenariosDirectory() {
  const router = useRouter();
  const solvedScenarios = useAppStore((s) => s.solvedScenarios);

  const [query, setQuery] = React.useState("");
  const [groupFilter, setGroupFilter] = React.useState<"all" | ScenarioGroupId>(
    "all"
  );
  const [levelFilter, setLevelFilter] = React.useState<"all" | ScenarioLevel>(
    "all"
  );
  const [techniqueFilter, setTechniqueFilter] = React.useState("all");
  const [onlyCompanyTagged, setOnlyCompanyTagged] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortMode>("handbook");
  const [collapsedGroups, setCollapsedGroups] = React.useState<
    Record<string, boolean>
  >({});

  const allTechniques = React.useMemo(() => {
    return Array.from(new Set(SCENARIOS.map((s) => s.technique))).sort((a, b) =>
      a.localeCompare(b)
    );
  }, []);

  const groupChips: ChipOption<"all" | ScenarioGroupId>[] = React.useMemo(
    () => [
      { value: "all", label: "All Groups", count: SCENARIOS.length },
      ...SCENARIO_GROUPS.map((g) => ({
        value: g.id,
        label: g.name,
        accent: g.accent,
        count: g.range[1] - g.range[0] + 1,
      })),
    ],
    []
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCENARIOS.filter((s) => {
      if (groupFilter !== "all" && s.group !== groupFilter) return false;
      if (levelFilter !== "all" && s.level !== levelFilter) return false;
      if (techniqueFilter !== "all" && s.technique !== techniqueFilter)
        return false;
      if (onlyCompanyTagged && s.seenIn.length === 0) return false;
      if (q) {
        const hay = `${s.id} ${s.title} ${s.story} ${s.technique} ${s.clues.join(" ")} ${s.seenIn.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "level") {
        const diff = LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level];
        return diff !== 0 ? diff : a.id - b.id;
      }
      if (sortBy === "az") {
        return a.title.localeCompare(b.title);
      }
      return a.id - b.id;
    });
  }, [query, groupFilter, levelFilter, techniqueFilter, onlyCompanyTagged, sortBy]);

  const showGrouped = sortBy === "handbook" && !query.trim();

  const handleRandomScenario = () => {
    const pool = filtered.length > 0 ? filtered : SCENARIOS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) router.push(`/scenarios/${pick.slug}`);
  };

  const toggleGroupCollapse = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6">
      <PageHeader
        title="Which algorithm fits?"
        subtitle="132 real placement & exam scenarios. Use the 5-step method — Read, spot Clues, check Constraints, Shortlist & eliminate, then Solve and test the Twist."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Scenarios" }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="lime">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {solvedScenarios.length} / {SCENARIOS.length} Solved
            </Badge>
            <Button variant="secondary" size="sm" onClick={handleRandomScenario}>
              <Shuffle className="h-3.5 w-3.5" />
              <span>Random Scenario</span>
            </Button>
          </div>
        }
      />

      {/* Clean Single-Toolbar Filter Bar */}
      <div className="mb-7 flex flex-col gap-3">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${SCENARIOS.length} scenarios by title, clue, or technique...`}
              aria-label="Search scenarios"
              className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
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

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by topic group"
              value={groupFilter}
              onChange={(e) =>
                setGroupFilter(e.target.value as "all" | ScenarioGroupId)
              }
              className="h-10 max-w-[200px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
            >
              <option value="all">All Topics ({SCENARIOS.length})</option>
              {SCENARIO_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by technique"
              value={techniqueFilter}
              onChange={(e) => setTechniqueFilter(e.target.value)}
              className="h-10 max-w-[185px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
            >
              <option value="all">All Techniques</option>
              {allTechniques.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort scenarios"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
            >
              <option value="handbook">Order (#1–{SCENARIOS.length})</option>
              <option value="level">Level (Easy → Hard)</option>
              <option value="az">Alphabetical (A–Z)</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlyCompanyTagged((v) => !v)}
              aria-pressed={onlyCompanyTagged}
              title="Commonly reported in public compilations, not guaranteed."
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap",
                onlyCompanyTagged
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>Company Tagged</span>
            </button>
          </div>
        </div>

        {/* Level Chips + Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterChips
            label="Filter by difficulty level"
            options={LEVEL_OPTIONS}
            value={levelFilter}
            onChange={setLevelFilter}
          />
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {filtered.length} / {SCENARIOS.length} scenarios
          </span>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <GlassCard className="flex flex-col items-center gap-3 rounded-2xl p-12 text-center">
          <Search className="h-7 w-7 text-[var(--text-muted)]" />
          <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
            No matching scenarios
          </h3>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Try clearing your search or resetting the group, level, and technique filters.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setQuery("");
              setGroupFilter("all");
              setLevelFilter("all");
              setTechniqueFilter("all");
              setOnlyCompanyTagged(false);
            }}
          >
            Reset all filters
          </Button>
        </GlassCard>
      ) : showGrouped ? (
        /* Collapsible 11 Group Sections */
        <div className="flex flex-col gap-8">
          {SCENARIO_GROUPS.map((group) => {
            const items = filtered.filter((s) => s.group === group.id);
            if (items.length === 0) return null;
            const collapsed = !!collapsedGroups[group.id];

            return (
              <section
                key={group.id}
                aria-labelledby={`group-${group.id}`}
                className="flex flex-col gap-4"
              >
                <div
                  className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)]/80 px-5 py-4 backdrop-blur-md"
                  style={{ borderLeftWidth: "3px", borderLeftColor: group.accent }}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: group.accent }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                        {group.partLabel} · #{group.range[0]}–{group.range[1]}
                      </span>
                    </div>
                    <h2
                      id={`group-${group.id}`}
                      className="font-heading mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
                    >
                      {group.name}
                    </h2>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                      {group.intro}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleGroupCollapse(group.id)}
                    aria-expanded={!collapsed}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>
                      {collapsed ? `Show ${items.length}` : "Collapse"}
                    </span>
                    {collapsed ? (
                      <ChevronDown className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronUp className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {!collapsed && (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((scenario) => (
                      <ScenarioCard
                        key={scenario.id}
                        scenario={scenario}
                        solved={solvedScenarios.includes(scenario.slug)}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        /* Flat Sorted / Searched Grid */
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((scenario) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              solved={solvedScenarios.includes(scenario.slug)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ScenarioCard({
  scenario,
  solved,
}: {
  scenario: ScenarioItem;
  solved: boolean;
}) {
  const group = SCENARIO_GROUP_MAP[scenario.group];
  const toggleScenarioSolved = useAppStore((s) => s.toggleScenarioSolved);

  return (
    <Link href={`/scenarios/${scenario.slug}`} className="group">
      <GlassCard
        className="flex h-full flex-col justify-between gap-4 rounded-2xl p-5 transition-all group-hover:-translate-y-0.5 group-hover:border-[var(--accent-primary)]"
        style={{ borderTopColor: `${group.accent}55` }}
      >
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
              #{scenario.id}
            </span>
            <div className="flex items-center gap-2">
              {solved && (
                <span
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-lime)]"
                  title="Marked solved locally"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Solved
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: LEVEL_DOT[scenario.level] }}
                  aria-hidden="true"
                />
                {scenario.level}
              </span>
            </div>
          </div>

          <h3 className="font-heading text-[17px] font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
            {scenario.title}
          </h3>

          <p className="min-h-[2.75rem] line-clamp-2 text-[13.5px] leading-[1.58] text-[var(--text-secondary)]">
            {scenario.story}
          </p>

          <div className="flex items-center gap-2 pt-0.5 min-w-0">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--text-primary)]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: group.accent }}
              />
              {scenario.technique}
            </span>
            <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
              {scenario.cost}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-[11px]">
          {scenario.seenIn.length > 0 ? (
            <span
              title="Commonly reported in public compilations, not guaranteed."
              className="inline-flex items-center gap-1 truncate text-[var(--text-muted)]"
            >
              <Building2 className="h-3 w-3 shrink-0" />
              <span className="truncate">
                Seen in: {scenario.seenIn.slice(0, 3).join(", ")}
                {scenario.seenIn.length > 3 ? ` +${scenario.seenIn.length - 3}` : ""}
              </span>
            </span>
          ) : (
            <span className="text-[var(--text-muted)]">{group.name}</span>
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleScenarioSolved(scenario.slug, scenario.title);
              }}
              aria-pressed={solved}
              className={cn(
                "inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold transition-colors cursor-pointer",
                solved
                  ? "border-[var(--accent-lime)]/45 bg-[var(--accent-lime)]/14 text-[var(--accent-lime)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
              )}
            >
              {solved ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <Check className="h-3 w-3" />
              )}
              <span>{solved ? "Done" : "Mark Done"}</span>
            </button>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
