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
  md: { icon: "h-9 w-9", text: "text-base sm:text-lg" },
  lg: { icon: "h-12 w-12", text: "text-xl" },
};

/**
 * Heritage Botanical Bookplate Emblem:
 * Uses the exact AlgoVerse Bookplate Oak Tree & Hardcover Book emblem.
 */
export function AlgoVerseMark({ className }: { className?: string }) {
  return (
    <img
      src="/brand/algoverse-logo.jpg"
      alt="AlgoVerse Emblem"
      className={cn(
        "shrink-0 rounded-xl object-cover ring-1 ring-[var(--border-subtle)]",
        className
      )}
    />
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
          "shadow-sm transition-transform duration-200 group-hover:scale-105"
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
