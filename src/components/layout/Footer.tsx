import Link from "next/link";
import { AlgoVerseLogo } from "@/components/ui/AlgoVerseLogo";

const EXPLORE_LINKS = [
  { href: "/algorithms", label: "All Algorithms" },
  { href: "/scenarios", label: "Scenario Trainer" },
  { href: "/placement", label: "Company Placement Hub" },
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
  { href: "/report", label: "Progress Report" },
  { href: "/revise", label: "Decision Flowchart" },
  { href: "/profile", label: "Profile & Cloud Sync" },
  { href: "/settings", label: "Settings & Preferences" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pb-24 md:pb-12">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Link href="/" className="group inline-flex items-center">
            <AlgoVerseLogo size="sm" />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
            Learn it. See it. Play it. An interactive visual platform for
            university exams and technical placements.
          </p>
        </div>

        <FooterColumn title="Explore" links={EXPLORE_LINKS} />
        <FooterColumn title="Popular" links={POPULAR_LINKS} />
        <FooterColumn title="Tools" links={TOOL_LINKS} />
      </div>

      <div className="border-t border-[var(--border-subtle)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[var(--text-muted)] sm:px-6">
          <span>
            © {new Date().getFullYear()} AlgoVerse by{" "}
            <strong className="font-semibold text-[var(--text-secondary)]">
              Aditya Swaroop
            </strong>
            . All rights reserved.
          </span>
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
