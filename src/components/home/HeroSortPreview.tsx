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
          ? "linear-gradient(180deg, #FB923C 0%, #EA580C 52%, #C2410C 100%)"
          : "linear-gradient(180deg, #FCD34D 0%, #F59E0B 45%, #D97706 100%)",
        border: isLight
          ? "1px solid rgba(234, 88, 12, 0.55)"
          : "1px solid rgba(252, 211, 77, 0.55)",
        shadow: isLight
          ? "0 8px 20px -4px rgba(234, 88, 12, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.45)"
          : "0 8px 22px -2px rgba(245, 158, 11, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.4)",
        text: isLight ? "#C2410C" : "#FCD34D",
      };
    case "compare":
      return {
        bg: isLight
          ? "linear-gradient(180deg, #38BDF8 0%, #0284C7 55%, #0369A1 100%)"
          : "linear-gradient(180deg, #7DD3FC 0%, #38BDF8 45%, #0284C7 100%)",
        border: isLight
          ? "1px solid rgba(2, 132, 199, 0.5)"
          : "1px solid rgba(125, 211, 252, 0.5)",
        shadow: isLight
          ? "0 8px 18px -4px rgba(2, 132, 199, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.45)"
          : "0 8px 20px -2px rgba(56, 189, 248, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.4)",
        text: isLight ? "#0369A1" : "#7DD3FC",
      };
    case "sorted":
      return {
        bg: isLight
          ? "linear-gradient(180deg, #34D399 0%, #059669 55%, #047857 100%)"
          : "linear-gradient(180deg, #6EE7B7 0%, #10B981 50%, #059669 100%)",
        border: isLight
          ? "1px solid rgba(5, 150, 105, 0.45)"
          : "1px solid rgba(110, 231, 183, 0.45)",
        shadow: isLight
          ? "0 8px 18px -4px rgba(5, 150, 105, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.45)"
          : "0 8px 20px -2px rgba(16, 185, 129, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.38)",
        text: isLight ? "#047857" : "#6EE7B7",
      };
    default:
      return {
        bg: isLight
          ? "linear-gradient(180deg, rgba(148, 163, 184, 0.45) 0%, rgba(100, 116, 139, 0.62) 100%)"
          : "linear-gradient(180deg, rgba(148, 163, 184, 0.32) 0%, rgba(71, 85, 105, 0.22) 100%)",
        border: isLight
          ? "1px solid rgba(100, 116, 139, 0.28)"
          : "1px solid rgba(148, 163, 184, 0.24)",
        shadow: isLight
          ? "0 4px 10px -4px rgba(15, 23, 42, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.6)"
          : "inset 0 1px 0 rgba(255, 255, 255, 0.14)",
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
  const highlightValues = Object.values(snap.highlights);
  const stageStatus = snap.data.swappingPair || highlightValues.includes("swap")
    ? { label: "Swapping", dot: "#E07A2F", text: isLight ? "#C2410C" : "#FCD34D" }
    : highlightValues.includes("compare")
      ? { label: "Comparing", dot: "#38BDF8", text: isLight ? "#0369A1" : "#7DD3FC" }
      : idx === steps.length - 1
        ? { label: "Array Sorted", dot: "#34D399", text: isLight ? "#047857" : "#6EE7B7" }
        : { label: "O(n²) · In-Place", dot: "#94A3B8", text: isLight ? "#475569" : "#94A3B8" };

  return (
    <div className="relative w-full min-w-0 overflow-hidden rounded-[22px] border border-white/15 border-t-white/30 bg-[#0B1221]/68 p-5 shadow-[0_26px_64px_rgba(2,6,23,0.56),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl [html[data-theme='light']_&]:border-slate-900/10 [html[data-theme='light']_&]:border-t-white [html[data-theme='light']_&]:bg-white/78 [html[data-theme='light']_&]:shadow-[0_22px_54px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]">
      {/* Luminous top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-90"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--accent-primary) 35%, var(--accent-cyan) 70%, transparent 100%)",
        }}
      />

      {/* Header row */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E07A2F]/35 bg-gradient-to-br from-[#E07A2F]/22 to-[#FBBF24]/10 text-[#E07A2F] shadow-xs [html[data-theme='light']_&]:border-[#EA580C]/25 [html[data-theme='light']_&]:from-[#EA580C]/15 [html[data-theme='light']_&]:to-[#F59E0B]/10 [html[data-theme='light']_&]:text-[#EA580C]">
            <Layers className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-base font-bold tracking-tight text-[var(--text-primary)]">
              Bubble Sort
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400 sm:inline-flex [html[data-theme='light']_&]:border-emerald-600/25 [html[data-theme='light']_&]:bg-emerald-500/10 [html[data-theme='light']_&]:text-emerald-700">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 [html[data-theme='light']_&]:bg-emerald-500" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 [html[data-theme='light']_&]:bg-emerald-600" />
              </span>
              Live
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="min-w-[94px] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-2.5 py-1 text-center font-mono text-[11px] font-medium tabular-nums text-[var(--text-secondary)]">
            Step {idx + 1} / {steps.length}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause preview animation" : "Play preview animation"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 text-[var(--text-primary)] shadow-xs transition-all hover:scale-105 hover:border-[var(--accent-primary)]/45 hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
          </button>
        </div>
      </div>

      {/* Frosted Animated Bars Stage with subtle telemetry grid */}
      <div
        className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#060A14]/50 px-4 pt-3 pb-4 shadow-inner backdrop-blur-md [html[data-theme='light']_&]:border-slate-900/10 [html[data-theme='light']_&]:bg-gradient-to-b [html[data-theme='light']_&]:from-slate-100/80 [html[data-theme='light']_&]:to-slate-200/45"
        aria-label="Live sorting visualization preview"
      >
        {/* Subtle horizontal calibration gridlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 [html[data-theme='light']_&]:opacity-65"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
            backgroundSize: "100% 34px",
          }}
        />
        {/* Soft stage spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isLight
              ? "radial-gradient(ellipse 75% 55% at 50% 90%, rgba(56, 189, 248, 0.12), transparent 72%)"
              : "radial-gradient(ellipse 75% 55% at 50% 90%, rgba(56, 189, 248, 0.1), transparent 72%)",
          }}
        />

        {/* Stage Status Pill + Legend */}
        <div className="relative z-10 mb-2 flex items-center justify-between gap-2 text-[10px] font-medium text-[var(--text-muted)]">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-2 py-0.5 font-mono text-[10px] font-semibold"
            style={{ color: stageStatus.text }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: stageStatus.dot,
                boxShadow: `0 0 6px ${stageStatus.dot}`,
              }}
            />
            {stageStatus.label}
          </span>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_6px_rgba(56,189,248,0.6)]" />
              Compare
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E07A2F] shadow-[0_0_6px_rgba(224,122,47,0.6)]" />
              Swap
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34D399] shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
              Sorted
            </span>
          </div>
        </div>

        <div className="relative z-10 flex h-[156px] items-end justify-center gap-3 px-1">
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
                  className="relative w-full overflow-hidden rounded-t-xl rounded-b-md transition-all duration-200"
                  style={{
                    height: `${heightPct}%`,
                    background: style.bg,
                    border: style.border,
                    boxShadow: style.shadow,
                  }}
                >
                  {/* Sculpted diagonal glass sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 45%, transparent 60%)",
                    }}
                  />
                </div>
                <span className="mt-1 font-mono text-[9.5px] text-[var(--text-muted)] opacity-75">
                  [{i}]
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Caption + Stepper Buttons */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 px-2.5 py-1.5 font-mono text-[11.5px] text-[var(--text-secondary)]">
          <span className="mr-1.5 shrink-0 font-bold text-[var(--accent-primary)]">&gt;</span>
          <span className="truncate">{snap.note}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx((p) => (p <= 0 ? steps.length - 1 : p - 1));
            }}
            aria-label="Previous step"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 text-[var(--text-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx((p) => (p >= steps.length - 1 ? 0 : p + 1));
            }}
            aria-label="Next step"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 text-[var(--text-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Clickable Segmented Progress Bar */}
      <div className="mt-3.5 grid grid-cols-6 gap-1.5">
        {Array.from({ length: segments }).map((_, sIdx) => {
          const active = sIdx < filledSegments;
          const targetStep = Math.min(
            steps.length - 1,
            Math.round((sIdx / (segments - 1)) * (steps.length - 1))
          );
          return (
            <button
              key={sIdx}
              type="button"
              onClick={() => {
                setPlaying(false);
                setIdx(targetStep);
              }}
              aria-label={`Jump to segment ${sIdx + 1}`}
              className="h-1.5 rounded-full transition-all duration-300 hover:scale-y-125 cursor-pointer"
              style={{
                background: active
                  ? "linear-gradient(90deg, var(--accent-primary), var(--accent-amber))"
                  : "rgba(148, 163, 184, 0.22)",
                boxShadow: active
                  ? isLight
                    ? "0 2px 6px rgba(234, 88, 12, 0.28)"
                    : "0 0 10px rgba(224, 122, 47, 0.35)"
                  : "none",
              }}
            />
          );
        })}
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
