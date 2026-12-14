"use client";

import * as React from "react";
import {
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Gamepad2,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  ARCADE_GAMES,
  BUG_PUZZLES,
  COMPLEXITY_PAIRS,
} from "@/data/arcade";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

const SHUFFLED_COMPLEXITIES = [
  COMPLEXITY_PAIRS[3],
  COMPLEXITY_PAIRS[0],
  COMPLEXITY_PAIRS[5],
  COMPLEXITY_PAIRS[1],
  COMPLEXITY_PAIRS[4],
  COMPLEXITY_PAIRS[2],
];

export function ArcadeHub() {
  const { arcadeHighScores, recordArcadeScore } = useAppStore();
  const [activeGame, setActiveGame] = React.useState<
    "match-complexity" | "spot-the-bug"
  >("match-complexity");
  const [openRules, setOpenRules] = React.useState<Record<string, boolean>>({});

  // Match-the-Complexity state
  const [selectedAlgoId, setSelectedAlgoId] = React.useState<string | null>(null);
  const [matchedIds, setMatchedIds] = React.useState<string[]>([]);
  const [matchScore, setMatchScore] = React.useState(100);
  const [matchFeedback, setMatchFeedback] = React.useState<string | null>(null);

  // Spot-the-Bug state
  const [bugIdx, setBugIdx] = React.useState(0);
  const [clickedLine, setClickedLine] = React.useState<number | null>(null);
  const [bugsSolved, setBugsSolved] = React.useState<string[]>([]);

  const handleComplexityPick = (compId: string) => {
    if (!selectedAlgoId || matchedIds.includes(compId)) return;
    if (selectedAlgoId === compId) {
      const nextMatched = [...matchedIds, compId];
      setMatchedIds(nextMatched);
      setSelectedAlgoId(null);
      const pair = COMPLEXITY_PAIRS.find((p) => p.id === compId);
      setMatchFeedback(`Matched! ${pair?.algorithm} = ${pair?.complexity}.`);
      if (nextMatched.length === COMPLEXITY_PAIRS.length) {
        recordArcadeScore(
          "match-complexity",
          matchScore,
          40,
          "Match-the-Complexity"
        );
      }
    } else {
      setMatchScore((s) => Math.max(10, s - 10));
      setMatchFeedback("Not quite — try a different Big-O bound (-10 pts).");
      setSelectedAlgoId(null);
    }
  };

  const resetMatchGame = () => {
    setSelectedAlgoId(null);
    setMatchedIds([]);
    setMatchScore(100);
    setMatchFeedback(null);
  };

  const currentBug = BUG_PUZZLES[bugIdx];
  const bugFound = clickedLine === currentBug.bugLine;

  const handleClickBugLine = (lineNum: number) => {
    setClickedLine(lineNum);
    if (lineNum === currentBug.bugLine && !bugsSolved.includes(currentBug.id)) {
      const nextSolved = [...bugsSolved, currentBug.id];
      setBugsSolved(nextSolved);
      if (nextSolved.length === BUG_PUZZLES.length) {
        recordArcadeScore("spot-the-bug", 100, 45, "Spot-the-Bug");
      }
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-4 py-10 sm:px-6">
      <PageHeader
        title="Arcade"
        subtitle="Turn algorithms into muscle memory. Play quick mini-games, hunt real exam bugs, and set new high scores."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Arcade" }]}
      />

      {/* Playable Arena Switcher */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant={activeGame === "match-complexity" ? "primary" : "secondary"}
            size="md"
            onClick={() => setActiveGame("match-complexity")}
          >
            <Gamepad2 className="h-4 w-4" />
            <span>Match-the-Complexity</span>
          </Button>
          <Button
            variant={activeGame === "spot-the-bug" ? "primary" : "secondary"}
            size="md"
            onClick={() => setActiveGame("spot-the-bug")}
          >
            <Bug className="h-4 w-4" />
            <span>Spot-the-Bug</span>
          </Button>
        </div>

        {/* PLAYABLE GAME 1: Match-the-Complexity */}
        {activeGame === "match-complexity" && (
          <GlassCard elevated className="flex flex-col gap-6 rounded-[24px] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                  Match-the-Complexity
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Select an algorithm on the left, then click its matching Big-O on the right.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="cyan">Score: {matchScore}</Badge>
                {arcadeHighScores["match-complexity"] && (
                  <Badge tone="amber">
                    Best: {arcadeHighScores["match-complexity"]}
                  </Badge>
                )}
                <Button variant="ghost" size="sm" onClick={resetMatchGame}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </Button>
              </div>
            </div>

            {matchFeedback && (
              <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                {matchFeedback}
              </p>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {/* Left: Algorithms */}
              <div className="flex flex-col gap-2.5">
                {COMPLEXITY_PAIRS.map((item) => {
                  const matched = matchedIds.includes(item.id);
                  const selected = selectedAlgoId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={matched}
                      onClick={() => setSelectedAlgoId(item.id)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer",
                        matched
                          ? "border-[#A3E635]/50 bg-[#A3E635]/15 text-[#A3E635] cursor-default"
                          : selected
                            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/20 text-[var(--text-primary)] ring-2 ring-[var(--accent-primary)]/40"
                            : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/65 text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                      )}
                    >
                      <span>{item.algorithm}</span>
                      {matched && <CheckCircle2 className="h-4 w-4" />}
                    </button>
                  );
                })}
              </div>

              {/* Right: Complexities */}
              <div className="flex flex-col gap-2.5">
                {SHUFFLED_COMPLEXITIES.map((item) => {
                  const matched = matchedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={matched}
                      onClick={() => handleComplexityPick(item.id)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl border px-4 py-3 text-left font-mono text-sm font-bold transition-all cursor-pointer",
                        matched
                          ? "border-[#A3E635]/50 bg-[#A3E635]/15 text-[#A3E635] cursor-default"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/65 text-[#22D3EE] hover:border-[#22D3EE]"
                      )}
                    >
                      <span>{item.complexity}</span>
                      {matched && <CheckCircle2 className="h-4 w-4" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {matchedIds.length === COMPLEXITY_PAIRS.length && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#A3E635]/45 bg-[#A3E635]/15 px-5 py-4">
                <div className="flex items-center gap-2 text-[#A3E635] font-semibold text-sm">
                  <Trophy className="h-5 w-5" />
                  <span>All 6 matched! +40 XP earned with score {matchScore}.</span>
                </div>
                <Button variant="primary" size="sm" onClick={resetMatchGame}>
                  Play Again
                </Button>
              </div>
            )}
          </GlassCard>
        )}

        {/* PLAYABLE GAME 2: Spot-the-Bug */}
        {activeGame === "spot-the-bug" && (
          <GlassCard elevated className="flex flex-col gap-5 rounded-[24px] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge tone="pink">{currentBug.algorithm}</Badge>
                  <Badge tone="neutral">
                    Puzzle {bugIdx + 1} / {BUG_PUZZLES.length}
                  </Badge>
                </div>
                <h2 className="font-heading mt-2 text-xl font-bold text-[var(--text-primary)]">
                  {currentBug.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {currentBug.prompt}
                </p>
              </div>

              <div className="flex gap-2">
                {BUG_PUZZLES.map((p, idx) => (
                  <Button
                    key={p.id}
                    variant={idx === bugIdx ? "primary" : "secondary"}
                    size="sm"
                    onClick={() => {
                      setBugIdx(idx);
                      setClickedLine(null);
                    }}
                  >
                    #{idx + 1}
                    {bugsSolved.includes(p.id) && " ✓"}
                  </Button>
                ))}
              </div>
            </div>

            {/* Interactive Clickable Code Lines */}
            <div className="rounded-2xl bg-[var(--code-bg)] p-4 font-mono text-xs leading-7 text-slate-100 sm:text-sm">
              {currentBug.lines.map((row) => {
                const isPicked = clickedLine === row.line;
                const isBug = row.line === currentBug.bugLine;
                return (
                  <button
                    key={row.line}
                    type="button"
                    onClick={() => handleClickBugLine(row.line)}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-xl px-3 py-1 text-left transition-colors cursor-pointer",
                      isPicked && isBug
                        ? "bg-[#A3E635]/20 text-[#A3E635] ring-1 ring-[#A3E635]"
                        : isPicked && !isBug
                          ? "bg-[#FB7185]/20 text-[#FB7185]"
                          : "hover:bg-white/10"
                    )}
                  >
                    <span className="w-5 select-none text-right text-xs text-slate-500">
                      {row.line}
                    </span>
                    <pre className="whitespace-pre">{row.text}</pre>
                  </button>
                );
              })}
            </div>

            {clickedLine !== null && (
              <div
                className={cn(
                  "rounded-2xl border p-4 text-sm",
                  bugFound
                    ? "border-[#A3E635]/45 bg-[#A3E635]/10 text-[var(--text-primary)]"
                    : "border-[#FB7185]/45 bg-[#FB7185]/10 text-[var(--text-primary)]"
                )}
              >
                {bugFound ? (
                  <>
                    <strong className="text-[#A3E635]">Bug squashed! </strong>
                    Fix:{" "}
                    <code className="rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 font-mono text-xs text-[#22D3EE]">
                      {currentBug.fix}
                    </code>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {currentBug.explanation}
                    </p>
                  </>
                ) : (
                  <span>
                    Line {clickedLine} is valid — inspect loop bounds and index
                    updates carefully!
                  </span>
                )}
              </div>
            )}
          </GlassCard>
        )}
      </section>

      {/* All Arcade Game Cards + Rules Panels */}
      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
          All Arcade Modes
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ARCADE_GAMES.map((game) => {
            const expanded = !!openRules[game.id];
            return (
              <GlassCard
                key={game.id}
                className="flex flex-col justify-between gap-4 rounded-[22px] p-5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={game.playable ? "lime" : "neutral"}>
                      {game.playable ? "Playable Now" : "Coming Soon"}
                    </Badge>
                    <span className="font-mono text-xs text-[var(--accent-cyan)]">
                      {game.xpReward}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                    {game.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {game.tagline}
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenRules((prev) => ({
                          ...prev,
                          [game.id]: !prev[game.id],
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
                      <span>{expanded ? "Hide Rules" : "Rules"}</span>
                      {expanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {game.playable && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setActiveGame(
                            game.id as "match-complexity" | "spot-the-bug"
                          );
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        Play
                      </Button>
                    )}
                  </div>

                  {expanded && (
                    <ul className="space-y-1.5 rounded-xl bg-[var(--bg-canvas)]/65 p-3 text-xs text-[var(--text-secondary)]">
                      {game.rules.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
