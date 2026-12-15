"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Code2,
  Compass,
  Flame,
  Gamepad2,
  Home,
  Layers,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { AlgoVerseLogo } from "@/components/ui/AlgoVerseLogo";
import { CommandPalette } from "./CommandPalette";

export const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/algorithms", label: "Algorithms", icon: Layers },
  { href: "/scenarios", label: "Scenarios", icon: Compass },
  { href: "/placement", label: "Placement", icon: Briefcase },
  { href: "/arcade", label: "Arcade", icon: Gamepad2 },
  { href: "/revise", label: "Revise", icon: BookOpen },
  { href: "/report", label: "Report", icon: BarChart3 },
] as const;

const MOBILE_NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/algorithms", label: "Algos", icon: Layers },
  { href: "/scenarios", label: "Scenarios", icon: Compass },
  { href: "/placement", label: "Placement", icon: Briefcase },
  { href: "/report", label: "Report", icon: BarChart3 },
] as const;

export function Nav() {
  const pathname = usePathname();
  const { theme, toggleTheme, xp, streak, showGamification, authMode } = useAppStore();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Global keyboard shortcut: / or Cmd/Ctrl + K opens search
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "/" && !inInput && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Sticky Top Navigation — guaranteed zero overflow from 360px up */}
      <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-4 px-3 sm:px-5 lg:px-6">
          {/* Left: Brand */}
          <div className="flex shrink-0 items-center">
            <Link
              href="/"
              className="group flex shrink-0 items-center rounded-xl focus-visible:outline-2"
            >
              <AlgoVerseLogo size="md" />
            </Link>
          </div>

          {/* Center: Frosted Segmented Pill Dock (>= 1024px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-1 shadow-xs backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-150",
                    active
                      ? "bg-[var(--accent-primary)] text-white font-semibold shadow-sm"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/70 hover:text-[var(--text-primary)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Global Search, unified Streak & XP, Theme, Profile, Hamburger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Search button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search AlgoVerse (Press /)"
              title="Search (/ or Ctrl+K)"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-2.5 xl:px-3 text-xs font-medium text-[var(--text-secondary)] shadow-xs transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden xl:inline rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.2 font-mono text-[10px]">
                /
              </kbd>
            </button>

            {showGamification && (
              <Link
                href="/profile"
                className="hidden sm:flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-xs font-semibold shadow-xs transition-colors hover:border-[var(--border-strong)] whitespace-nowrap"
                title={`${streak}-day streak · ${xp} XP`}
              >
                <span className="inline-flex items-center gap-1 text-[var(--accent-amber)]">
                  <Flame className="h-3.5 w-3.5 shrink-0 fill-current" />
                  <span>{streak}</span>
                </span>
                <span className="hidden md:inline-block h-3.5 w-px bg-[var(--border-subtle)]" />
                <span className="hidden md:inline-flex items-center gap-1 text-[var(--text-primary)]">
                  <Zap className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>{xp} XP</span>
                </span>
              </Link>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={theme === "dark" ? "Light theme" : "Dark theme"}
              className="h-9 w-9 shrink-0 rounded-full"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#FBBF24]" />
              ) : (
                <Moon className="h-4 w-4 text-[#0284C7]" />
              )}
            </Button>

            <Link
              href="/profile"
              aria-label="Profile"
              title="Profile & Bookmarks"
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0284C7] to-[#1D4ED8] font-heading text-xs font-bold text-white shadow-sm transition-transform hover:scale-105",
                pathname === "/profile" && "ring-2 ring-white/70"
              )}
            >
              {authMode === "guest" ? "G" : "A"}
            </Link>

            {/* Hamburger menu under 1024px */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="h-9 w-9 shrink-0 rounded-full lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Sleek top-bar scroll progress indicator */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left opacity-85"
          style={{
            scaleX,
            background:
              "linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-amber) 50%, var(--accent-cyan) 100%)",
          }}
        />

        {/* Collapsible Drawer under 1024px */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden"
            >
              <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-2 px-4 py-3 sm:grid-cols-3">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-[var(--accent-primary)]/15 text-[var(--text-primary)] font-semibold"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      <Icon className="h-4 w-4 text-[var(--accent-cyan)]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                <Link
                  href="/settings"
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    pathname === "/settings"
                      ? "bg-[var(--accent-primary)]/15 text-[var(--text-primary)] font-semibold"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <Settings className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <span>Settings</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Bottom Tab Bar (< 768px) — single crisp 5-tab row */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      >
        <div className="grid grid-cols-5 px-1 py-1">
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition-colors",
                  active
                    ? "text-[var(--accent-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active && "drop-shadow-[0_0_8px_rgba(224,122,47,0.55)]"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
