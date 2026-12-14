"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
} from "lucide-react";
import { collectSteps } from "@/engine/runner";
import { playStepTone } from "@/engine/sound";
import type {
  AlgorithmGenerator,
  CodeLine,
  SnapshotData,
  StepSnapshot,
} from "@/engine/types";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrayVisualizer } from "./ArrayVisualizer";

const SPEED_OPTIONS = [0.25, 0.5, 1, 2, 4] as const;

export interface StepPlayerProps<
  TInput = number[],
  TData extends SnapshotData = SnapshotData,
> {
  title: string;
  generator: AlgorithmGenerator<TInput, TData>;
  input: TInput;
  codeLines?: CodeLine[];
  accentColor?: string;
  renderVisual?: (snapshot: StepSnapshot<TData>) => React.ReactNode;
  onComplete?: () => void;
}

export function StepPlayer<
  TInput = number[],
  TData extends SnapshotData = SnapshotData,
>({
  title,
  generator,
  input,
  codeLines,
  accentColor = "#7C5CFF",
  renderVisual,
  onComplete,
}: StepPlayerProps<TInput, TData>) {
  const soundEnabled = useAppStore((s) => s.soundEnabled);

  const { steps, truncated } = React.useMemo(
    () => collectSteps(generator, input),
    [generator, input]
  );

  const [stepIndex, setStepIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState<(typeof SPEED_OPTIONS)[number]>(1);
  const [explainOpen, setExplainOpen] = React.useState(true);
  const [showCode, setShowCode] = React.useState(false);

  const totalSteps = steps.length;
  const safeIndex = Math.min(stepIndex, Math.max(0, totalSteps - 1));
  const currentSnapshot = steps[safeIndex];

  // Reset timeline whenever generator or input changes
  React.useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [generator, input]);

  // Playback interval loop
  React.useEffect(() => {
    if (!isPlaying || totalSteps <= 1) return;

    if (stepIndex >= totalSteps - 1) {
      setIsPlaying(false);
      onComplete?.();
      return;
    }

    const baseDelayMs = 1150;
    const delayMs = Math.max(120, Math.round(baseDelayMs / speed));

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, speed, totalSteps, onComplete]);

  // Optional audio feedback on step transition
  React.useEffect(() => {
    if (!currentSnapshot || !soundEnabled) return;
    const values = Object.values(currentSnapshot.highlights);
    if (values.includes("swap")) {
      playStepTone("swap", soundEnabled);
    } else if (values.includes("compare")) {
      playStepTone("compare", soundEnabled);
    } else if (safeIndex === totalSteps - 1 && totalSteps > 1) {
      playStepTone("sorted", soundEnabled);
    }
  }, [safeIndex, currentSnapshot, soundEnabled, totalSteps]);

  const handleTogglePlay = React.useCallback(() => {
    if (totalSteps <= 1) return;
    if (safeIndex >= totalSteps - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  }, [safeIndex, totalSteps]);

  const handleStepForward = React.useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }, [totalSteps]);

  const handleStepBack = React.useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleReset = React.useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  const handleJumpEnd = React.useCallback(() => {
    setIsPlaying(false);
    setStepIndex(Math.max(0, totalSteps - 1));
  }, [totalSteps]);

  // Keyboard shortcuts: Space = play/pause, Left/Right = step, R = reset
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleStepForward();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handleStepBack();
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        handleReset();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleTogglePlay, handleStepForward, handleStepBack, handleReset]);

  if (!currentSnapshot) {
    return (
      <GlassCard className="p-8 text-center text-sm text-[var(--text-secondary)]">
        No steps generated for this input.
      </GlassCard>
    );
  }

  const progressPct =
    totalSteps > 1 ? Math.round((safeIndex / (totalSteps - 1)) * 100) : 100;

  return (
    <GlassCard elevated className="overflow-hidden p-4 sm:p-6">
      {/* Top HUD: Title, Metrics, Code toggle */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="h-3 w-3 rounded-full"
            style={{
              backgroundColor: accentColor,
              boxShadow: `0 0 12px ${accentColor}`,
            }}
            aria-hidden="true"
          />
          <h2 className="font-heading text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {title}
          </h2>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
            Step {safeIndex + 1} / {totalSteps}
          </span>
          {truncated && (
            <span className="rounded-full bg-[#FBBF24]/15 px-2 py-0.5 text-[11px] font-medium text-[#FBBF24]">
              Capped at {totalSteps} steps
            </span>
          )}
        </div>

        {/* Live Counters */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <MetricPill
            label="Comparisons"
            value={currentSnapshot.metrics.comparisons}
            color="#22D3EE"
          />
          <MetricPill
            label="Swaps"
            value={currentSnapshot.metrics.swaps}
            color="#FB7185"
          />
          {codeLines && codeLines.length > 0 && (
            <Button
              variant={showCode ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setShowCode((v) => !v)}
              aria-pressed={showCode}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {showCode ? "Hide Code" : "Show Code"}
              </span>
            </Button>
          )}
        </div>
      </div>

      {/* Visual Stage + Synchronized Code View */}
      <div
        className={cn(
          "grid gap-5",
          codeLines && showCode ? "lg:grid-cols-[1fr_360px]" : "grid-cols-1"
        )}
      >
        {/* Main Visualizer */}
        <div className="min-w-0">
          {renderVisual ? (
            renderVisual(currentSnapshot)
          ) : currentSnapshot.data.kind === "array" ? (
            <ArrayVisualizer
              data={currentSnapshot.data}
              highlights={currentSnapshot.highlights}
              pointers={currentSnapshot.pointers}
              accentColor={accentColor}
            />
          ) : (
            <div className="rounded-2xl border border-[var(--border-subtle)] p-6 text-sm text-[var(--text-secondary)]">
              Provide a custom renderer for {currentSnapshot.data.kind} snapshots.
            </div>
          )}
        </div>

        {/* Synchronized Pseudocode / Code Panel */}
        {codeLines && showCode && (
          <div className="flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--code-bg)] p-3.5 text-slate-100">
            <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Execution Trace
              </span>
              <span className="font-mono text-[11px] text-[#22D3EE]">
                Line {currentSnapshot.codeLine}
              </span>
            </div>
            <div className="flex-1 space-y-0.5 overflow-x-auto font-mono text-xs leading-6">
              {codeLines.map((cl) => {
                const isActive = cl.line === currentSnapshot.codeLine;
                return (
                  <div
                    key={cl.line}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2 py-0.5 transition-colors duration-150",
                      isActive
                        ? "bg-[#7C5CFF]/30 text-white ring-1 ring-[#7C5CFF]/60"
                        : "text-slate-400"
                    )}
                  >
                    <span className="w-3 shrink-0 select-none text-[10px] text-[#22D3EE]">
                      {isActive ? "▶" : ""}
                    </span>
                    <span className="w-4 select-none text-right text-[10px] text-slate-500">
                      {cl.line}
                    </span>
                    <pre className="whitespace-pre">{cl.text}</pre>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Live Narration + Code Execution Explanation + Step Trail */}
      <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]"
              aria-hidden="true"
            />
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                Step {safeIndex + 1} · What is happening
              </span>
              <p className="mt-0.5 text-sm sm:text-[15px] font-semibold text-[var(--text-primary)] leading-snug">
                {currentSnapshot.note}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExplainOpen((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
            aria-expanded={explainOpen}
          >
            <Lightbulb className="h-3.5 w-3.5 text-[#FBBF24]" />
            <span>{explainOpen ? "Hide Guide" : "How Code Runs"}</span>
            {explainOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {explainOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-3 flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-3">
                {/* Active Code Line callout */}
                {codeLines && (() => {
                  const activeLineObj = codeLines.find(
                    (c) => c.line === currentSnapshot.codeLine
                  );
                  if (!activeLineObj) return null;
                  return (
                    <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[var(--code-bg)] px-3 py-2 font-mono text-xs text-slate-100">
                      <span className="rounded bg-[#7C5CFF]/35 px-1.5 py-0.5 text-[10px] font-bold text-[#C4B5FD]">
                        Executing Line {activeLineObj.line}
                      </span>
                      <code className="text-[#22D3EE]">
                        {activeLineObj.text.trim()}
                      </code>
                    </div>
                  );
                })()}

                {/* Why / Code Explanation */}
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">
                    Why this step runs:{" "}
                  </strong>
                  {currentSnapshot.detail ??
                    `Line ${currentSnapshot.codeLine} updates the algorithm's state to keep its invariant intact before advancing to the next step.`}
                </p>

                {/* Compact Recent Execution Trail */}
                {safeIndex > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-[var(--text-muted)]">
                    <span className="font-mono uppercase tracking-wider text-[10px]">
                      Recent:
                    </span>
                    {steps
                      .slice(Math.max(0, safeIndex - 2), safeIndex)
                      .map((prevSnap, offset) => {
                        const prevNum = Math.max(0, safeIndex - 2) + offset;
                        return (
                          <button
                            key={prevNum}
                            type="button"
                            onClick={() => {
                              setIsPlaying(false);
                              setStepIndex(prevNum);
                            }}
                            className="max-w-[230px] truncate rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)] cursor-pointer"
                            title={`Jump back to Step ${prevNum + 1}: ${prevSnap.note}`}
                          >
                            #{prevNum + 1} {prevSnap.note}
                          </button>
                        );
                      })}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scrub Timeline */}
      <div className="mt-5 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>Timeline</span>
          <span>{progressPct}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={safeIndex}
          onChange={(e) => {
            setIsPlaying(false);
            setStepIndex(Number(e.target.value));
          }}
          aria-label="Scrub algorithm timeline"
          className="algoverse-slider w-full"
        />
      </div>

      {/* Transport Controls & Speed Slider */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            onClick={handleReset}
            aria-label="Reset to step 1 (R)"
            title="Reset (R)"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={handleStepBack}
            disabled={safeIndex === 0}
            aria-label="Step backward (Left Arrow)"
            title="Step back (←)"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleTogglePlay}
            className="min-w-[112px]"
            aria-label={isPlaying ? "Pause (Space)" : "Play (Space)"}
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>{safeIndex >= totalSteps - 1 ? "Replay" : "Play"}</span>
              </>
            )}
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={handleStepForward}
            disabled={safeIndex >= totalSteps - 1}
            aria-label="Step forward (Right Arrow)"
            title="Step forward (→)"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleJumpEnd}
            disabled={safeIndex >= totalSteps - 1}
            aria-label="Jump to final step"
            title="Jump to end"
          >
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Speed
          </span>
          <div
            className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-1"
            role="group"
            aria-label="Playback speed"
          >
            {SPEED_OPTIONS.map((opt) => {
              const active = speed === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSpeed(opt)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 font-mono text-xs font-medium cursor-pointer transition-colors",
                    active
                      ? "bg-[var(--accent-primary)] text-white shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {opt}x
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Keyboard Shortcut Hints */}
      <div className="mt-4 hidden sm:flex items-center justify-end gap-4 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
        <span>
          <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px]">
            Space
          </kbd>{" "}
          Play/Pause
        </span>
        <span>
          <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px]">
            ←
          </kbd>{" "}
          <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px]">
            →
          </kbd>{" "}
          Step
        </span>
        <span>
          <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px]">
            R
          </kbd>{" "}
          Reset
        </span>
      </div>
    </GlassCard>
  );
}

function MetricPill({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3 py-1.5">
      <span className="text-[11px] text-[var(--text-muted)]">{label}</span>
      <motion.span
        key={value}
        initial={{ scale: 1.25, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.18 }}
        className="font-mono text-sm font-bold tabular-nums"
        style={{ color }}
      >
        {value}
      </motion.span>
    </div>
  );
}
