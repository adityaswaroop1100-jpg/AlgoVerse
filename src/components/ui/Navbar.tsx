"use client";

import * as React from "react";
import { Flame, Moon, Sparkles, Sun, Volume2, VolumeX, Zap } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Button } from "./Button";

export function Navbar() {
  const { theme, toggleTheme, soundEnabled, toggleSound, xp, streak, level } =
    useAppStore();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C5CFF] to-[#22D3EE] text-white shadow-[var(--glow-primary)]"
            aria-hidden="true"
          >
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold leading-none tracking-tight text-[var(--text-primary)]">
              AlgoVerse
            </span>
            <span className="text-[11px] font-medium text-[var(--text-secondary)]">
              Play · Recognize · Master
            </span>
          </div>
        </div>

        {/* Right HUD */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Streak Pill */}
          <div
            className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3 py-1 text-xs font-semibold text-[#FBBF24]"
            title="Daily learning streak"
          >
            <Flame className="h-3.5 w-3.5 fill-current" />
            <span>{streak}d</span>
          </div>

          {/* XP & Level Pill */}
          <div
            className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#7C5CFF]/35 bg-[#7C5CFF]/15 px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
            title="Experience points and current level"
          >
            <Zap className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span>{xp} XP</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[#A78BFA]">Lv.{level}</span>
          </div>

          {/* Sound Toggle (off by default) */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSound}
            aria-label={
              soundEnabled ? "Mute sound effects" : "Enable sound effects"
            }
            title={soundEnabled ? "Sound: ON" : "Sound: OFF"}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[var(--accent-cyan)]" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </Button>

          {/* Theme Toggle */}
          <Button
            variant="secondary"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#FBBF24]" />
            ) : (
              <Moon className="h-4 w-4 text-[#7C5CFF]" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
