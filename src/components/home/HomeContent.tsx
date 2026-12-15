"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Flag,
  Flame,
  Layers,
  Network,
  Play,
  Search,
  Trophy,
} from "lucide-react";
import { ALGORITHMS } from "@/data/algorithms";
import { SCENARIOS } from "@/data/scenarios";
import { COMPANY_PLACEMENTS } from "@/data/companyPlacements";
import { searchAlgoVerse } from "@/lib/search";
import { ZONE_MAP } from "@/lib/zones";
import { useAppStore, type LearningPath } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroSortPreview } from "./HeroSortPreview";

const HERO_STATS = [
  {
    icon: Code2,
    title: `${ALGORITHMS.length} Algorithms`,
    sub: "Visualizers, guides & lectures",
    href: "/algorithms",
    accent: "border-[#E07A2F]/35 bg-gradient-to-br from-[#E07A2F]/22 to-[#FBBF24]/10 text-[#E07A2F] [html[data-theme='light']_&]:border-[#EA580C]/25 [html[data-theme='light']_&]:from-[#EA580C]/15 [html[data-theme='light']_&]:to-[#F59E0B]/10 [html[data-theme='light']_&]:text-[#EA580C]",
  },
  {
    icon: Layers,
    title: `${SCENARIOS.length} Scenarios`,
    sub: "Real exam & placement cases",
    href: "/scenarios",
    accent: "border-[#38BDF8]/35 bg-gradient-to-br from-[#38BDF8]/22 to-[#0284C7]/10 text-[#38BDF8] [html[data-theme='light']_&]:border-[#0284C7]/25 [html[data-theme='light']_&]:from-[#0284C7]/15 [html[data-theme='light']_&]:to-[#38BDF8]/10 [html[data-theme='light']_&]:text-[#0284C7]",
  },
  {
    icon: Briefcase,
    title: `${COMPANY_PLACEMENTS.length} Top Companies`,
    sub: "Verified rounds & DSA roadmaps",
    href: "/placement",
    accent: "border-[#34D399]/35 bg-gradient-to-br from-[#34D399]/22 to-[#059669]/10 text-[#34D399] [html[data-theme='light']_&]:border-[#16A34A]/25 [html[data-theme='light']_&]:from-[#16A34A]/15 [html[data-theme='light']_&]:to-[#34D399]/10 [html[data-theme='light']_&]:text-[#16A34A]",
  },
  {
    icon: Trophy,
    title: "Progress Report",
    sub: "Track mastery, XP & streaks",
    href: "/report",
    accent: "border-[#FBBF24]/35 bg-gradient-to-br from-[#FBBF24]/22 to-[#F59E0B]/10 text-[#FBBF24] [html[data-theme='light']_&]:border-[#D97706]/25 [html[data-theme='light']_&]:from-[#D97706]/15 [html[data-theme='light']_&]:to-[#FBBF24]/10 [html[data-theme='light']_&]:text-[#D97706]",
  },
] as const;

const HERO_QUICK_TAGS = [
  { label: "Dijkstra", href: "/algorithms/dijkstra" },
  { label: "0/1 Knapsack", href: "/algorithms/knapsack-01" },
  { label: "Sliding Window", href: "/algorithms/sliding-window" },
  { label: "Company Placements", href: "/placement" },
  { label: "Timed Practice", href: "/practice" },
] as const;

const PATH_CARDS: {
  id: string;
  goal?: LearningPath;
  title: string;
  subtitle: string;
  href: string;
  featured?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "ds",
    goal: "explore",
    title: "Data Structures",
    subtitle: "Trees, Graphs, Heaps, Tries & Hashing",
    href: "/algorithms?family=trees",
    featured: true,
    icon: Network,
  },
  {
    id: "core",
    goal: "exam",
    title: "Core Algorithms",
    subtitle: `${ALGORITHMS.length} visualizers & first-timer guides`,
    href: "/algorithms",
    icon: Layers,
  },
  {
    id: "scenarios",
    title: "Problem Scenarios",
    subtitle: `${SCENARIOS.length} real-world 5-step cases`,
    href: "/scenarios",
    icon: Flag,
  },
  {
    id: "placement",
    goal: "placement",
    title: "Company Placement",
    subtitle: `${COMPANY_PLACEMENTS.length} top recruiter blueprints`,
    href: "/placement",
    icon: Briefcase,
  },
  {
    id: "practice",
    goal: "placement",
    title: "Practice & Mocks",
    subtitle: "Exam Mode, Placement & Timed Quizzes",
    href: "/practice",
    icon: CheckCircle2,
  },
  {
    id: "revise",
    title: "Revise & Arcade",
    subtitle: "Cheat sheets, Big-O & mini-games",
    href: "/revise",
    icon: BookOpen,
  },
];

