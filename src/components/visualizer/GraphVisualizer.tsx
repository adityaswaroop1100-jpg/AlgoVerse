"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type {
  GraphSnapshotData,
  HighlightKind,
} from "@/engine/types";
import { cn } from "@/lib/utils";

interface GraphVisualizerProps {
  data: GraphSnapshotData;
  highlights: Record<number | string, HighlightKind>;
  accentColor?: string;
}

const NODE_COLORS: Record<
  HighlightKind,
  { fill: string; stroke: string; text: string; tag: string }
> = {
  active: { fill: "#0F766E", stroke: "#99F6E4", text: "#FFFFFF", tag: "Looking here" },
  compare: { fill: "#1D4ED8", stroke: "#BFDBFE", text: "#FFFFFF", tag: "Checking" },
  frontier: { fill: "#B45309", stroke: "#FDE68A", text: "#FFFFFF", tag: "Up next" },
  visited: { fill: "#0369A1", stroke: "#BAE6FD", text: "#FFFFFF", tag: "Seen" },
  sorted: { fill: "#15803D", stroke: "#BBF7D0", text: "#FFFFFF", tag: "Done" },
  path: { fill: "#15803D", stroke: "#BBF7D0", text: "#FFFFFF", tag: "Chosen" },
  found: { fill: "#15803D", stroke: "#BBF7D0", text: "#FFFFFF", tag: "Found!" },
  swap: { fill: "#C2410C", stroke: "#FED7AA", text: "#FFFFFF", tag: "Skipped / Fixing" },
  pivot: { fill: "#B45309", stroke: "#FDE68A", text: "#FFFFFF", tag: "Pivot" },
  eliminated: { fill: "#75736B", stroke: "#A8A69E", text: "#FFFFFF", tag: "Ignored" },
};

function friendlyStructureHeader(name?: string): { title: string; subtitle: string } {
  if (name === "Queue") {
    return {
      title: "Waiting Line (Queue)",
      subtitle: "First in, first out — explores layer by layer.",
    };
  }
  if (name === "Stack") {
    return {
      title: "Active Trail (Stack)",
      subtitle: "Last in, first out — dives deep, then steps back.",
    };
  }
  return {
    title: "Up Next (Closest First)",
    subtitle: "Always picks the smallest cost next.",
  };
}

