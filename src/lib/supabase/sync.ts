import type { User } from "@supabase/supabase-js";
import { getSupabaseClient } from "./client";
import type {
  ActivityEntry,
  CodeLang,
  LearningPath,
  MasteryStatus,
  QuizAttempt,
} from "@/store/useAppStore";

export interface CloudProgressPayload {
  xp: number;
  streak: number;
  level: number;
  learningPath: LearningPath;
  preferredCodeLang: CodeLang;
  lastVisitedSlug: string;
  lastVisitedName: string;
  dailyChallengeSolvedDate: string | null;
  algorithmStatus: Record<string, MasteryStatus>;
  solvedScenarios: string[];
  bookmarks: string[];
  weakTopics: string[];
  quizHistory: QuizAttempt[];
  arcadeHighScores: Record<string, number>;
  studyPlanChecks: string[];
  recentActivity: ActivityEntry[];
}

export interface LoginEventRow {
  id: string;
  provider: string;
  logged_in_at: string;
}

function sanitizeSafeUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function clampNonNegInt(value: number, fallback = 0): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.floor(value));
}

function extractUserMeta(user: User) {
  const provider =
    (user.app_metadata?.provider as string | undefined) ?? "email";
  const rawName =
    (user.user_metadata?.full_name as string | undefined) ??
    (user.user_metadata?.name as string | undefined) ??
    user.email?.split("@")[0] ??
    "Learner";
  const fullName = rawName.trim().slice(0, 120) || "Learner";
  const avatarUrl = sanitizeSafeUrl(
    (user.user_metadata?.avatar_url as string | undefined) ??
      (user.user_metadata?.picture as string | undefined)
  );

  return { provider, fullName, avatarUrl };
}

export async function recordUserLoginInSupabase(
  user: User
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const { provider, fullName, avatarUrl } = extractUserMeta(user);
  const now = new Date().toISOString();

  const { data: existing } = await supabase
    .from("algoverse_profiles")
    .select("login_count")
    .eq("user_id", user.id)
    .maybeSingle();

  const nextLoginCount = (existing?.login_count ?? 0) + 1;

  const { error: profileErr } = await supabase
    .from("algoverse_profiles")
    .upsert(
      {
        user_id: user.id,
        email: user.email ?? null,
        full_name: fullName,
        avatar_url: avatarUrl,
        auth_provider: provider,
        last_login_at: now,
        login_count: nextLoginCount,
        updated_at: now,
      },
      { onConflict: "user_id" }
    );

  if (profileErr) return { ok: false, error: profileErr.message };

  const { error: eventErr } = await supabase
    .from("algoverse_login_events")
    .insert({
      user_id: user.id,
      email: user.email ?? null,
      full_name: fullName,
      provider,
      logged_in_at: now,
    });

  if (eventErr) return { ok: false, error: eventErr.message };
  return { ok: true };
}

export async function pushProgressToSupabase(
  user: User,
  data: CloudProgressPayload
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const { provider, fullName, avatarUrl } = extractUserMeta(user);
  const now = new Date().toISOString();

  const statusValues = Object.values(data.algorithmStatus);
  const algorithmsStartedCount = statusValues.filter(
    (s) => s === "in_progress" || s === "mastered"
  ).length;
  const algorithmsMasteredCount = statusValues.filter(
    (s) => s === "mastered"
  ).length;

  const safeXp = clampNonNegInt(data.xp, 0);
  const safeStreak = clampNonNegInt(data.streak, 0);
  const safeLevel = Math.max(1, clampNonNegInt(data.level, 1));
  const safeSolvedScenarios = data.solvedScenarios.slice(0, 500);
  const safeBookmarks = data.bookmarks.slice(0, 500);
  const safeWeakTopics = data.weakTopics.slice(0, 200);
  const safeQuizHistory = data.quizHistory.slice(0, 300);
  const safeStudyPlanChecks = data.studyPlanChecks.slice(0, 300);
  const safeRecentActivity = data.recentActivity.slice(0, 100);

  const { error: profileErr } = await supabase
    .from("algoverse_profiles")
    .upsert(
      {
        user_id: user.id,
        email: user.email ?? null,
        full_name: fullName,
        avatar_url: avatarUrl,
        auth_provider: provider,
        xp: safeXp,
        streak: safeStreak,
        level: safeLevel,
        learning_path: data.learningPath,
        preferred_code_lang: data.preferredCodeLang,
        last_visited_slug: data.lastVisitedSlug.slice(0, 120),
        last_visited_name: data.lastVisitedName.slice(0, 160),
        daily_challenge_solved_date: data.dailyChallengeSolvedDate,
        algorithms_started_count: algorithmsStartedCount,
        algorithms_mastered_count: algorithmsMasteredCount,
        scenarios_solved_count: safeSolvedScenarios.length,
        quizzes_completed_count: safeQuizHistory.length,
        study_plan_completed_count: safeStudyPlanChecks.length,
        updated_at: now,
      },
      { onConflict: "user_id" }
    );

  if (profileErr) return { ok: false, error: profileErr.message };

  const { error: snapErr } = await supabase
    .from("algoverse_progress_snapshots")
    .upsert(
      {
        user_id: user.id,
        algorithm_status: data.algorithmStatus,
        solved_scenarios: safeSolvedScenarios,
        bookmarks: safeBookmarks,
        weak_topics: safeWeakTopics,
        quiz_history: safeQuizHistory,
        arcade_high_scores: data.arcadeHighScores,
        study_plan_checks: safeStudyPlanChecks,
        recent_activity: safeRecentActivity,
        updated_at: now,
      },
      { onConflict: "user_id" }
    );

  if (snapErr) return { ok: false, error: snapErr.message };
  return { ok: true };
}

export async function pullProgressFromSupabase(userId: string): Promise<{
  ok: boolean;
  data?: Partial<CloudProgressPayload>;
  loginCount?: number;
  lastLoginAt?: string;
  recentLogins?: LoginEventRow[];
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const [profileRes, snapRes, loginsRes] = await Promise.all([
    supabase
      .from("algoverse_profiles")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("algoverse_progress_snapshots")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("algoverse_login_events")
      .select("id, provider, logged_in_at")
      .eq("user_id", userId)
      .order("logged_in_at", { ascending: false })
      .limit(5),
  ]);

  if (profileRes.error) return { ok: false, error: profileRes.error.message };
  if (snapRes.error) return { ok: false, error: snapRes.error.message };

  const p = profileRes.data;
  const s = snapRes.data;
  if (!p && !s) {
    return {
      ok: true,
      data: undefined,
      recentLogins: (loginsRes.data as LoginEventRow[] | null) ?? [],
    };
  }

  return {
    ok: true,
    loginCount: p?.login_count,
    lastLoginAt: p?.last_login_at,
    recentLogins: (loginsRes.data as LoginEventRow[] | null) ?? [],
    data: {
      xp: p?.xp,
      streak: p?.streak,
      level: p?.level,
      learningPath: p?.learning_path,
      preferredCodeLang: p?.preferred_code_lang,
      lastVisitedSlug: p?.last_visited_slug,
      lastVisitedName: p?.last_visited_name,
      dailyChallengeSolvedDate: p?.daily_challenge_solved_date,
      algorithmStatus: s?.algorithm_status,
      solvedScenarios: s?.solved_scenarios,
      bookmarks: s?.bookmarks,
      weakTopics: s?.weak_topics,
      quizHistory: s?.quiz_history,
      arcadeHighScores: s?.arcade_high_scores,
      studyPlanChecks: s?.study_plan_checks,
      recentActivity: s?.recent_activity,
    },
  };
}
