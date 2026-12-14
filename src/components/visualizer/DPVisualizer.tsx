"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type { DPSnapshotData } from "@/engine/types";
import { cn } from "@/lib/utils";

interface DPVisualizerProps {
  data: DPSnapshotData;
}

export function DPVisualizer({ data }: DPVisualizerProps) {
  const { rowLabels, colLabels, table, activeCell, dependencies = [] } = data;

  const isDep = (r: number, c: number) =>
    dependencies.some(([dr, dc]) => dr === r && dc === c);

  const isActive = (r: number, c: number) =>
    activeCell && activeCell[0] === r && activeCell[1] === c;

  const activeInfo = activeCell
    ? {
        row: rowLabels[activeCell[0]] ?? `R${activeCell[0]}`,
        col: colLabels[activeCell[1]] ?? `C${activeCell[1]}`,
        val: table[activeCell[0]]?.[activeCell[1]],
      }
    : null;

  return (
    <div className="flex flex-col gap-3">
      {/* Friendly Plain-English Focus + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-2">
          {activeInfo ? (
            <span className="rounded-full border border-[#7C5CFF]/45 bg-[#7C5CFF]/15 px-3 py-0.5 text-xs font-semibold text-[#C4B5FD]">
              Filling box ({activeInfo.row}, {activeInfo.col})
              {activeInfo.val !== null && activeInfo.val !== undefined
                ? ` → ${activeInfo.val}`
                : ""}
            </span>
          ) : (
            <span className="text-xs text-[var(--text-muted)]">
              Starting grid — press Play or Next Step to watch it fill
            </span>
          )}
          {dependencies.length > 0 && (
            <span className="rounded-full border border-[#FBBF24]/45 bg-[#FBBF24]/15 px-3 py-0.5 text-xs font-semibold text-[#FBBF24]">
              Uses {dependencies.length} yellow answer
              {dependencies.length > 1 ? "s" : ""}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <Dot color="#4F46E5" label="Filling now" />
          <Dot color="#D97706" label="Reading from" />
          <Dot color="#16A34A" label="Saved answer" />
        </div>
      </div>

      {/* Roomy, Easy-to-Read Grid Stage */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-5">
        <table className="mx-auto border-separate border-spacing-2 font-mono text-xs sm:text-sm">
          <thead>
            <tr>
              <th className="px-2 py-1.5 text-left text-[11px] text-[var(--text-muted)]" />
              {colLabels.map((col, cIdx) => (
                <th
                  key={cIdx}
                  className="min-w-[54px] rounded-xl bg-[var(--bg-elevated)]/70 px-3 py-2 text-center text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.map((row, rIdx) => (
              <tr key={rIdx}>
                <th className="rounded-xl bg-[var(--bg-elevated)]/70 px-3 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] whitespace-nowrap">
                  {rowLabels[rIdx]}
                </th>
                {row.map((val, cIdx) => {
                  const active = isActive(rIdx, cIdx);
                  const dep = isDep(rIdx, cIdx);
                  const filled = val !== null && val !== "";
                  const strVal = String(val ?? "");

                  const isWall = strVal === "■";
                  const isQueen = strVal === "♛";
                  const isBacktrack =
                    strVal === "✕" || strVal === "SKIP" || strVal === "NO";
                  const isGoal =
                    strVal === "★" || strVal === "PICK" || strVal === "YES";

                  return (
                    <td key={cIdx}>
                      <motion.div
                        key={`${rIdx}-${cIdx}-${strVal}`}
                        initial={active ? { scale: 0.72, opacity: 0.45 } : false}
                        animate={{ scale: active ? 1.09 : 1, opacity: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 22,
                        }}
                        className={cn(
                          "flex h-12 min-w-[54px] items-center justify-center rounded-xl border px-2.5 text-sm font-bold tabular-nums transition-colors",
                          isWall
                            ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                            : active && isBacktrack
                              ? "border-[var(--accent-pink)] bg-[var(--accent-pink)] text-white"
                              : active
                                ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                                : dep
                                  ? "border-[var(--accent-amber)] bg-[var(--accent-amber)]/15 text-[var(--accent-amber)]"
                                  : isBacktrack
                                    ? "border-[var(--accent-pink)]/40 bg-[var(--accent-pink)]/10 text-[var(--accent-pink)]"
                                    : isQueen || isGoal
                                      ? "border-[var(--accent-lime)]/50 bg-[var(--accent-lime)]/15 text-[var(--accent-lime)]"
                                      : filled
                                        ? "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 text-[var(--text-muted)]"
                        )}
                      >
                        {val === null ? "·" : val}
                      </motion.div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Dot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
