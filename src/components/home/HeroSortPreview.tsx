"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Layers, Pause, Play, ArrowUpRight } from "lucide-react";
import { bubbleSortGenerator } from "@/engine/algorithms/bubbleSort";
import { collectSteps } from "@/engine/runner";
import type { HighlightKind } from "@/engine/types";

const PREVIEW_INPUT = [26, 19, 38, 58, 84, 92];

function getBarStyle(highlight?: HighlightKind) {
  switch (highlight) {
    case "compare":
    case "swap":
      return {
        bg: "linear-gradient(180deg, #FB923C 0%, #EA580C 100%)",
        shadow: "0 0 22px rgba(249, 115, 22, 0.55)",
        text: "#FBBF24",
      };
    case "sorted":
      return {
        bg: "linear-gradient(180deg, #4ADE80 0%, #16A34A 100%)",
        shadow: "0 0 14px rgba(34, 197, 94, 0.35)",
        text: "#4ADE80",
      };
    default:
      return {
        bg: "linear-gradient(180deg, #6366F1 0%, #312E81 100%)",
        shadow: "none",
        text: "#E2E8F0",
      };
  }
}

export function HeroSortPreview() {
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
    <div className="relative overflow-hidden rounded-2xl border border-white/15 border-t-white/25 bg-[#0B101B]/82 p-5 shadow-[0_20px_56px_rgba(2,6,23,0.65)] backdrop-blur-xl [html[data-theme='light']_&]:border-[var(--border-strong)] [html[data-theme='light']_&]:bg-white/92 [html[data-theme='light']_&]:shadow-[0_18px_48px_rgba(15,23,42,0.12)]">
      {/* Header row */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E07A2F]/18 text-[#E07A2F]">
            <Layers className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-base font-bold text-[var(--text-primary)]">
              Bubble Sort
            </span>
            <span className="hidden items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 sm:inline-flex [html[data-theme='light']_&]:text-emerald-700">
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Bars Stage */}
      <div
        className="flex h-[180px] items-end justify-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[#070B14]/85 px-5 pt-6 pb-4 [html[data-theme='light']_&]:bg-slate-900"
        aria-label="Live sorting visualization preview"
      >
        {snap.data.items.map((item, i) => {
          const highlight = snap.highlights[i];
          const style = getBarStyle(highlight);
          const heightPct = Math.max(20, (item.value / maxVal) * 100);
          const swapping =
            snap.data.swappingPair &&
            (snap.data.swappingPair[0] === i ||
              snap.data.swappingPair[1] === i);

          return (
            <motion.div
              key={item.id}
              layout
              animate={{ y: swapping ? -8 : 0 }}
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
                className="w-full rounded-t-lg rounded-b-sm transition-shadow duration-200"
                style={{
                  height: `${heightPct}%`,
                  background: style.bg,
                  boxShadow: style.shadow,
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Caption + Stepper Buttons */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="truncate font-mono text-xs text-[var(--text-secondary)]">
          <span className="mr-1.5 text-[#E07A2F]">&gt;</span>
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
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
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
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Segmented Orange Progress Bar */}
      <div className="mt-3.5 grid grid-cols-6 gap-1.5">
        {Array.from({ length: segments }).map((_, sIdx) => (
          <div
            key={sIdx}
            className="h-1.5 rounded-full transition-colors duration-200"
            style={{
              backgroundColor:
                sIdx < filledSegments ? "#E07A2F" : "rgba(148, 163, 184, 0.22)",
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
