<div align="center">

<img src="./public/brand/algoverse-logo.jpg" alt="AlgoVerse Heritage Bookplate Logo — Think · Visualize · Solve" width="320" />

<br />

[![Live Demo](https://img.shields.io/badge/Live%20Demo-algoverse--theta.vercel.app-0EA5E9?style=for-the-badge&logo=vercel&logoColor=white)](https://algoverse-theta.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20Sync-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

**Think · Visualize · Solve.**  
An interactive, mobile-ready platform where students visualize **53 exam & placement algorithms** step by step, master **132 real-world scenarios**, and prepare with company-verified blueprints for **10 top recruiters**.

[Explore Live App](https://algoverse-theta.vercel.app) · [53 Algorithms](https://algoverse-theta.vercel.app/algorithms) · [132 Scenarios](https://algoverse-theta.vercel.app/scenarios) · [Placement Hub](https://algoverse-theta.vercel.app/placement) · [Progress Report](https://algoverse-theta.vercel.app/report)

</div>

---

<div align="center">
  <img src="./docs/preview-home.png" alt="AlgoVerse Live Preview" width="880" />
</div>

---

## Why AlgoVerse?

Most prep platforms force you into rigid courses or dry walls of textbook code. **AlgoVerse** is built like an interactive visual studio:

- **See it in motion** — Every algorithm runs on a deterministic **TypeScript Generator Engine** (`yield { data, highlights, pointers, codeLine, note }`) consumed by a shared `<StepPlayer />` with play/pause, step forward/back, timeline scrubbing, `0.25x–4x` speed control, and synchronized `Python / C++ / Java` line highlighting.
- **Built for first-time learners** — Every one of the **53 algorithms** includes a zero-jargon **First-Timer Guide** (*Plain-English summary, Mental Picture, Step-by-Step on Tiny Numbers, Why Not Brute Force?, #1 Beginner Mistake*) and **verified YouTube lectures** from top educators (Abdul Bari, Striver / take U forward, NeetCode, Michael Sambol, GeeksforGeeks).
- **Learn to choose, not guess** — The **132-Scenario Trainer** teaches clue-spotting (`Read → Decode Clues → Shortlist & Eliminate → Solve & Code → Twist Round`) so you immediately recognize why a single changed constraint flips Dijkstra into Bellman-Ford or Sliding Window into Prefix Sum.
- **Company Placement Intelligence** — Dedicated `/placement` blueprints with verified OA/interview rounds, most asked DSA topics, signature patterns, and live readiness tracking for **Google, Microsoft, Amazon, Atlassian, Adobe, LinkedIn, Goldman Sachs, Oracle, TCS (NQT Ninja/Digital/Prime), and Infosys (HackWithInfy SP/DSE)**.
- **Zero gatekeeping** — Jump straight in as a **Guest** (saved locally in `localStorage`) or sign in with **Google / Email** via Supabase to sync your XP, streaks, mastered algorithms, solved scenarios, and quiz history across devices.

---

## Key Features

| Module | What's Inside |
|---|---|
| **53 Algorithm Visualizers** (`/algorithms`) | Sorting, Searching, Graphs, Trees, Dynamic Programming, Greedy, Backtracking, Hashing/Strings, and Placement Patterns — each with **7 tabs**: *Theory & Intuition (First-Timer Guide + Video Lecture), Code, Complexity, When to Use, Exam Corner, Placement Corner, Play Quiz*. |
| **132 Placement Scenarios** (`/scenarios`) | Filterable by 11 topic groups and difficulty (`Easy / Medium / Hard`), featuring an **Interactive Clue Decoder**, **8-part Teach Mode**, and **Twist Rounds**. |
| **Company Placement Hub** (`/placement`) | Researched interview round timelines, high-frequency DSA topics, signature patterns, and direct algorithm & scenario roadmaps for **10 top recruiters**. |
| **Progress Report** (`/report`) | Per-user analytics featuring a **3D Isometric Zone Skyline**, **Zone Mastery Radar**, **132-Scenario Completion Mosaic**, and one-click **Mark Done** tracking. |
| **Practice & Arcade** (`/practice`, `/arcade`) | **Exam Mode** (dry-run & theory), **Placement Mode** (timed MCQs), **Scenario & Twist Quizzes**, **Match-the-Complexity**, and **Spot-the-Bug**. |
| **Revision Hub** (`/revise`) | Searchable **Pattern Cheat Sheet**, **Complexity by Input Size** guide, *How to Solve Any Problem* handbook, and an interactive **"Which Algorithm?" Decision Flowchart**. |
| **Mobile-Ready & Adaptive Theme** | Responsive 5-tab mobile bottom navigation, zero horizontal overflow at `390px`, and **Twilight Alpenglow** (Dark) / **Sunlit Alpine** (Light) themes. |

---

## Architecture Highlights

```text
src/
├── app/                   # Next.js App Router pages (/, /login, /algorithms, /scenarios, /placement, /practice, /arcade, /revise, /report, /profile, /settings)
├── components/
│   ├── auth/              # LoginView (Google OAuth, Email, Guest) & CloudAutoSync
│   ├── home/              # HeroBackdrop, HeroSortPreview, HomeContent
│   ├── layout/            # Nav (desktop pill dock + 5-tab mobile bar), Footer, AppShell, CommandPalette
│   ├── placement/         # PlacementHubView (10-company blueprints & readiness tracking)
│   ├── report/            # ProgressReportView & ReportCharts (3D skyline, radar, 132-mosaic)
│   ├── scenarios/         # ScenariosDirectory & 5-step ScenarioPlayer
│   └── visualizer/        # Shared StepPlayer + Array / Graph / DP visualizers
├── data/                  # Content registries (53 algorithms, first-timer guides + verified lectures, 132 scenarios, 10 company placements)
├── engine/                # Deterministic TypeScript generator runners for every algorithm family
├── lib/supabase/          # Safe Supabase browser client & per-user sync helpers
└── store/                 # Zustand persisted store with cloud hydration & account-switch isolation
supabase/
└── schema.sql             # PostgreSQL schema + Row-Level Security policies
```

---

## Getting Started Locally

### 1. Clone & Install

```bash
git clone https://github.com/adityaswaroop1100-jpg/AlgoVerse.git
cd AlgoVerse
npm install
```

### 2. Optional: Connect Supabase (for Google/Email Auth & Cloud Sync)

AlgoVerse works immediately in **Guest Mode** without environment variables. To enable cloud sync:

1. Create a project in [Supabase](https://supabase.com/) and run [`supabase/schema.sql`](./supabase/schema.sql) in the **SQL Editor**.
2. Copy `.env.example` to `.env.local` and fill in your project keys:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-publishable-or-anon-key
```

### 3. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

<div align="center">
  Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, Zustand &amp; Supabase.
  <br />
  <sub>© 2026 <strong>AlgoVerse</strong> · Created by Aditya Swaroop. All rights reserved. See <a href="./LICENSE">LICENSE</a>.</sub>
</div>
