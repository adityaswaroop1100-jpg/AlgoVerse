"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
} from "lucide-react";
import { bubbleSortGenerator } from "@/engine/algorithms/bubbleSort";
import { collectSteps } from "@/engine/runner";
import type { HighlightKind } from "@/engine/types";
import { useAppStore } from "@/store/useAppStore";

const PREVIEW_INPUT = [26, 19, 38, 58, 84, 92];

function getBarStyle(highlight: HighlightKind | undefined, isLight: boolean) {
  switch (highlight) {
    case "swap":
      return {
        bg: isLight
          ? "linear-gradient(180deg, #F97316 0%, #C2410C 100%)"
          : "linear-gradient(180deg, #FBBF24 0%, #E07A2F 100%)",
        border: isLight
          ? "1px solid rgba(234, 88, 12, 0.45)"
          : "1px solid rgba(251, 191, 36, 0.45)",
        shadow: isLight
          ? "0 6px 16px rgba(234, 88, 12, 0.22)"
          : "0 6px 18px rgba(224, 122, 47, 0.28)",
        text: isLight ? "#C2410C" : "#FBBF24",
      };
    case "compare":
      return {
        bg: isLight
          ? "linear-gradient(180deg, #0EA5E9 0%, #0369A1 100%)"
          : "linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)",
        border: isLight
          ? "1px solid rgba(2, 132, 199, 0.4)"
          : "1px solid rgba(56, 189, 248, 0.45)",
        shadow: isLight
          ? "0 6px 14px rgba(2, 132, 199, 0.18)"
          : "0 6px 16px rgba(56, 189, 248, 0.24)",
        text: isLight ? "#0369A1" : "#7DD3FC",
      };
    case "sorted":
      return {
        bg: isLight
          ? "linear-gradient(180deg, #10B981 0%, #047857 100%)"
          : "linear-gradient(180deg, #34D399 0%, #059669 100%)",
        border: isLight
          ? "1px solid rgba(5, 150, 105, 0.35)"
          : "1px solid rgba(52, 211, 153, 0.38)",
        shadow: isLight
          ? "0 4px 12px rgba(5, 150, 105, 0.16)"
          : "0 4px 14px rgba(16, 185, 129, 0.2)",
        text: isLight ? "#047857" : "#6EE7B7",
      };
    default:
      return {
        bg: isLight
          ? "linear-gradient(180deg, rgba(100, 116, 139, 0.72) 0%, rgba(71, 85, 105, 0.86) 100%)"
          : "linear-gradient(180deg, rgba(148, 163, 184, 0.38) 0%, rgba(100, 116, 139, 0.22) 100%)",
        border: isLight
          ? "1px solid rgba(71, 85, 105, 0.25)"
          : "1px solid rgba(148, 163, 184, 0.24)",
        shadow: "none",
        text: isLight ? "#334155" : "#CBD5E1",
      };
  }
}

export function HeroSortPreview() {
  const theme = useAppStore((s) => s.theme);
  const isLight = theme === "light";

  const { steps } = React.useMemo(
    () => collectSteps(bubbleSortGenerator, PREVIEW_INPUT),
    []
  );
  const [idx, setIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);

  React.useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const isLast = idx >= steps.length - 1;
    const delay = isLast ? 2200 : 850;

    const timer = window.setTimeout(() => {
      setIdx((prev) => (prev >= steps.length - 1 ? 0 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [idx, playing, steps.length]);

  const snap = steps[idx];
  if (!snap || snap.data.kind !== "array") return null;

  const maxVal = Math.max(...snap.data.items.map((i) => i.value), 1);
  const segments = 6;
  const filledSegments = Math.max(
    1,
    Math.round(((idx + 1) / Math.max(1, steps.length)) * segments)
  );

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 border-t-white/25 bg-[#0B1221]/58 p-5 shadow-[0_24px_60px_rgba(2,6,23,0.52)] backdrop-blur-2xl [html[data-theme='light']_&]:border-white/80 [html[data-theme='light']_&]:bg-white/64 [html[data-theme='light']_&]:shadow-[0_20px_50px_rgba(15,23,42,0.11)]">
      {/* Header row */}
      <div className="mb-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E07A2F]/30 bg-[#E07A2F]/15 text-[#E07A2F]">
            <Layers className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-base font-bold text-[var(--text-primary)]">
              Bubble Sort
            </span>
            <span className="hidden items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-medium text-emerald-400 sm:inline-flex [html[data-theme='light']_&]:text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 [html[data-theme='light']_&]:bg-emerald-600" />
              Live
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            Step {idx + 1} / {steps.length}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause preview animation" : "Play preview animation"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/75 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
          </button>
        </div>
      </div>

      {/* Frosted Animated Bars Stage */}
      <div
        className="flex flex-col rounded-xl border border-white/10 bg-[#060A14]/42 px-4 pt-3 pb-4 backdrop-blur-md [html[data-theme='light']_&]:border-slate-900/10 [html[data-theme='light']_&]:bg-slate-900/[0.045]"
        aria-label="Live sorting visualization preview"
      >
        {/* Subtle Legend */}
        <div className="mb-2 flex items-center justify-end gap-3 text-[10px] font-medium text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            Compare
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E07A2F]" />
            Swap
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            Sorted
          </span>
        </div>

        <div className="flex h-[156px] items-end justify-center gap-3 px-1">
          {snap.data.items.map((item, i) => {
            const highlight = snap.highlights[i];
            const style = getBarStyle(highlight, isLight);
            const heightPct = Math.max(20, (item.value / maxVal) * 100);
            const swapping =
              snap.data.swappingPair &&
              (snap.data.swappingPair[0] === i ||
                snap.data.swappingPair[1] === i);

            return (
              <motion.div
                key={item.id}
                layout
                animate={{ y: swapping ? -7 : 0 }}
                transition={{
                  layout: { type: "spring", stiffness: 360, damping: 28 },
                  y: { type: "spring", stiffness: 400, damping: 24 },
                }}
                className="flex h-full flex-1 flex-col items-center justify-end"
              >
                <span
                  className="mb-1.5 font-mono text-xs font-bold tabular-nums"
                  style={{ color: style.text }}
                >
                  {item.value}
                </span>
                <div
                  className="w-full rounded-t-lg rounded-b-sm transition-all duration-200"
                  style={{
                    height: `${heightPct}%`,
                    background: style.bg,
                    border: style.border,
                    boxShadow: style.shadow,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Caption + Stepper Buttons */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="line-clamp-1 font-mono text-[11.5px] text-[var(--text-secondary)]">
          <span className="mr-1.5 text-[var(--accent-primary)]">&gt;</span>
          {snap.note}
        </p>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx((p) => Math.max(0, p - 1));
            }}
            aria-label="Previous step"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx((p) => Math.min(steps.length - 1, p + 1));
            }}
            aria-label="Next step"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Segmented Progress Bar */}
      <div className="mt-3.5 grid grid-cols-6 gap-1.5">
        {Array.from({ length: segments }).map((_, sIdx) => (
          <div
            key={sIdx}
            className="h-1.5 rounded-full transition-colors duration-200"
            style={{
              backgroundColor:
                sIdx < filledSegments
                  ? "var(--accent-primary)"
                  : "rgba(148, 163, 184, 0.22)",
            }}
          />
        ))}
      </div>

      <Link
        href="/algorithms/bubble-sort"
        className="mt-3.5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
      >
        <span>Open full interactive playground</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
