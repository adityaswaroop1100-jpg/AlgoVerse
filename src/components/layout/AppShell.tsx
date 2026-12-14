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
    <div className="mb-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-5 py-6 shadow-sm backdrop-blur-xl sm:px-7 sm:py-7">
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

function AppShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthRoute = pathname === "/login";
  const isHomeRoute = pathname === "/";

  return (
    <div className="relative flex min-h-screen flex-col">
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
