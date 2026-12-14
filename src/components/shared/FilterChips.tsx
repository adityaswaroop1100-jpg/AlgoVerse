"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ChipOption<T extends string = string> {
  value: T;
  label: string;
  count?: number;
  accent?: string;
}

export function FilterChips<T extends string = string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: ChipOption<T>[];
  value: T;
  onChange: (val: T) => void;
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label ?? "Filter options"}
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              active
                ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            )}
          >
            {opt.accent && !active && (
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: opt.accent }}
                aria-hidden="true"
              />
            )}
            <span>{opt.label}</span>
            {typeof opt.count === "number" && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.2 font-mono text-[10px]",
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
