"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ScenarioItem } from "@/data/scenariosTypes";
import { SCENARIO_GROUP_MAP } from "@/data/scenarioGroups";
import { cn } from "@/lib/utils";

interface ZonePoint {
  id: string;
  label: string;
  done: number;
  total: number;
  pct: number;
  accent: string;
}

export function Tilt3DCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 24,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: "preserve-3d",
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

export function StudyCrystal3D({ level }: { level: number }) {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex h-14 w-14 shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-[#38BDF8]/25 via-[#E07A2F]/20 to-[#FBBF24]/25 blur-md" />
      <svg viewBox="0 0 64 64" className="relative h-14 w-14 drop-shadow-[0_10px_18px_rgba(56,189,248,0.28)]">
        <defs>
          <linearGradient id="crys-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="crys-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="crys-base" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#E07A2F" />
          </linearGradient>
        </defs>
        {/* Top Pyramid Facets */}
        <polygon points="32,6 12,26 32,34" fill="url(#crys-left)" />
        <polygon points="32,6 52,26 32,34" fill="url(#crys-right)" />
        {/* Bottom Facets */}
        <polygon points="12,26 32,58 32,34" fill="#0369A1" opacity="0.92" />
        <polygon points="52,26 32,58 32,34" fill="#CBD5E1" opacity="0.88" />
        {/* Equatorial Gold Orbit Ring */}
        <ellipse
          cx="32"
          cy="32"
          rx="26"
          ry="9"
          transform="rotate(-18 32 32)"
          fill="none"
          stroke="url(#crys-base)"
          strokeWidth="2.2"
          strokeDasharray="115 24"
        />
        <circle cx="54" cy="24" r="3" fill="#FBBF24" />
      </svg>
      <span className="absolute -bottom-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-1.5 py-0.2 font-mono text-[9px] font-bold text-[var(--text-primary)] shadow-xs">
        L{level}
      </span>
    </motion.div>
  );
}

