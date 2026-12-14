"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Gauge,
  GitBranch,
  GraduationCap,
  Lightbulb,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { ALGORITHMS } from "@/data/algorithms";
import {
  BRUTE_FORCE_HABIT,
  CLASS_PLAN_60_MIN,
  COMPLEXITY_BY_INPUT_SIZE,
  EIGHT_PART_LESSON,
  EXAM_ANSWER_STRUCTURE,
  FIVE_STEP_METHOD,
  INTERVIEW_PHRASES,
  QUICK_COMPLEXITY_REMINDERS,
  TEACHING_LEVELS,
} from "@/data/handbook";
import { PATTERN_CHEAT_SHEET } from "@/data/patterns";
import { COMPLEXITY_TABLE_ROWS, DECISION_FLOWCHART } from "@/data/revise";
import { SCENARIO_BY_ID } from "@/data/scenarios";
import { ZONE_MAP, type ZoneId } from "@/lib/zones";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { FilterChips, type ChipOption } from "@/components/shared/FilterChips";
import { Tabs, type TabItem } from "@/components/shared/Tabs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

type ReviseTab = "patterns" | "flowchart" | "complexity" | "guides";
type GuideSubTab = "cheatsheets" | "how-to-solve" | "how-to-teach";

type TableSort = "rank" | "name" | "family";

const REVISE_TABS: TabItem<ReviseTab>[] = [
  { id: "patterns", label: "Pattern Cheat Sheet", badge: "25" },
  { id: "flowchart", label: "Which Algorithm?" },
  { id: "complexity", label: "Complexity & Big-O" },
  { id: "guides", label: "Cheat Sheets & Guides" },
];

const SHEET_FAMILIES: ChipOption<"all" | ZoneId>[] = [
  { value: "all", label: "All Must-Know" },
  { value: "sorting", label: "Sorting" },
  { value: "searching", label: "Searching" },
  { value: "graphs", label: "Graphs" },
  { value: "trees", label: "Trees" },
  { value: "dp", label: "DP" },
  { value: "greedy", label: "Greedy" },
  { value: "backtracking", label: "Backtracking" },
  { value: "hashing", label: "Hashing" },
];