const QUICK_FINDER_OPTIONS = [
  {
    id: "shortest-path",
    label: "Shortest path",
    algoName: "Dijkstra's Algorithm",
    slug: "dijkstra",
    complexity: "O((V + E) log V)",
    why: "Fastest single-source shortest path when all edge weights are non-negative (use BFS if unweighted, Bellman-Ford if negative).",
  },
  {
    id: "ordering",
    label: "Ordering / sorting",
    algoName: "Merge Sort",
    slug: "merge-sort",
    complexity: "O(n log n)",
    why: "Guaranteed O(n log n) worst-case and stable; use Insertion Sort if data is already nearly sorted.",
  },
  {
    id: "searching",
    label: "Sorted search",
    algoName: "Binary Search",
    slug: "binary-search",
    complexity: "O(log n)",
    why: "Halves a sorted array or monotonic answer space every step — finds 1 in a billion in 30 checks.",
  },
  {
    id: "optimization",
    label: "Budget / DP",
    algoName: "0/1 Knapsack",
    slug: "knapsack-01",
    complexity: "O(nW)",
    why: "Maximizes value under a fixed capacity when items cannot be split into fractions.",
  },
  {
    id: "grouping",
    label: "Connect all (MST)",
    algoName: "Kruskal's Algorithm",
    slug: "kruskal",
    complexity: "O(E log E)",
    why: "Sorts edges by cost and connects every node with minimum total cable/road cost.",
  },
  {
    id: "dependencies",
    label: "Prerequisites",
    algoName: "Topological Sort",
    slug: "topological-sort",
    complexity: "O(V + E)",
    why: "Orders tasks in a Directed Acyclic Graph and immediately detects circular dependencies.",
  },
  {
    id: "lookup",
    label: "Fast lookup",
    algoName: "Hash Tables",
    slug: "hash-tables",
    complexity: "O(1) avg",
    why: "Instant membership checks, frequency counting, and Two-Sum style pair lookups.",
  },
  {
    id: "constraints",
    label: "All arrangements",
    algoName: "N-Queens (Backtracking)",
    slug: "n-queens",
    complexity: "O(N!)",
    why: "Explores decision trees and prunes invalid branches the instant a constraint breaks.",
  },
] as const;

const POPULAR_SLUGS = [
  "binary-search",
  "bfs",
  "dijkstra",
  "knapsack-01",
  "merge-sort",
  "quick-sort",
  "n-queens",
];

const DAILY_QUESTION = {
  dateKey: "2026-12-13",
  prompt:
    "A campus map has weighted walkways (all positive travel times). You need the fastest route from the Library to every other building. Which algorithm fits best?",
  options: [
    { id: "bfs", label: "BFS" },
    { id: "dijkstra", label: "Dijkstra's Algorithm" },
    { id: "dfs", label: "DFS" },
    { id: "kruskal", label: "Kruskal's MST" },
  ],
  correctId: "dijkstra",
  explanation:
    "Positive edge weights + single-source shortest path is the classic signature of Dijkstra's Algorithm.",
};

