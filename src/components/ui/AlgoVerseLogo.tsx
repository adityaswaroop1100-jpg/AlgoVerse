"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AlgoVerseLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: "h-7 w-7", text: "text-base" },
  md: { icon: "h-8 w-8", text: "text-base sm:text-lg" },
  lg: { icon: "h-10 w-10", text: "text-xl" },
};

export function AlgoVerseMark({ className }: { className?: string }) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient
          id={`av-bg-${uid}`}
          x1="4"
          y1="2"
          x2="36"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#172033" />
          <stop offset="100%" stopColor="#090D16" />
        </linearGradient>
        <linearGradient
          id={`av-peak-${uid}`}
          x1="9"
          y1="31"
          x2="29"
          y2="9"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="55%" stopColor="#E07A2F" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
        <linearGradient
          id={`av-branch-${uid}`}
          x1="14"
          y1="24"
          x2="26"
          y2="19"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#93C5FD" />
        </linearGradient>
      </defs>

      {/* Precision obsidian squircle badge */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10.5"
        fill={`url(#av-bg-${uid})`}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
      />

      {/* Subtle inner horizon arc */}
      <path
        d="M 7 29.5 Q 20 25 33 29.5"
        stroke="rgba(148, 163, 184, 0.16)"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Geometric A-Summit / Tree-Root edges */}
      <path
        d="M 10 29.5 L 20 10 L 30 29.5"
        stroke={`url(#av-peak-${uid})`}
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner inverted-V / shortest-path crossbar */}
      <path
        d="M 14.2 22.8 L 20 26.8 L 25.8 22.8"
        stroke={`url(#av-branch-${uid})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Apex Summit Node */}
      <circle cx="20" cy="10" r="3" fill="#FBBF24" />
      <circle cx="20" cy="10" r="1.2" fill="#090D16" />

      {/* Convergence Node */}
      <circle cx="20" cy="26.8" r="2.2" fill="#38BDF8" />

      {/* Base Terminal Nodes */}
      <circle cx="10" cy="29.5" r="2.1" fill="#E07A2F" />
      <circle cx="30" cy="29.5" r="2.1" fill="#E07A2F" />
    </svg>
  );
}

export function AlgoVerseLogo({
  size = "md",
  showWordmark = true,
  className,
}: AlgoVerseLogoProps) {
  const s = SIZE_MAP[size];
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <AlgoVerseMark className={cn(s.icon, "shadow-sm transition-transform group-hover:scale-105")} />
      {showWordmark && (
        <span
          className={cn(
            "font-heading font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap",
            s.text
          )}
        >
          Algo
          <span className="bg-gradient-to-r from-[#EA8C44] to-[#FBBF24] bg-clip-text text-transparent [html[data-theme='light']_&]:from-[#C2410C] [html[data-theme='light']_&]:to-[#EA580C]">
            Verse
          </span>
        </span>
      )}
    </span>
  );
}