export function ReviseHub() {
  const [tab, setTab] = React.useState<ReviseTab>("patterns");
  const [guideTab, setGuideTab] = React.useState<GuideSubTab>("cheatsheets");
  const [patternQuery, setPatternQuery] = React.useState("");
  const [sheetFamily, setSheetFamily] = React.useState<"all" | ZoneId>("all");

  // Sortable Complexity Table state
  const [tableSort, setTableSort] = React.useState<TableSort>("rank");
  const [sortAsc, setSortAsc] = React.useState(true);

  // Interactive Flowchart state
  const [nodeId, setNodeId] = React.useState("start");
  const [trail, setTrail] = React.useState<{ question: string; answer: string }[]>(
    []
  );

  const currentNode = DECISION_FLOWCHART[nodeId] ?? DECISION_FLOWCHART.start;

  const handleFlowChoice = (label: string, nextId: string) => {
    if (currentNode.question) {
      setTrail((prev) => [...prev, { question: currentNode.question!, answer: label }]);
    }
    setNodeId(nextId);
  };

  const resetFlowchart = () => {
    setNodeId("start");
    setTrail([]);
  };

  const filteredPatterns = React.useMemo(() => {
    const q = patternQuery.trim().toLowerCase();
    if (!q) return PATTERN_CHEAT_SHEET;
    return PATTERN_CHEAT_SHEET.filter(
      (p) =>
        p.clue.toLowerCase().includes(q) ||
        p.technique.toLowerCase().includes(q)
    );
  }, [patternQuery]);

  const sortedRows = React.useMemo(() => {
    return [...COMPLEXITY_TABLE_ROWS].sort((a, b) => {
      let cmp = 0;
      if (tableSort === "rank") cmp = a.rank - b.rank;
      else if (tableSort === "name") cmp = a.name.localeCompare(b.name);
      else cmp = a.family.localeCompare(b.family);
      return sortAsc ? cmp : -cmp;
    });
  }, [tableSort, sortAsc]);

  const toggleSort = (col: TableSort) => {
    if (tableSort === col) setSortAsc((v) => !v);
    else {
      setTableSort(col);
      setSortAsc(true);
    }
  };

  const cheatSheets = React.useMemo(() => {
    return ALGORITHMS.filter((a) => {
      if (sheetFamily === "all") return a.tier === "must-know";
      return a.family === sheetFamily;
    });
  }, [sheetFamily]);

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 py-10 sm:px-6">
      <PageHeader
        title="Revise"
        subtitle="Last-night exam & placement revision: Pattern Recognition Cheat Sheet, Complexity by Input Size, Flowchart, Cheat Sheets, and Solving/Teaching Guides."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Revise" }]}
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => window.print()}
            className="shrink-0 whitespace-nowrap print:hidden"
          >
            <Printer className="h-4 w-4" />
            <span>Print View</span>
          </Button>
        }
      />

      <Tabs
        tabs={REVISE_TABS}
        activeTab={tab}
        onChange={setTab}
        className="print:hidden"
      />

      {/* 1. PATTERN RECOGNITION CHEAT SHEET (Handbook Section 4) */}
      {tab === "patterns" && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-[var(--text-secondary)]">
              When a problem statement contains these clues, these techniques
              are your first candidates. Click any scenario pill to open it.
            </p>
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={patternQuery}
                onChange={(e) => setPatternQuery(e.target.value)}
                placeholder="Filter clues or techniques..."
                aria-label="Filter pattern cheat sheet"
                className="h-10 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-8 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
              {patternQuery && (
                <button
                  type="button"
                  onClick={() => setPatternQuery("")}
                  aria-label="Clear filter"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-muted)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <GlassCard className="overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  <tr>
                    <th className="px-5 py-3.5">Clue in the problem</th>
                    <th className="px-5 py-3.5">Think of</th>
                    <th className="px-5 py-3.5">Typical scenarios</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filteredPatterns.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[var(--bg-elevated)]/40"
                    >
                      <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                        {row.clue}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-[var(--accent-primary)]">
                        {row.technique}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {row.scenarioIds.map((sid) => {
                            const sc = SCENARIO_BY_ID[sid];
                            if (!sc) return null;
                            return (
                              <Link
                                key={sid}
                                href={`/scenarios/${sc.slug}`}
                                title={sc.title}
                                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                              >
                                #{sid}
                              </Link>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 2. INTERACTIVE "WHICH ALGORITHM?" FLOWCHART */}
      {tab === "flowchart" && (
        <GlassCard elevated className="flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-[var(--accent-primary)]" />
              <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                &ldquo;Which Algorithm?&rdquo; Interactive Flowchart
              </h2>
            </div>
            {trail.length > 0 && (
              <Button variant="ghost" size="sm" onClick={resetFlowchart}>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Start Over</span>
              </Button>
            )}
          </div>

          {trail.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {trail.map((step, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                >
                  <span className="font-mono text-[10px] text-[var(--accent-primary)]">
                    Q{i + 1}
                  </span>
                  <span>{step.answer}</span>
                </span>
              ))}
            </div>
          )}

          {currentNode.result ? (
            <div className="rounded-2xl border border-[var(--accent-lime)]/45 bg-[var(--accent-lime)]/10 p-6">
              <Badge tone="lime">
                <Sparkles className="h-3.5 w-3.5" />
                Recommended Algorithm
              </Badge>
              <h3 className="font-heading mt-3 text-2xl font-bold text-[var(--text-primary)]">
                {currentNode.result.title}
              </h3>
              <p className="mt-1 font-mono text-sm font-semibold text-[var(--accent-primary)]">
                {currentNode.result.complexity}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {currentNode.result.why}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/algorithms/${currentNode.result.slug}`}>
                  <Button variant="primary" size="md">
                    <span>Open {currentNode.result.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button variant="secondary" size="md" onClick={resetFlowchart}>
                  <RotateCcw className="h-4 w-4" />
                  <span>Try Another Problem</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <p className="font-heading text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                {currentNode.question}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {currentNode.options?.map((opt) => (
                  <button
                    key={opt.nextId}
                    type="button"
                    onClick={() => handleFlowChoice(opt.label, opt.nextId)}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4 text-left text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent-primary)] cursor-pointer"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </GlassCard>
      )}

      {/* 3. COMPLEXITY BY INPUT SIZE + SORTABLE BIG-O TABLE */}
      {tab === "complexity" && (
        <div className="flex flex-col gap-6">
          <GlassCard className="overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-subtle)] px-5 py-4">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-[var(--accent-primary)]" />
                <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  Constraints &amp; Acceptable Complexity
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Input size tells you which complexity is acceptable. As a rough
                rule, a typical 1–2 second limit allows around 10^8 simple
                operations.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  <tr>
                    <th className="px-5 py-3">Input size n</th>
                    <th className="px-5 py-3">Aim for</th>
                    <th className="px-5 py-3">Typical techniques</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {COMPLEXITY_BY_INPUT_SIZE.map((row) => (
                    <tr key={row.inputSize}>
                      <td className="px-5 py-3.5 font-mono text-xs font-bold text-[var(--text-primary)]">
                        {row.inputSize}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs font-bold text-[var(--accent-primary)]">
                        {row.aimFor}
                      </td>
                      <td className="px-5 py-3.5 text-sm text-[var(--text-secondary)]">
                        {row.techniques}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <GlassCard className="overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-subtle)] px-5 py-4">
              <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Quick Complexity Reminders
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  <tr>
                    <th className="px-5 py-3">Structure or algorithm</th>
                    <th className="px-5 py-3">Typical cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {QUICK_COMPLEXITY_REMINDERS.map((r) => (
                    <tr key={r.structure}>
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {r.structure}
                      </td>
                      <td className="px-5 py-3 font-mono text-xs font-semibold text-[var(--accent-lime)]">
                        {r.cost}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* 4. CHEAT SHEETS & GUIDES */}
      {tab === "guides" && (
        <div className="mb-6 flex flex-wrap gap-2 print:hidden">
          {(
            [
              { id: "cheatsheets", label: "Algo Cheat Sheets" },
              { id: "how-to-solve", label: "How to Solve Any Problem" },
              { id: "how-to-teach", label: "How to Teach a Scenario" },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGuideTab(g.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                guideTab === g.id
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      )}

      {tab === "guides" && guideTab === "cheatsheets" && (
        <div className="flex flex-col gap-5">
          <FilterChips
            label="Filter cheat sheets"
            options={SHEET_FAMILIES}
            value={sheetFamily}
            onChange={setSheetFamily}
            className="print:hidden"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cheatSheets.map((algo) => {
              const zone = ZONE_MAP[algo.family];
              return (
                <GlassCard
                  key={algo.slug}
                  className="flex flex-col justify-between gap-4 rounded-2xl p-5"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: zone.accent }}
                      >
                        {zone.name}
                      </span>
                      <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                        {algo.timeAvg}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      {algo.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {algo.tagline}
                    </p>
                    <div className="rounded-xl bg-[var(--bg-canvas)] p-3 text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">
                        Use when:{" "}
                      </strong>
                      {algo.whenToUse[0]}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                    <span className="font-mono text-[var(--text-muted)]">
                      Worst: {algo.timeWorst} · Space: {algo.space}
                    </span>
                    <Link
                      href={`/algorithms/${algo.slug}`}
                      className="font-semibold text-[var(--accent-primary)] hover:underline print:hidden"
                    >
                      Open →
                    </Link>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. SORTABLE BIG-O COMPLEXITY TABLE */}
      {tab === "complexity" && (
        <div className="mt-6">
        <GlassCard className="overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <tr>
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("name")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <span>Algorithm</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("family")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <span>Family</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-5 py-3.5">Best</th>
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("rank")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <span>Average</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-5 py-3.5">Worst</th>
                  <th className="px-5 py-3.5">Space</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {sortedRows.map((row) => (
                  <tr
                    key={row.slug}
                    className="transition-colors hover:bg-[var(--bg-elevated)]/40"
                  >
                    <td className="px-5 py-3.5 font-semibold text-[var(--text-primary)]">
                      <Link
                        href={`/algorithms/${row.slug}`}
                        className="hover:text-[var(--accent-primary)] hover:underline"
                      >
                        {row.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[var(--text-secondary)]">
                      {row.family}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--accent-lime)]">
                      {row.best}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--accent-primary)]">
                      {row.average}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--accent-pink)]">
                      {row.worst}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">
                      {row.space}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
        </div>
      )}

      {/* 6. HOW TO SOLVE ANY PROBLEM (Handbook Section 2) */}
      {tab === "guides" && guideTab === "how-to-solve" && (
        <div className="flex flex-col gap-6">
          <GlassCard className="overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-subtle)] px-5 py-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-[var(--accent-amber)]" />
                <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  The Universal 5-Step Solving Method
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Almost every scenario yields to the same sequence. Interviewers
                watch how you think, not only your final code.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  <tr>
                    <th className="px-5 py-3">Step</th>
                    <th className="px-5 py-3">Question to ask</th>
                    <th className="px-5 py-3">What to say or do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {FIVE_STEP_METHOD.map((row) => (
                    <tr key={row.step}>
                      <td className="px-5 py-3.5 font-heading font-bold text-[var(--accent-primary)] whitespace-nowrap">
                        {row.step}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                        {row.question}
                      </td>
                      <td className="px-5 py-3.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {row.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <div className="grid gap-6 lg:grid-cols-2">
            <GlassCard className="rounded-2xl p-6">
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Brute Force → Bottleneck → Insight
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                {BRUTE_FORCE_HABIT.map((item) => (
                  <li key={item.phase} className="rounded-xl bg-[var(--bg-canvas)] p-3.5">
                    <strong className="text-[var(--text-primary)]">
                      {item.phase}:{" "}
                    </strong>
                    {item.detail}
                  </li>
                ))}
              </ol>
            </GlassCard>

            <GlassCard className="overflow-hidden rounded-2xl">
              <div className="border-b border-[var(--border-subtle)] px-5 py-4">
                <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  Talking Through a Problem in an Interview
                </h3>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {INTERVIEW_PHRASES.map((row) => (
                  <div key={row.moment} className="flex gap-4 px-5 py-3 text-xs sm:text-sm">
                    <span className="w-24 shrink-0 font-mono font-bold text-[var(--accent-primary)]">
                      {row.moment}
                    </span>
                    <span className="text-[var(--text-secondary)]">{row.say}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* 7. HOW TO TEACH A SCENARIO (Handbook Section 3) */}
      {tab === "guides" && guideTab === "how-to-teach" && (
        <div className="flex flex-col gap-6">
          <GlassCard className="overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-subtle)] px-5 py-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" />
                <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  The Eight-Part Lesson Template (20 min)
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Good teaching leads the learner to the insight so they could have
                invented it.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  <tr>
                    <th className="px-5 py-3">Part</th>
                    <th className="px-5 py-3">Time</th>
                    <th className="px-5 py-3">What the teacher does</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {EIGHT_PART_LESSON.map((row) => (
                    <tr key={row.part}>
                      <td className="px-5 py-3 font-heading font-bold text-[var(--accent-primary)] whitespace-nowrap">
                        {row.part}
                      </td>
                      <td className="px-5 py-3 font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">
                        {row.time}
                      </td>
                      <td className="px-5 py-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {row.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <div className="grid gap-6 lg:grid-cols-2">
            <GlassCard className="overflow-hidden rounded-2xl">
              <div className="border-b border-[var(--border-subtle)] px-5 py-4">
                <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                  A 60-Minute Class Plan
                </h3>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {CLASS_PLAN_60_MIN.map((row) => (
                  <div key={row.block} className="flex gap-3 px-5 py-3 text-xs sm:text-sm">
                    <span className="w-32 shrink-0 font-semibold text-[var(--text-primary)]">
                      {row.block} ({row.minutes}m)
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {row.activity}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="overflow-hidden rounded-2xl">
              <div className="border-b border-[var(--border-subtle)] px-5 py-4">
                <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                  University Exam Answers (2, 5 &amp; 10 Marks)
                </h3>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {EXAM_ANSWER_STRUCTURE.map((row) => (
                  <div key={row.marks} className="flex gap-3 px-5 py-3 text-xs sm:text-sm">
                    <span className="w-20 shrink-0 font-mono font-bold text-[var(--accent-primary)]">
                      {row.marks}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {row.structure}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-3.5 text-xs text-[var(--text-secondary)]">
                <BookOpen className="mr-1.5 inline h-3.5 w-3.5 text-[var(--accent-lime)]" />
                <strong>Spaced Revision (3.7):</strong> Revisit each finished
                scenario on <strong>day 1, day 3, day 7 and day 21</strong>.
              </div>
            </GlassCard>
          </div>

          <GlassCard className="overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-subtle)] px-5 py-4">
              <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                Three Levels of Explanation
              </h3>
            </div>
            <div className="grid gap-4 p-5 md:grid-cols-3">
              {TEACHING_LEVELS.map((lv) => (
                <div
                  key={lv.level}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                >
                  <div className="font-heading text-sm font-bold text-[var(--accent-primary)]">
                    {lv.level}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                    {lv.audience}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {lv.style}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