export function HomeContent() {
  const router = useRouter();
  const {
    setLearningPath,
    lastVisitedSlug,
    lastVisitedName,
    bookmarks,
    dailyChallengeSolvedDate,
    completeDailyChallenge,
    showDailyChallenge,
    showGamification,
    hasCompletedEntry,
  } = useAppStore();

  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    if (useAppStore.persist.hasHydrated()) {
      setHydrated(true);
      return;
    }
    const unsub = useAppStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });
    return unsub;
  }, []);

  React.useEffect(() => {
    if (!hydrated || hasCompletedEntry) return;
    const isOAuthCallback =
      typeof window !== "undefined" &&
      (window.location.hash.includes("access_token") ||
        window.location.search.includes("code="));
    if (isOAuthCallback) return;
    router.replace("/login");
  }, [hydrated, hasCompletedEntry, router]);

  const [heroQuery, setHeroQuery] = React.useState("");
  const [searchFocused, setSearchFocused] = React.useState(false);
  const [finderId, setFinderId] = React.useState<string>("shortest-path");
  const [selectedChoice, setSelectedChoice] = React.useState<string | null>(
    null
  );

  const searchResults = React.useMemo(
    () => (heroQuery.trim() ? searchAlgoVerse(heroQuery, 6) : []),
    [heroQuery]
  );

  const activeFinder =
    QUICK_FINDER_OPTIONS.find((o) => o.id === finderId) ??
    QUICK_FINDER_OPTIONS[0];

  const popularAlgos = React.useMemo(
    () =>
      POPULAR_SLUGS.map((slug) => ALGORITHMS.find((a) => a.slug === slug)).filter(
        (a): a is (typeof ALGORITHMS)[number] => Boolean(a)
      ),
    []
  );

  if (!hydrated || !hasCompletedEntry) {
    return <div className="min-h-screen w-full bg-[var(--bg-canvas)]" />;
  }

  const isDailySolved = dailyChallengeSolvedDate === DAILY_QUESTION.dateKey;

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults[0]) router.push(searchResults[0].href);
    else if (heroQuery.trim()) router.push("/algorithms");
  };

  const handleAnswerDaily = (optionId: string) => {
    setSelectedChoice(optionId);
    if (optionId === DAILY_QUESTION.correctId) {
      completeDailyChallenge(DAILY_QUESTION.dateKey);
    }
  };

  return (
    <div className="relative flex w-full flex-col">
      <HeroBackdrop />

      {/* 1. HERO SECTION (Matching Twilight Horizon Composition) */}
      <section className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-4 pt-12 pb-12 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-12">
          <div className="flex min-w-0 flex-col items-start gap-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              Interactive · Exam &amp; Placement Ready
            </span>

            <h1 className="font-heading text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] [text-shadow:0_2px_20px_rgba(9,13,22,0.45)] [html[data-theme='light']_&]:[text-shadow:0_1px_14px_rgba(255,255,255,0.7)] sm:text-5xl lg:text-[54px]">
              Learn Algorithms by{" "}
              <span className="font-editorial bg-gradient-to-r from-[#F59E0B] via-[#EA8C44] to-[#FBBF24] bg-clip-text pr-1 text-[1.08em] text-transparent [html[data-theme='light']_&]:from-[#C2410C] [html[data-theme='light']_&]:via-[#EA580C] [html[data-theme='light']_&]:to-[#D97706]">
                Doing
              </span>
              , Not Memorizing.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[var(--text-secondary)] [text-shadow:0_1px_12px_rgba(9,13,22,0.4)] [html[data-theme='light']_&]:[text-shadow:0_1px_10px_rgba(255,255,255,0.8)]">
              Visualize, practice and solve algorithms through real-world
              scenarios and interactive simulations.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/algorithms">
                <Button variant="primary" size="lg">
                  <Play className="h-4 w-4 fill-current" />
                  <span>Start Learning</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/scenarios">
                <Button variant="secondary" size="lg">
                  <BookOpen className="h-4 w-4" />
                  <span>Explore Scenarios</span>
                </Button>
              </Link>
              <Link href="/placement">
                <Button variant="secondary" size="lg">
                  <Briefcase className="h-4 w-4" />
                  <span>Placement Hub</span>
                </Button>
              </Link>
            </div>

            {/* Compact Instant Search */}
            <div className="relative mt-1 w-full max-w-md">
              <form onSubmit={handleHeroSearchSubmit} className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="search"
                  value={heroQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() =>
                    window.setTimeout(() => setSearchFocused(false), 160)
                  }
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search Dijkstra, 0/1 Knapsack, Trapping Rain Water..."
                  aria-label="Search an algorithm, scenario or topic"
                  className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 pr-4 pl-10 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] backdrop-blur-md focus:border-[var(--accent-primary)]"
                />
              </form>

              {searchFocused && heroQuery.trim().length > 0 && (
                <div className="absolute inset-x-0 top-12 z-30 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 shadow-2xl">
                  {searchResults.length === 0 ? (
                    <p className="px-3.5 py-3 text-xs text-[var(--text-muted)]">
                      No matches for &ldquo;{heroQuery}&rdquo;.
                    </p>
                  ) : (
                    searchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs hover:bg-[var(--bg-elevated)]"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </div>
                          <div className="truncate text-[11px] text-[var(--text-muted)]">
                            {item.subtitle}
                          </div>
                        </div>
                        <Badge tone="amber">{item.category}</Badge>
                      </Link>
                    ))
                  )}
                </div>
              )}

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                {HERO_QUICK_TAGS.map((tag) => (
                  <Link
                    key={tag.label}
                    href={tag.href}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] backdrop-blur-md transition-colors hover:border-[var(--accent-primary)]/50 hover:text-[var(--text-primary)]"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sunset-bordered Bubble Sort Card with subtle ambient halo */}
          <div className="relative min-w-0 w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl opacity-55 blur-2xl [html[data-theme='light']_&]:opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, rgba(224, 122, 47, 0.22), transparent 58%), radial-gradient(circle at 80% 75%, rgba(56, 189, 248, 0.2), transparent 60%)",
              }}
            />
            <div className="relative min-w-0 w-full">
              <HeroSortPreview />
            </div>
          </div>
        </div>

        {/* 4 Clickable Feature Highlights Strip */}
        <div className="grid gap-3.5 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.title}
                href={stat.href}
                className="glass-panel group flex items-center justify-between gap-3 rounded-xl p-3.5 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/45 hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-xs transition-transform group-hover:scale-105", stat.accent)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-heading text-sm font-bold text-[var(--text-primary)]">
                      {stat.title}
                    </div>
                    <div className="truncate text-xs text-[var(--text-muted)]">
                      {stat.sub}
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 2. LEARNING PATHS — CHOOSE YOUR PATH (4 Cards) */}
      <section className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-4 pb-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              — LEARNING PATHS
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Choose Your Path
            </h2>
          </div>
          <Link
            href="/algorithms"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline sm:text-sm"
          >
            <span>View All Paths</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PATH_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                onClick={() => card.goal && setLearningPath(card.goal)}
                className="group"
              >
                <div
                  className={cn(
                    "flex h-full items-center justify-between gap-3 rounded-2xl border p-5 backdrop-blur-md transition-all group-hover:-translate-y-0.5",
                    card.featured
                      ? "border-[#E07A2F]/45 bg-gradient-to-br from-[#E07A2F]/12 to-[var(--bg-surface)]/95 shadow-[0_8px_28px_rgba(2,6,23,0.45)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 hover:border-[var(--border-strong)]"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                        card.featured
                          ? "border-[#E07A2F]/45 bg-[#E07A2F]/15 text-[var(--accent-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)]"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-heading text-sm font-bold text-[var(--text-primary)]">
                        {card.title}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] group-hover:border-[#E07A2F]/45 group-hover:text-[var(--accent-primary)]">
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. QUICK FINDER BAND ("WHICH ALGORITHM FITS?") */}
      <section
        aria-labelledby="finder-heading"
        className="w-full border-y border-[var(--border-subtle)] bg-[var(--bg-band)] py-12"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FB923C]">
                Interactive Quick Finder
              </span>
              <h2
                id="finder-heading"
                className="font-heading mt-1 text-2xl font-bold text-[var(--text-primary)]"
              >
                Which algorithm fits your problem?
              </h2>
            </div>
            <Link
              href="/revise"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#FB923C] hover:underline sm:text-sm"
            >
              <span>Open decision flowchart</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_FINDER_OPTIONS.map((opt) => {
              const active = opt.id === activeFinder.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFinderId(opt.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "border-[#F97316] bg-[#F97316] text-white"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-heading text-xl font-bold text-[var(--text-primary)]">
                  → {activeFinder.algoName}
                </span>
                <Badge tone="amber">{activeFinder.complexity}</Badge>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeFinder.why}
              </p>
            </div>
            <Link href={`/algorithms/${activeFinder.slug}`} className="shrink-0">
              <Button variant="primary" size="md">
                <span>Open Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. POPULAR PICKS + RECENTLY VIEWED + SCENARIO OF THE DAY */}
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-4 py-12 sm:px-6">
        <section aria-labelledby="popular-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="popular-heading"
              className="font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
            >
              Popular algorithms
            </h2>
            <Link
              href="/algorithms"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#FB923C] hover:underline sm:text-sm"
            >
              <span>All {ALGORITHMS.length} algorithms</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
            {popularAlgos.map((algo) => {
              const zone = ZONE_MAP[algo.family];
              return (
                <Link
                  key={algo.slug}
                  href={`/algorithms/${algo.slug}`}
                  className="min-w-[185px] snap-start flex-1"
                >
                  <GlassCard className="flex h-full flex-col justify-between gap-3 rounded-xl p-4 transition-all hover:-translate-y-0.5 hover:border-[#F97316]/60">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: zone.accent }}
                      />
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                        {algo.timeAvg}
                      </span>
                    </div>
                    <span className="font-heading text-sm font-bold text-[var(--text-primary)]">
                      {algo.name}
                    </span>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          className={cn(
            "grid gap-5",
            showDailyChallenge ? "lg:grid-cols-2" : "grid-cols-1"
          )}
        >
          <GlassCard className="flex flex-col justify-between gap-4 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5" />
                Recently viewed
              </span>
              <Link
                href="/profile"
                className="text-xs font-semibold text-[#FB923C] hover:underline"
              >
                All saved →
              </Link>
            </div>

            <Link
              href={`/algorithms/${lastVisitedSlug}`}
              className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-4 py-3.5 transition-colors hover:border-[#F97316]/60"
            >
              <div>
                <div className="font-heading text-base font-bold text-[var(--text-primary)]">
                  {lastVisitedName}
                </div>
                <span className="text-xs text-[var(--text-secondary)]">
                  Resume animation &amp; notes
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#FB923C]" />
            </Link>

            {bookmarks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Bookmark className="h-3.5 w-3.5 text-[#FBBF24]" />
                {bookmarks.slice(0, 4).map((slug) => {
                  const found = ALGORITHMS.find((a) => a.slug === slug);
                  if (!found) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/algorithms/${slug}`}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      {found.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </GlassCard>

          {showDailyChallenge &&
            (() => {
              const sotd = SCENARIOS[74];
              return (
                <GlassCard className="flex flex-col justify-between gap-4 rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge tone="amber">
                        <Flame className="h-3 w-3 fill-current" />
                        Scenario of the day
                      </Badge>
                      <span className="text-xs text-[var(--text-muted)]">
                        Optional
                      </span>
                    </div>
                    {showGamification && (
                      <Badge tone={isDailySolved ? "lime" : "violet"}>
                        {isDailySolved ? "Solved · +30 XP" : "+30 XP"}
                      </Badge>
                    )}
                  </div>

                  {sotd && (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3.5 py-2.5 text-xs">
                      <span className="font-semibold text-[var(--text-primary)]">
                        #{sotd.id}. {sotd.title}
                      </span>
                      <Link
                        href={`/scenarios/${sotd.slug}`}
                        className="shrink-0 font-semibold text-[#FB923C] hover:underline"
                      >
                        5-step player →
                      </Link>
                    </div>
                  )}

                  <p className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
                    {DAILY_QUESTION.prompt}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {DAILY_QUESTION.options.map((opt) => {
                      const picked = selectedChoice === opt.id;
                      const isRight = opt.id === DAILY_QUESTION.correctId;
                      const showRight =
                        (isDailySolved || selectedChoice !== null) && isRight;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleAnswerDaily(opt.id)}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all cursor-pointer",
                            showRight
                              ? "border-[var(--accent-lime)] bg-[var(--accent-lime)]/10 text-[var(--text-primary)]"
                              : picked && !isRight
                                ? "border-[var(--accent-pink)] bg-[var(--accent-pink)]/10 text-[var(--text-primary)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                          )}
                        >
                          <span>{opt.label}</span>
                          {showRight && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {(isDailySolved || selectedChoice !== null) && (
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">
                        Why:{" "}
                      </strong>
                      {DAILY_QUESTION.explanation}
                    </p>
                  )}
                </GlassCard>
              );
            })()}
        </section>
      </div>
    </div>
  );
}
