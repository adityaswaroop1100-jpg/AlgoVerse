-- AlgoVerse Supabase PostgreSQL Schema
-- Run this in your Supabase Dashboard -> SQL Editor

create extension if not exists "pgcrypto";

-- 1. Core user profile, login metadata, & study progress summary
create table if not exists public.algoverse_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  auth_provider text default 'email',
  last_login_at timestamptz not null default now(),
  login_count integer not null default 1 check (login_count >= 1),
  xp integer not null default 0 check (xp >= 0),
  streak integer not null default 0 check (streak >= 0),
  level integer not null default 1 check (level >= 1),
  learning_path text not null default 'exam',
  preferred_code_lang text not null default 'python',
  last_visited_slug text default 'bubble-sort',
  last_visited_name text default 'Bubble Sort',
  daily_challenge_solved_date text,
  algorithms_started_count integer not null default 0 check (algorithms_started_count >= 0),
  algorithms_mastered_count integer not null default 0 check (algorithms_mastered_count >= 0),
  scenarios_solved_count integer not null default 0 check (scenarios_solved_count >= 0),
  quizzes_completed_count integer not null default 0 check (quizzes_completed_count >= 0),
  study_plan_completed_count integer not null default 0 check (study_plan_completed_count >= 0),
  updated_at timestamptz not null default now()
);

-- 2. Per-user login audit history
create table if not exists public.algoverse_login_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  email text,
  full_name text,
  provider text not null default 'email',
  logged_in_at timestamptz not null default now()
);

-- 3. Full per-user progress snapshot for instant cross-device sync
create table if not exists public.algoverse_progress_snapshots (
  user_id uuid primary key references auth.users (id) on delete cascade,
  algorithm_status jsonb not null default '{}'::jsonb,
  solved_scenarios text[] not null default '{}',
  bookmarks text[] not null default '{}',
  weak_topics text[] not null default '{}',
  quiz_history jsonb not null default '[]'::jsonb,
  arcade_high_scores jsonb not null default '{}'::jsonb,
  study_plan_checks text[] not null default '{}',
  recent_activity jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 4. Relational quiz attempts for history & leaderboards
create table if not exists public.algoverse_quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  quiz_id text not null,
  title text not null,
  mode text not null check (mode in ('exam', 'placement', 'mock')),
  score integer not null check (score >= 0),
  total integer not null check (total > 0 and score <= total),
  xp_earned integer not null default 0 check (xp_earned >= 0),
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security (RLS) on all exposed tables
alter table public.algoverse_profiles enable row level security;
alter table public.algoverse_login_events enable row level security;
alter table public.algoverse_progress_snapshots enable row level security;
alter table public.algoverse_quiz_attempts enable row level security;

-- Lock down anonymous role access explicitly
revoke all on public.algoverse_profiles from anon;
revoke all on public.algoverse_login_events from anon;
revoke all on public.algoverse_progress_snapshots from anon;
revoke all on public.algoverse_quiz_attempts from anon;

-- Users can only read and write their own rows
create policy "Users manage own profile"
  on public.algoverse_profiles
  for all
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

create policy "Users manage own login events"
  on public.algoverse_login_events
  for all
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

create policy "Users manage own progress snapshot"
  on public.algoverse_progress_snapshots
  for all
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

create policy "Users manage own quiz attempts"
  on public.algoverse_quiz_attempts
  for all
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );
