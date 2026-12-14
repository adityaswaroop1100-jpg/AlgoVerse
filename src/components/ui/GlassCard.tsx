"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: "none" | "primary" | "cyan" | "lime" | "pink";
  elevated?: boolean;
}

export function GlassCard({
  className,
  glow = "none",
  elevated = false,
  style,
  children,
  ...props
}: GlassCardProps) {
  const glowShadow =
    glow === "primary"
      ? "var(--glow-primary)"
      : glow === "cyan"
        ? "var(--glow-cyan)"
        : glow === "lime"
          ? "var(--glow-lime)"
          : glow === "pink"
            ? "var(--glow-pink)"
            : undefined;

  return (
    <div
      className={cn(
        elevated ? "glass-panel-strong" : "glass-panel",
        "rounded-2xl transition-colors duration-200",
        className
      )}
      style={{
        ...(glowShadow ? { boxShadow: glowShadow } : {}),
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