export function GraphVisualizer({
  data,
  highlights,
  accentColor = "#38BDF8",
}: GraphVisualizerProps) {
  const nodeMap = React.useMemo(() => {
    const map = new Map<string, (typeof data.nodes)[number]>();
    for (const n of data.nodes) map.set(n.id, n);
    return map;
  }, [data.nodes]);

  const activeNodes = data.nodes.filter(
    (n) => highlights[n.id] === "active" || highlights[n.id] === "found"
  );
  const structInfo = friendlyStructureHeader(data.structureName);

  return (
    <div className="flex flex-col gap-3">
      {/* Simple Plain-English Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-2">
          {activeNodes.length > 0 && (
            <span className="rounded-full border border-[#7C5CFF]/45 bg-[#7C5CFF]/15 px-3 py-0.5 text-xs font-semibold text-[#C4B5FD]">
              Currently at: {activeNodes.map((n) => n.label).join(", ")}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3.5">
          <Dot color="#0F766E" label="Current step" />
          <Dot color="#B45309" label="Waiting next" />
          <Dot color="#15803D" label="Finished / Best path" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        {/* Spacious, Clean SVG Canvas */}
        <div className="relative flex h-[330px] w-full items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-3 overflow-hidden">
          <svg
            viewBox="0 0 520 300"
            className="h-full w-full max-w-[540px]"
            role="img"
            aria-label="Step-by-step graph visualization"
          >
            <defs>
              <marker
                id="av-arrow"
                viewBox="0 0 10 10"
                refX="25"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
              </marker>
              <marker
                id="av-arrow-active"
                viewBox="0 0 10 10"
                refX="25"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#A3E635" />
              </marker>
            </defs>

            {/* Edges with smooth glow + traveling signal dot on active/path edges */}
            {data.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;

              const isHighlighted =
                edge.state === "path" || edge.state === "active";
              const stroke =
                edge.state === "path"
                  ? "#16A34A"
                  : edge.state === "active"
                    ? "#D97706"
                    : edge.state === "visited"
                      ? "#0284C7"
                      : "var(--border-strong)";

              const strokeWidth = isHighlighted ? 4 : 2;
              const mx = (from.x + to.x) / 2;
              const my = (from.y + to.y) / 2;

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <motion.line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    markerEnd={
                      edge.directed
                        ? edge.state === "path"
                          ? "url(#av-arrow-active)"
                          : "url(#av-arrow)"
                        : undefined
                    }
                    initial={false}
                    animate={{ stroke, strokeWidth }}
                    transition={{ duration: 0.35 }}
                  />

                  {/* Subtle traveling dot along active/path edge so movement is unmistakable */}
                  {isHighlighted && (
                    <motion.circle
                      r={4}
                      fill={edge.state === "path" ? "#ECFCCB" : "#FEF08A"}
                      initial={{ cx: from.x, cy: from.y, opacity: 0.9 }}
                      animate={{ cx: to.x, cy: to.y, opacity: [0.95, 0.95, 0] }}
                      transition={{
                        duration: 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  {edge.weight !== undefined && (
                    <g transform={`translate(${mx}, ${my})`}>
                      <rect
                        x={-15}
                        y={-11}
                        width={30}
                        height={22}
                        rx={8}
                        fill="var(--bg-surface)"
                        stroke={stroke}
                        strokeWidth={1.4}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="var(--text-primary)"
                        fontSize={12}
                        fontFamily="var(--font-jetbrains-mono), monospace"
                        fontWeight={700}
                      >
                        {edge.weight}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {data.nodes.map((node) => {
              const hl = highlights[node.id];
              const isFocus = hl === "active" || hl === "found" || hl === "swap";
              const style = hl
                ? NODE_COLORS[hl]
                : {
                    fill: "var(--bg-surface)",
                    stroke: "var(--border-strong)",
                    text: "var(--text-primary)",
                    tag: "",
                  };

              const distLabel =
                node.distance === "∞"
                  ? "far (∞)"
                  : node.distance !== undefined
                    ? `cost ${node.distance}`
                    : null;

              return (
                <motion.g
                  key={node.id}
                  initial={false}
                  animate={{ scale: isFocus ? 1.14 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                >
                  {isFocus && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={30}
                      fill="none"
                      stroke={style.fill}
                      strokeWidth={2.5}
                      initial={{ opacity: 0.85, scale: 0.9 }}
                      animate={{
                        opacity: [0.85, 0.15, 0.85],
                        scale: [0.95, 1.14, 0.95],
                      }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={24}
                    fill={style.fill}
                    stroke={style.stroke}
                    strokeWidth={hl ? 3 : 2}
                  />
                  <text
                    x={node.x}
                    y={node.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={style.text}
                    fontSize={14}
                    fontFamily="var(--font-space-grotesk), sans-serif"
                    fontWeight={700}
                  >
                    {node.label}
                  </text>

                  {distLabel && (
                    <g transform={`translate(${node.x}, ${node.y - 34})`}>
                      <rect
                        x={-28}
                        y={-10}
                        width={56}
                        height={20}
                        rx={10}
                        fill="var(--bg-surface)"
                        stroke={
                          node.distance === "∞"
                            ? "var(--border-strong)"
                            : "var(--accent-cyan)"
                        }
                        strokeWidth={1.2}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={
                          node.distance === "∞"
                            ? "var(--text-muted)"
                            : "var(--accent-cyan)"
                        }
                        fontSize={10}
                        fontFamily="var(--font-jetbrains-mono), monospace"
                        fontWeight={700}
                      >
                        {distLabel}
                      </text>
                    </g>
                  )}
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* Friendly Side Panel explaining what the algorithm tracks */}
        <div className="flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 p-4">
          <span className="font-heading text-xs font-bold text-[var(--text-primary)]">
            {structInfo.title}
          </span>
          <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
            {structInfo.subtitle}
          </p>

          <div className="mt-3 flex flex-1 flex-col gap-1.5 overflow-y-auto">
            {data.structureItems && data.structureItems.length > 0 ? (
              data.structureItems.map((item, i) => (
                <motion.div
                  key={`${item}-${i}`}
                  layout
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={cn(
                    "rounded-xl border px-3 py-2 font-mono text-xs font-semibold",
                    i === 0
                      ? "border-[#22D3EE]/60 bg-[#22D3EE]/15 text-[#22D3EE]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                  )}
                >
                  {item}
                </motion.div>
              ))
            ) : (
              <span className="rounded-xl border border-dashed border-[var(--border-subtle)] p-3 text-center text-xs text-[var(--text-muted)]">
                Nothing waiting right now
              </span>
            )}
          </div>
        </div>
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
