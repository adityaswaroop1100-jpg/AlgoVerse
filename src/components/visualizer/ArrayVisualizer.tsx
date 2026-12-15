"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type {
  ArraySnapshotData,
  HighlightKind,
  Pointer,
} from "@/engine/types";
import { cn } from "@/lib/utils";

interface ArrayVisualizerProps {
  data: ArraySnapshotData;
  highlights: Record<number | string, HighlightKind>;
  pointers: Pointer[];
  accentColor?: string;
}

const highlightBarStyles: Record<
  HighlightKind,
  { bg: string; border: string; glow?: string; text: string }
> = {
  compare: {
    bg: "linear-gradient(180deg, #FB923C 0%, #EA580C 100%)",
    border: "#FB923C",
    glow: "0 0 20px rgba(249, 115, 22, 0.45)",
    text: "#FB923C",
  },
  swap: {
    bg: "linear-gradient(180deg, #FB7185 0%, #E11D48 100%)",
    border: "#FB7185",
    glow: "0 0 20px rgba(251, 113, 133, 0.45)",
    text: "#FB7185",
  },
  sorted: {
    bg: "linear-gradient(180deg, #4ADE80 0%, #16A34A 100%)",
    border: "#22C55E",
    text: "#22C55E",
  },
  active: {
    bg: "linear-gradient(180deg, #818CF8 0%, #4F46E5 100%)",
    border: "#818CF8",
    text: "#818CF8",
  },
  pivot: {
    bg: "linear-gradient(180deg, #FBBF24 0%, #D97706 100%)",
    border: "#F59E0B",
    text: "#F59E0B",
  },
  found: {
    bg: "linear-gradient(180deg, #4ADE80 0%, #16A34A 100%)",
    border: "#22C55E",
    text: "#22C55E",
  },
  eliminated: {
    bg: "rgba(148, 163, 184, 0.18)",
    border: "rgba(148, 163, 184, 0.25)",
    text: "#64748B",
  },
  visited: {
    bg: "#38BDF8",
    border: "#38BDF8",
    text: "#38BDF8",
  },
  frontier: {
    bg: "#F59E0B",
    border: "#F59E0B",
    text: "#F59E0B",
  },
  path: {
    bg: "#22C55E",
    border: "#22C55E",
    text: "#22C55E",
  },
};

const pointerToneClass: Record<NonNullable<Pointer["tone"]>, string> = {
  violet: "bg-[#7C5CFF]/20 text-[#C4B5FD] border-[#7C5CFF]/50",
  cyan: "bg-[#22D3EE]/20 text-[#22D3EE] border-[#22D3EE]/50",
  lime: "bg-[#A3E635]/20 text-[#A3E635] border-[#A3E635]/50",
  amber: "bg-[#FBBF24]/20 text-[#FBBF24] border-[#FBBF24]/50",
  pink: "bg-[#FB7185]/20 text-[#FB7185] border-[#FB7185]/50",
};

export function ArrayVisualizer({
  data,
  highlights,
  pointers,
  accentColor = "#7C5CFF",
}: ArrayVisualizerProps) {
  const { items, swappingPair } = data;
  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="flex flex-col gap-4">
      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
        <span className="font-mono uppercase tracking-wider text-[11px] text-[var(--text-muted)]">
          Array State ({items.length} elements)
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <LegendDot color="#FB923C" label="Comparing" />
          <LegendDot color="#FB7185" label="Swapping" />
          <LegendDot color="#818CF8" label="Active" />
          <LegendDot color="#22C55E" label="Sorted" />
        </div>
      </div>

      {/* Stage */}
      <div
        className="relative flex h-[270px] sm:h-[300px] w-full items-end justify-center gap-2 sm:gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3 sm:px-6 pt-8 pb-12 overflow-hidden"
        role="img"
        aria-label={`Array visualization: ${items.map((i) => i.value).join(", ")}`}
      >
        {/* Subtle horizontal reference lines */}
        <div
          className="pointer-events-none absolute inset-x-4 top-8 bottom-12 flex flex-col justify-between opacity-25"
          aria-hidden="true"
        >
          <div className="border-t border-dashed border-[var(--border-strong)]" />
          <div className="border-t border-dashed border-[var(--border-strong)]" />
          <div className="border-t border-dashed border-[var(--border-strong)]" />
        </div>

        {items.map((item, idx) => {
          const highlight = highlights[idx];
          const styleDef = highlight ? highlightBarStyles[highlight] : null;
          const heightPercent = Math.max(14, (item.value / maxValue) * 100);
          const isSwapping =
            swappingPair &&
            (swappingPair[0] === idx || swappingPair[1] === idx);
          const isLeftSwap = swappingPair && swappingPair[0] === idx;
          const indexPointers = pointers.filter((p) => p.index === idx);

          return (
            <motion.div
              key={item.id}
              layout
              initial={false}
              animate={{
                y: isSwapping ? (isLeftSwap ? -14 : -6) : 0,
                scale:
                  highlight === "compare"
                    ? 1.04
                    : highlight === "swap"
                      ? 1.06
                      : 1,
              }}
              transition={{
                layout: { type: "spring", stiffness: 360, damping: 28 },
                y: { type: "spring", stiffness: 420, damping: 24 },
                scale: { type: "spring", stiffness: 420, damping: 24 },
              }}
              className="relative flex h-full flex-1 max-w-[68px] flex-col items-center justify-end"
            >
              {/* Value badge above bar */}
              <motion.span
                layout="position"
                className={cn(
                  "mb-1.5 font-mono text-xs sm:text-sm font-semibold tabular-nums transition-colors",
                  highlight ? "" : "text-[var(--text-primary)]"
                )}
                style={styleDef ? { color: styleDef.text } : undefined}
              >
                {item.value}
              </motion.span>

              {/* Bar */}
              <motion.div
                layout="size"
                className="w-full rounded-t-xl rounded-b-md border transition-shadow duration-200"
                style={{
                  height: `${heightPercent}%`,
                  background:
                    styleDef?.bg ??
                    `linear-gradient(180deg, ${accentColor}CC 0%, ${accentColor}55 100%)`,
                  borderColor: styleDef?.border ?? `${accentColor}77`,
                  boxShadow: styleDef?.glow
                    ? `${styleDef.glow}, inset 0 1px 0 rgba(255,255,255,0.35)`
                    : "inset 0 1px 0 rgba(255,255,255,0.28)",
                }}
              />

              {/* Index & Pointers below bar */}
              <div className="absolute -bottom-10 flex flex-col items-center gap-0.5">
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  [{idx}]
                </span>
                <div className="flex items-center gap-1 min-h-[18px]">
                  {indexPointers.map((ptr) => (
                    <motion.span
                      key={`${ptr.label}-${idx}`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "rounded-md border px-1.5 py-0.2 font-mono text-[10px] font-semibold leading-4",
                        pointerToneClass[ptr.tone ?? "cyan"]
                      )}
                    >
                      {ptr.label}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
