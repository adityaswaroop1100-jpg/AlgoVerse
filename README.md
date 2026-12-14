<div align="center">

<img src="./public/brand/algoverse-banner.svg" alt="AlgoVerse Banner" width="840" />

<br />

[![Live Demo](https://img.shields.io/badge/Live%20Demo-algoverse--theta.vercel.app-0EA5E9?style=for-the-badge&logo=vercel&logoColor=white)](https://algoverse-theta.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20Sync-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

**An interactive, open-access platform where students visualize 45+ exam & placement algorithms step by step and master *which* algorithm fits *which* scenario across 120 real-world problems.**

[Explore Live App](https://algoverse-theta.vercel.app) · [Algorithm Library](https://algoverse-theta.vercel.app/algorithms) · [120 Scenario Trainer](https://algoverse-theta.vercel.app/scenarios) · [Practice & Mock Tests](https://algoverse-theta.vercel.app/practice)

</div>

---

<div align="center">
  <img src="./docs/preview-home.png" alt="AlgoVerse Live Preview" width="880" />
</div>

---

## Why AlgoVerse?

Most prep platforms force you into rigid courses or dry walls of textbook code. **AlgoVerse** is built like an interactive studio:

- **See it in motion** — Every algorithm runs on a deterministic **TypeScript Generator Engine** (`yield { data, highlights, pointers, codeLine, note }`) consumed by a single shared `<StepPlayer />` with play/pause, step forward/back, timeline scrubbing, `0.25x–4x` speed control, and synchronized `Python / C++ / Java` line highlighting.
- **Learn to choose, not guess** — The **120-Scenario Trainer** teaches clue-spotting (`Read → Decode Clues → Shortlist & Eliminate → Solve & Code → Twist Round`) so you immediately recognize why a single changed constraint flips Dijkstra into Bellman-Ford or Sliding Window into Prefix Sum.
- **Zero gatekeeping** — Jump straight in as a **Guest** (saved locally in `localStorage`) or sign in with **Google / Email** via Supabase to sync your XP, solved scenarios, mastered algorithms, quiz history, and study plans across devices.

---

## Key Features

| Module | What's Inside |
|---|---|
| **45+ Algorithm Visualizers** (`/algorithms`) | Sorting, Searching, Graphs, Trees, Dynamic Programming, Greedy, Backtracking, and Hashing/Strings — each with **7 tabs**: *Intuition, Code, Complexity, When to Use, Exam Corner, Placement Corner, Play Quiz*. |
| **120 Placement Scenarios** (`/scenarios`) | Filterable by 11 topic groups, difficulty (`Easy / Medium / Hard`), and pattern clues, featuring an **Interactive Clue Decoder** (inline story highlights + why-it-matters cards), **8-part Teach Mode**, and **Twist Rounds**. |
| **Practice & Arcade** (`/practice`, `/arcade`) | **Exam Mode** (dry-run & theory), **Placement Mode** (timed MCQs), **Scenario & Twist Quizzes**, **Match-the-Complexity**, and **Spot-the-Bug**. |
| **Revision Hub** (`/revise`) | Searchable **Pattern Cheat Sheet**, **Complexity by Input Size** guide, *How to Solve Any Problem* handbook, and an interactive **"Which Algorithm?" Decision Flowchart**. |
| **Supabase Auth & Cloud Sync** (`/login`, `/profile`) | Optional **Google OAuth**, **Email/Password**, **Magic Link**, and **Guest Mode** with Row-Level Security (RLS), per-user login history, and debounced cloud sync (`algoverse_profiles`, `algoverse_progress_snapshots`, `algoverse_login_events`, `algoverse_quiz_attempts`). |
| **Adaptive Alpine Theme** | Photorealistic **Twilight Alpenglow** (Dark) and **Sunlit Alpine** (Light) hero backdrops paired with `Space Grotesk`, `Plus Jakarta Sans`, `Instrument Serif`, and `JetBrains Mono`. |

---

## Architecture Highlights

```text
src/
├── app/                   # Next.js App Router pages (/, /login, /algorithms, /scenarios, /practice, /arcade, /revise, /profile, /settings)
├── components/
│   ├── auth/              # LoginView (Google OAuth, Email, Guest) & CloudAutoSync
│   ├── home/              # HeroBackdrop, HeroSortPreview, HomeContent
│   ├── layout/            # Nav, Footer, AppShell, GlobalSearchModal
│   ├── scenarios/         # ScenariosDirectory & 5-step ScenarioPlayer
│   └── visualizer/        # Shared StepPlayer + Array / Graph / DP visualizers
├── data/                  # Content registries (45+ algorithms, 120 scenarios, clue insights, patterns, quizzes)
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
</div>
