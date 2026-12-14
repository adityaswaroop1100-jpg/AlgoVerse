import { ALGORITHMS } from "@/data/algorithms";
import { ARCADE_GAMES } from "@/data/arcade";
import { PRACTICE_SUITES } from "@/data/questions";
import { SCENARIO_GROUP_MAP } from "@/data/scenarioGroups";
import { SCENARIOS } from "@/data/scenarios";
import { ZONE_MAP } from "@/lib/zones";

export type SearchItemCategory =
  | "Algorithm"
  | "Scenario"
  | "Practice"
  | "Arcade"
  | "Tool";

export interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  category: SearchItemCategory;
  keywords: string;
}

const ALIAS_HINTS: Record<string, string> = {
  "dijkstra": "shortest path weighted positive route",
  "bellman-ford": "negative edges shortest path cycle",
  "knapsack-01": "dp knapsack budget capacity",
  "hash-tables": "two sum lookup frequency dictionary",
  "bfs": "shortest path unweighted hops level order",
  "kruskal": "mst minimum spanning tree connect all",
  "prim": "mst minimum spanning tree",
  "topological-sort": "prerequisites dag course schedule",
  "binary-search": "sorted log n lower bound upper bound",
};

const ALL_SEARCH_ITEMS: SearchItem[] = [
  ...ALGORITHMS.map((a) => ({
    id: `algo-${a.slug}`,
    title: a.name,
    subtitle: `${ZONE_MAP[a.family].name} · ${a.timeAvg}`,
    href: `/algorithms/${a.slug}`,
    category: "Algorithm" as const,
    keywords: `${a.name} ${a.slug} ${a.family} ${ZONE_MAP[a.family].name} ${a.tagline} ${a.timeAvg} ${ALIAS_HINTS[a.slug] ?? ""}`.toLowerCase(),
  })),
  ...SCENARIOS.map((s) => ({
    id: `sc-${s.id}`,
    title: `#${s.id} ${s.title}`,
    subtitle: `Scenario · ${s.technique} · ${s.level}`,
    href: `/scenarios/${s.slug}`,
    category: "Scenario" as const,
    keywords: `${s.id} ${s.title} ${s.story} ${s.technique} ${SCENARIO_GROUP_MAP[s.group].name} ${s.clues.join(" ")} ${s.level}`.toLowerCase(),
  })),
  ...PRACTICE_SUITES.map((p) => ({
    id: `pr-${p.id}`,
    title: p.title,
    subtitle: `Practice · ${p.mode.toUpperCase()} · ${p.questions.length} questions`,
    href: "/practice",
    category: "Practice" as const,
    keywords: `${p.title} ${p.subtitle} ${p.mode} ${p.topics.join(" ")}`.toLowerCase(),
  })),
  ...ARCADE_GAMES.map((g) => ({
    id: `arc-${g.id}`,
    title: g.title,
    subtitle: `Arcade · ${g.playable ? "Playable now" : "Rules preview"}`,
    href: "/arcade",
    category: "Arcade" as const,
    keywords: `${g.title} ${g.tagline} arcade game`.toLowerCase(),
  })),
  {
    id: "tool-flowchart",
    title: "Which Algorithm? Decision Flowchart",
    subtitle: "Revise · Interactive decision tree",
    href: "/revise",
    category: "Tool",
    keywords: "which algorithm flowchart decision tree revise cheat sheet complexity table",
  },
  {
    id: "tool-settings",
    title: "Settings & Preferences",
    subtitle: "Theme, motion, sound, code language, hide XP",
    href: "/settings",
    category: "Tool",
    keywords: "settings theme dark light motion sound hide xp streak reset",
  },
  {
    id: "tool-profile",
    title: "Profile & Progress",
    subtitle: "Bookmarks, quiz history, weak topics, badges",
    href: "/profile",
    category: "Tool",
    keywords: "profile progress bookmarks history weak topics badges streak",
  },
];

export function searchAlgoVerse(rawQuery: string, limit = 10): SearchItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    // Popular quick-jump picks when opened empty
    return ALL_SEARCH_ITEMS.filter((item) =>
      [
        "algo-bubble-sort",
        "algo-insertion-sort",
        "algo-dijkstra",
        "algo-binary-search",
        "algo-knapsack-01",
        "sc-75",
        "tool-flowchart",
      ].includes(item.id)
    ).slice(0, limit);
  }

  const terms = q.split(/\s+/).filter(Boolean);

  return ALL_SEARCH_ITEMS.map((item) => {
    let score = 0;
    const titleLower = item.title.toLowerCase();
    if (titleLower === q) score += 100;
    else if (titleLower.startsWith(q)) score += 60;
    else if (titleLower.includes(q)) score += 40;

    let matchedAll = true;
    for (const t of terms) {
      if (item.keywords.includes(t)) {
        score += 15;
      } else {
        matchedAll = false;
      }
    }

    if (!matchedAll && score < 40) return null;
    return { item, score };
  })
    .filter((x): x is { item: SearchItem; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.item);
}
