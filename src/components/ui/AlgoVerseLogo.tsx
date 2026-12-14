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

/**
 * 02E — Sapphire Astro:
 * Aerodynamic swept-wing 4-point star (cobalt-to-glacier left wing, platinum-to-snow right wing,
 * central negative-space diamond) encircled by a dual gold & glacier-ice orbital halo.
 */
export function AlgoVerseMark({ className }: { className?: string }) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient
          id={`av-left-${uid}`}
          x1="8"
          y1="24"
          x2="24"
          y2="6"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient
          id={`av-left-shade-${uid}`}
          x1="8"
          y1="24"
          x2="24"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient
          id={`av-right-${uid}`}
          x1="24"
          y1="6"
          x2="40"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient
          id={`av-right-shade-${uid}`}
          x1="24"
          y1="42"
          x2="40"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient
          id={`av-gold-${uid}`}
          x1="8"
          y1="38"
          x2="40"
          y2="12"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient
          id={`av-ice-${uid}`}
          x1="14"
          y1="38"
          x2="40"
          y2="16"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>

      {/* Back orbital arcs (behind the star) */}
      <g transform="rotate(-26 24 24)">
        <path
          d="M 8 18.5 A 19 8.5 0 0 1 38.5 17.5"
          stroke={`url(#av-gold-${uid})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M 10.5 29.5 A 19 8.5 0 0 0 39 27.5"
          stroke={`url(#av-ice-${uid})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
      </g>

      {/* Left Wing — Top & Bottom Facets (Cobalt -> Glacier Cyan) */}
      <path
        d="M 24 5.5 L 18.6 18.6 L 5.5 24 L 20.5 24 L 24 20.5 Z"
        fill={`url(#av-left-${uid})`}
      />
      <path
        d="M 5.5 24 L 18.6 29.4 L 24 42.5 L 24 27.5 L 20.5 24 Z"
        fill={`url(#av-left-shade-${uid})`}
      />

      {/* Right Wing — Top & Bottom Facets (Snow White -> Platinum) */}
      <path
        d="M 24 5.5 L 24 20.5 L 27.5 24 L 42.5 24 L 29.4 18.6 Z"
        fill={`url(#av-right-${uid})`}
      />
      <path
        d="M 42.5 24 L 27.5 24 L 24 27.5 L 24 42.5 L 29.4 29.4 Z"
        fill={`url(#av-right-shade-${uid})`}
      />

      {/* Crisp center negative-space diamond outline accent */}
      <path
        d="M 24 20.4 L 27.6 24 L 24 27.6 L 20.4 24 Z"
        fill="none"
        stroke="rgba(56, 189, 248, 0.35)"
        strokeWidth="0.7"
      />

      {/* Front orbital sweep & luminous satellite node */}
      <g transform="rotate(-26 24 24)">
        <path
          d="M 5.5 24.5 A 19 8.5 0 0 0 18.5 31.8"
          stroke={`url(#av-gold-${uid})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="35.5" cy="17.8" r="2.7" fill="#FBBF24" />
        <circle cx="35.5" cy="17.8" r="1.2" fill="#FEF3C7" />
      </g>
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
      <AlgoVerseMark
        className={cn(
          s.icon,
          "drop-shadow-[0_2px_8px_rgba(56,189,248,0.22)] transition-transform duration-200 group-hover:scale-105"
        )}
      />
      {showWordmark && (
        <span
          className={cn(
            "font-heading font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap",
            s.text
          )}
        >
          Algo
          <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#FBBF24] bg-clip-text text-transparent [html[data-theme='light']_&]:from-[#0284C7] [html[data-theme='light']_&]:via-[#2563EB] [html[data-theme='light']_&]:to-[#D97706]">
            Verse
          </span>
        </span>
      )}
    </span>
  );
}
