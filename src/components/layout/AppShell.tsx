"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { CloudAutoSync } from "@/components/auth/CloudAutoSync";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={isLast ? "font-medium text-[var(--text-primary)]" : ""}
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
}: {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="glass-panel-strong relative mb-8 overflow-hidden rounded-3xl px-5 py-6 sm:px-7 sm:py-7">
      {/* Luminous top hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-80"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--accent-primary) 35%, var(--accent-cyan) 65%, transparent 100%)",
        }}
      />
      {/* Subtle right-side algorithmic graph constellation watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 120"
        className="pointer-events-none absolute right-2 top-1/2 hidden h-32 w-64 -translate-y-1/2 text-[var(--accent-cyan)] opacity-[0.09] sm:block [html[data-theme='light']_&]:opacity-[0.11]"
        fill="none"
      >
        <path
          d="M28 84 L82 38 L142 66 L196 24 L236 56 M82 38 L112 96 L196 78 L236 56"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
        <circle cx="28" cy="84" r="3.5" fill="currentColor" />
        <circle cx="82" cy="38" r="4" fill="var(--accent-primary)" />
        <circle cx="142" cy="66" r="3.5" fill="currentColor" />
        <circle cx="196" cy="24" r="4.5" fill="var(--accent-amber)" />
        <circle cx="236" cy="56" r="3.5" fill="currentColor" />
        <circle cx="112" cy="96" r="3" fill="currentColor" />
        <circle cx="196" cy="78" r="3.5" fill="var(--accent-primary)" />
      </svg>

      <div className="relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2.5">{actions}</div>}
        </div>
      </div>
    </div>
  );
}

function InnerHorizonBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-16 z-0 h-[270px] overflow-hidden select-none"
    >
      <img
        src="/images/hero-horizon.jpg"
        alt=""
        className="h-full w-full object-cover object-[center_64%] opacity-24 [html[data-theme='light']_&]:hidden"
      />
      <img
        src="/images/hero-horizon-light.jpg"
        alt=""
        className="hidden h-full w-full object-cover object-[center_64%] opacity-52 [html[data-theme='light']_&]:block"
      />
      <div
        className="absolute inset-0 [html[data-theme='light']_&]:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(9, 13, 22, 0.52) 0%, rgba(9, 13, 22, 0.78) 55%, var(--bg-canvas) 100%)",
        }}
      />
      <div
        className="absolute inset-0 hidden [html[data-theme='light']_&]:block"
        style={{
          background:
            "linear-gradient(180deg, rgba(243, 246, 251, 0.38) 0%, rgba(243, 246, 251, 0.58) 55%, var(--bg-canvas) 100%)",
        }}
      />
    </div>
  );
}

function AmbientAestheticLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Architectural dot-matrix surface */}
      <div
        className="bg-dot-grid absolute inset-0 opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)",
        }}
      />
      {/* Breathing aurora orb — top right */}
      <div
        className="animate-aurora absolute -right-24 top-24 h-[420px] w-[420px] rounded-full blur-[110px] [html[data-theme='light']_&]:opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 70%)",
        }}
      />
      {/* Breathing aurora orb — bottom left */}
      <div
        className="animate-aurora absolute -left-24 bottom-12 h-[400px] w-[400px] rounded-full blur-[110px] [html[data-theme='light']_&]:opacity-60"
        style={{
          animationDelay: "-9s",
          background:
            "radial-gradient(circle, rgba(224, 122, 47, 0.13) 0%, rgba(224, 122, 47, 0) 70%)",
        }}
      />
      {/* Breathing aurora orb — center indigo depth */}
      <div
        className="animate-aurora absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] [html[data-theme='light']_&]:opacity-45"
        style={{
          animationDelay: "-4s",
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(99, 102, 241, 0) 70%)",
        }}
      />
    </div>
  );
}

function AppShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthRoute = pathname === "/login";
  const isHomeRoute = pathname === "/";

  return (
    <div className="relative flex min-h-screen flex-col">
      {!isAuthRoute && <AmbientAestheticLayer />}
      {!isAuthRoute && <Nav />}
      {!isAuthRoute && !isHomeRoute && <InnerHorizonBackdrop />}
      <CloudAutoSync />
      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className="relative z-10 flex-1"
      >
        {children}
      </motion.main>
      {!isAuthRoute && <Footer />}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-screen flex-col">
          <div className="h-16 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-glass-strong)]" />
          <main className="flex-1">{children}</main>
        </div>
      }
    >
      <AppShellInner>{children}</AppShellInner>
    </React.Suspense>
  );
}
