import Link from "next/link";
import { Code2 } from "lucide-react";

const EXPLORE_LINKS = [
  { href: "/algorithms", label: "All Algorithms" },
  { href: "/scenarios", label: "Scenario Trainer" },
  { href: "/practice", label: "Exam & Placement Practice" },
  { href: "/arcade", label: "Arcade Games" },
];

const POPULAR_LINKS = [
  { href: "/algorithms/dijkstra", label: "Dijkstra's Algorithm" },
  { href: "/algorithms/merge-sort", label: "Merge Sort" },
  { href: "/algorithms/knapsack-01", label: "0/1 Knapsack" },
  { href: "/algorithms/binary-search", label: "Binary Search" },
];

const TOOL_LINKS = [
  { href: "/revise", label: "Decision Flowchart" },
  { href: "/revise", label: "Big-O Complexity Table" },
  { href: "/profile", label: "Saved Bookmarks" },
  { href: "/settings", label: "Settings & Preferences" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pb-24 md:pb-12">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white">
              <Code2 className="h-4 w-4" />
            </div>
            <span className="font-heading text-base font-bold text-[var(--text-primary)]">
              AlgoVerse
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
            Learn it. See it. Play it. An open visual toolkit for university
            exams and technical placements — no login, no gates.
          </p>
        </div>

        <FooterColumn title="Explore" links={EXPLORE_LINKS} />
        <FooterColumn title="Popular" links={POPULAR_LINKS} />
        <FooterColumn title="Tools" links={TOOL_LINKS} />
      </div>

      <div className="border-t border-[var(--border-subtle)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[var(--text-muted)] sm:px-6">
          <span>AlgoVerse · Built for clarity &amp; recognition</span>
          <span className="font-mono">Press / anywhere to search</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
