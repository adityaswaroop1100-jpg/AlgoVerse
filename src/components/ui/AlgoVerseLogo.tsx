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
 * Heritage Botanical Tree-of-Knowledge & Book Mark:
 * A stylized oak tree with warm copper-amber & sky-slate foliage growing
 * directly out of an open/hardcover book spine.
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
          id={`av-copper-${uid}`}
          x1="14"
          y1="6"
          x2="36"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D96B27" />
        </linearGradient>
        <linearGradient
          id={`av-slate-${uid}`}
          x1="10"
          y1="10"
          x2="38"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* Subtle Bookplate Frame Badge */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        className="fill-[#0F172A] stroke-[#38BDF8]/25 [html[data-theme='light']_&]:fill-[#FAF6EC] [html[data-theme='light']_&]:stroke-[#133C42]/20"
        strokeWidth="1.4"
      />

      {/* Open Hardcover Book Base */}
      <path
        d="M10 34 C15 31 20 31.5 24 35 C28 31.5 33 31 38 34 L39.5 38.5 C34 36 28.5 36.5 24 40 C19.5 36.5 14 36 8.5 38.5 Z"
        className="fill-[#38BDF8] [html[data-theme='light']_&]:fill-[#133C42]"
      />
      <path
        d="M11 33 C15.5 30.5 20 31 23.6 34.2 L23.6 37.2 C19.8 34.4 15.2 34 10.2 36.2 Z"
        className="fill-[#F8FAFC] [html[data-theme='light']_&]:fill-[#FFFDF7]"
      />
      <path
        d="M37 33 C32.5 30.5 28 31 24.4 34.2 L24.4 37.2 C28.2 34.4 32.8 34 37.8 36.2 Z"
        className="fill-[#F8FAFC] [html[data-theme='light']_&]:fill-[#FFFDF7]"
      />
      <circle cx="24" cy="39.5" r="1.4" fill="#E07A2F" />

      {/* Tree Trunk & Rooted Branches */}
      <path
        d="M22.4 34.2 C22.6 29.5 22.6 26 20 22.8 C17.8 20.5 15.2 19.2 13 18.8 C16.2 18 19.2 19.2 21.8 22.2 C22.2 18.6 21 15.4 19 13 C21.6 14.8 23.1 17.6 24 20.8 C24.9 17.6 26.4 14.8 29 13 C27 15.4 25.8 18.6 26.2 22.2 C28.8 19.2 31.8 18 35 18.8 C32.8 19.2 30.2 20.5 28 22.8 C25.4 26 25.4 29.5 25.6 34.2 Z"
        className="fill-[#E2E8F0] [html[data-theme='light']_&]:fill-[#133C42]"
      />

      {/* Symmetrical Oak / Knowledge Canopy */}
      <path
        d="M24 6.5 C25.6 8.8 25.6 11.4 24 13.6 C22.4 11.4 22.4 8.8 24 6.5 Z"
        fill={`url(#av-copper-${uid})`}
      />
      <path
        d="M18 8.2 C20.4 10 21 12.6 19.8 14.8 C17.4 13.2 17 10.6 18 8.2 Z"
        fill={`url(#av-slate-${uid})`}
      />
      <path
        d="M30 8.2 C31 10.6 30.6 13.2 28.2 14.8 C27 12.6 27.6 10 30 8.2 Z"
        fill={`url(#av-copper-${uid})`}
      />
      <path
        d="M12.6 12.2 C15.4 13.2 16.8 15.6 16 18 C13.2 17.2 11.8 14.8 12.6 12.2 Z"
        fill={`url(#av-copper-${uid})`}
      />
      <path
        d="M35.4 12.2 C36.2 14.8 34.8 17.2 32 18 C31.2 15.6 32.6 13.2 35.4 12.2 Z"
        fill={`url(#av-slate-${uid})`}
      />
      <path
        d="M10.5 18.2 C13.2 17.8 15.4 19.2 15.8 21.8 C13 22.2 10.8 20.8 10.5 18.2 Z"
        fill={`url(#av-slate-${uid})`}
      />
      <path
        d="M37.5 18.2 C37.2 20.8 35 22.2 32.2 21.8 C32.6 19.2 34.8 17.8 37.5 18.2 Z"
        fill={`url(#av-copper-${uid})`}
      />
      <path
        d="M14.2 23.6 C16.6 22.6 19 23.2 20 25.4 C17.6 26.4 15.2 25.6 14.2 23.6 Z"
        fill={`url(#av-copper-${uid})`}
      />
      <path
        d="M33.8 23.6 C32.8 25.6 30.4 26.4 28 25.4 C29 23.2 31.4 22.6 33.8 23.6 Z"
        fill={`url(#av-slate-${uid})`}
      />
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
          "drop-shadow-[0_2px_8px_rgba(224,122,47,0.18)] transition-transform duration-200 group-hover:scale-105"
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
          <span className="bg-gradient-to-r from-[#38BDF8] via-[#E07A2F] to-[#FBBF24] bg-clip-text text-transparent [html[data-theme='light']_&]:from-[#133C42] [html[data-theme='light']_&]:via-[#C25E28] [html[data-theme='light']_&]:to-[#D97706]">
            Verse
          </span>
        </span>
      )}
    </span>
  );
}