export function IsometricZoneSkyline({ zones }: { zones: ZonePoint[] }) {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const baseY = 178;
  const maxBarH = 118;
  const stepX = 76;
  const startX = 48;

  const active = zones.find((z) => z.id === hoveredId) ?? null;

  return (
    <div className="flex flex-col gap-3">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 640 215"
          className="mx-auto h-auto w-full min-w-[520px] select-none"
          role="img"
          aria-label="3D Isometric Algorithm Zone Completion Skyline"
        >
          {/* Subtle 3D Isometric Floor Plane */}
          <polygon
            points="16,184 624,184 600,204 40,204"
            fill="var(--bg-elevated)"
            opacity="0.45"
          />

          {zones.map((z, idx) => {
            const x = startX + idx * stepX;
            const w = 22; // half-width of isometric pillar
            const d = 10; // isometric depth Y-offset
            const isHovered = hoveredId === z.id;
            const fillH = Math.max(8, Math.round((z.pct / 100) * maxBarH));
            const ghostTop = baseY - maxBarH;
            const fillTop = baseY - fillH;

            return (
              <g
                key={z.id}
                className="cursor-pointer transition-transform duration-200"
                style={{
                  transform: isHovered ? "translateY(-5px)" : "translateY(0px)",
                }}
                onMouseEnter={() => setHoveredId(z.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Ghost Capacity Pillar (shows 100% wireframe height) */}
                <polygon
                  points={`${x - w},${ghostTop} ${x},${ghostTop - d} ${x + w},${ghostTop} ${x},${ghostTop + d}`}
                  fill="var(--bg-elevated)"
                  fillOpacity="0.28"
                  stroke="var(--border-subtle)"
                  strokeWidth="1"
                />
                <polygon
                  points={`${x - w},${ghostTop} ${x},${ghostTop + d} ${x},${baseY + d} ${x - w},${baseY}`}
                  fill="var(--bg-elevated)"
                  fillOpacity="0.16"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.8"
                />
                <polygon
                  points={`${x + w},${ghostTop} ${x},${ghostTop + d} ${x},${baseY + d} ${x + w},${baseY}`}
                  fill="var(--bg-elevated)"
                  fillOpacity="0.24"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.8"
                />

                {/* Filled 3D Extruded Pillar */}
                {/* Left face */}
                <polygon
                  points={`${x - w},${fillTop} ${x},${fillTop + d} ${x},${baseY + d} ${x - w},${baseY}`}
                  fill={z.accent}
                  fillOpacity={z.done > 0 ? 0.88 : 0.25}
                />
                {/* Right face (slightly darker for 3D shading) */}
                <polygon
                  points={`${x + w},${fillTop} ${x},${fillTop + d} ${x},${baseY + d} ${x + w},${baseY}`}
                  fill={z.accent}
                  fillOpacity={z.done > 0 ? 0.62 : 0.16}
                />
                {/* Top diamond cap (brightest specular face) */}
                <polygon
                  points={`${x - w},${fillTop} ${x},${fillTop - d} ${x + w},${fillTop} ${x},${fillTop + d}`}
                  fill={z.accent}
                  fillOpacity={z.done > 0 ? 1 : 0.35}
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="0.8"
                />

                {/* Value readout floating above pillar */}
                <text
                  x={x}
                  y={fillTop - 16}
                  textAnchor="middle"
                  className="fill-[var(--text-primary)] font-mono text-[10px] font-bold"
                >
                  {z.pct}%
                </text>

                {/* Zone label on floor */}
                <text
                  x={x}
                  y={baseY + 28}
                  textAnchor="middle"
                  className="fill-[var(--text-secondary)] text-[10px] font-semibold"
                >
                  {z.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex min-h-[24px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 px-3.5 py-1.5 text-xs">
        {active ? (
          <span>
            <strong className="text-[var(--text-primary)]">{active.label}:</strong>{" "}
            <span className="text-[var(--text-secondary)]">
              {active.done} of {active.total} algorithms completed ({active.pct}%)
            </span>
          </span>
        ) : (
          <span className="text-[var(--text-muted)]">
            Hover any 3D pillar to inspect zone completion vs. total capacity
          </span>
        )}
      </div>
    </div>
  );
}

export function ConcentricReadinessRings({
  algoPct,
  algoDone,
  algoTotal,
  scenarioPct,
  scenarioDone,
  scenarioTotal,
  overallPct,
}: {
  algoPct: number;
  algoDone: number;
  algoTotal: number;
  scenarioPct: number;
  scenarioDone: number;
  scenarioTotal: number;
  overallPct: number;
}) {
  const outerR = 78;
  const innerR = 56;
  const outerC = 2 * Math.PI * outerR;
  const innerC = 2 * Math.PI * innerR;

  const outerOffset = outerC * (1 - Math.min(100, Math.max(0, scenarioPct)) / 100);
  const innerOffset = innerC * (1 - Math.min(100, Math.max(0, algoPct)) / 100);

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex h-[190px] w-[190px] shrink-0 items-center justify-center">
        <svg viewBox="0 0 190 190" className="h-full w-full -rotate-90">
          <defs>
            <linearGradient id="ring-scenario" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#E07A2F" />
            </linearGradient>
            <linearGradient id="ring-algo" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>

          {/* Outer track (Scenarios) */}
          <circle
            cx="95"
            cy="95"
            r={outerR}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="12"
          />
          <motion.circle
            cx="95"
            cy="95"
            r={outerR}
            fill="none"
            stroke="url(#ring-scenario)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={outerC}
            initial={{ strokeDashoffset: outerC }}
            animate={{ strokeDashoffset: outerOffset }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />

          {/* Inner track (Algorithms) */}
          <circle
            cx="95"
            cy="95"
            r={innerR}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="11"
          />
          <motion.circle
            cx="95"
            cy="95"
            r={innerR}
            fill="none"
            stroke="url(#ring-algo)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={innerC}
            initial={{ strokeDashoffset: innerC }}
            animate={{ strokeDashoffset: innerOffset }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-heading text-3xl font-bold text-[var(--text-primary)]">
            {overallPct}%
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Readiness
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3.5">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
              Algorithms Completed
            </span>
            <span className="font-mono font-bold text-[#38BDF8]">
              {algoDone} / {algoTotal} ({algoPct}%)
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            Inner ring · Core CS &amp; placement algorithms mastered
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E07A2F]" />
              Scenarios Solved
            </span>
            <span className="font-mono font-bold text-[#E07A2F]">
              {scenarioDone} / {scenarioTotal} ({scenarioPct}%)
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            Outer ring · Pattern recognition &amp; twist challenges
          </p>
        </div>
      </div>
    </div>
  );
}

export function ZoneMasteryRadar({ zones }: { zones: ZonePoint[] }) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const cx = 150;
  const cy = 140;
  const maxR = 92;
  const levels = [0.25, 0.5, 0.75, 1];
  const count = zones.length;

  const pointAt = (index: number, radius: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  };

  const dataPolygon = zones
    .map((z, idx) => {
      // Give a tiny visible minimum radius (6px) when 0% so the shape stays legible
      const r = Math.max(6, (z.pct / 100) * maxR);
      const p = pointAt(idx, r);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  const activeZone = hoveredIdx !== null ? zones[hoveredIdx] : null;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[320px]">
        <svg viewBox="0 0 300 280" className="h-auto w-full overflow-visible">
          {/* Concentric octagonal grid rings */}
          {levels.map((lvl) => {
            const pts = zones
              .map((_, i) => {
                const p = pointAt(i, maxR * lvl);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(" ");
            return (
              <polygon
                key={lvl}
                points={pts}
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />
            );
          })}

          {/* Spokes & Labels */}
          {zones.map((z, i) => {
            const outer = pointAt(i, maxR);
            const labelPt = pointAt(i, maxR + 22);
            return (
              <g key={z.id}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="var(--border-subtle)"
                  strokeWidth="1"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-[var(--text-secondary)] text-[10px] font-semibold"
                >
                  {z.label}
                </text>
              </g>
            );
          })}

          {/* Filled User Mastery Polygon */}
          <polygon
            points={dataPolygon}
            fill="rgba(56, 189, 248, 0.22)"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Interactive Vertex Dots */}
          {zones.map((z, i) => {
            const r = Math.max(6, (z.pct / 100) * maxR);
            const pt = pointAt(i, r);
            const isHovered = hoveredIdx === i;
            return (
              <circle
                key={z.id}
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : 4}
                fill={z.done > 0 ? "#FBBF24" : "#38BDF8"}
                stroke="var(--bg-surface)"
                strokeWidth="1.5"
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>
      </div>

      <div className="mt-1 min-h-[20px] text-center text-xs text-[var(--text-muted)]">
        {activeZone ? (
          <span>
            <strong className="text-[var(--text-primary)]">{activeZone.label}:</strong>{" "}
            {activeZone.done} / {activeZone.total} mastered ({activeZone.pct}%)
          </span>
        ) : (
          <span>Hover any vertex to inspect zone mastery</span>
        )}
      </div>
    </div>
  );
}

export function ScenarioMosaicMatrix({
  scenarios,
  solvedSlugs,
  onToggle,
}: {
  scenarios: ScenarioItem[];
  solvedSlugs: string[];
  onToggle: (slug: string, title: string) => void;
}) {
  const [hovered, setHovered] = React.useState<ScenarioItem | null>(null);
  const solvedSet = React.useMemo(() => new Set(solvedSlugs), [solvedSlugs]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[var(--text-secondary)]">
          Click any tile to toggle <strong className="text-[var(--text-primary)]">Mark Done</strong>
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {solvedSlugs.length} / {scenarios.length} lit up
        </span>
      </div>

      <div
        className="grid grid-cols-10 gap-1.5 sm:grid-cols-15 md:grid-cols-20"
        role="grid"
        aria-label="120 Scenarios Completion Matrix"
      >
        {scenarios.map((sc) => {
          const isDone = solvedSet.has(sc.slug);
          const group = SCENARIO_GROUP_MAP[sc.group];
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => onToggle(sc.slug, sc.title)}
              onMouseEnter={() => setHovered(sc)}
              onFocus={() => setHovered(sc)}
              onMouseLeave={() => setHovered(null)}
              aria-label={`Scenario ${sc.id}: ${sc.title} (${isDone ? "Completed" : "Not completed"})`}
              className={cn(
                "flex h-6 w-full items-center justify-center rounded-md border font-mono text-[9px] font-bold transition-all cursor-pointer",
                isDone
                  ? "text-white shadow-xs hover:brightness-110"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 text-[var(--text-muted)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]"
              )}
              style={
                isDone
                  ? {
                      backgroundColor: group.accent,
                      borderColor: group.accent,
                    }
                  : undefined
              }
            >
              {sc.id}
            </button>
          );
        })}
      </div>

      <div className="flex min-h-[28px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 px-3 py-1.5 text-xs">
        {hovered ? (
          <div className="flex w-full items-center justify-between gap-2">
            <span className="truncate text-[var(--text-primary)]">
              <strong>#{hovered.id}</strong> {hovered.title}{" "}
              <span className="text-[var(--text-muted)]">· {hovered.technique}</span>
            </span>
            <Link
              href={`/scenarios/${hovered.slug}`}
              className="shrink-0 font-semibold text-[var(--accent-primary)] hover:underline"
            >
              Open →
            </Link>
          </div>
        ) : (
          <span className="text-[var(--text-muted)]">
            Hover or click any numbered tile (#1–#120) to track or mark done
          </span>
        )}
      </div>
    </div>
  );
}
