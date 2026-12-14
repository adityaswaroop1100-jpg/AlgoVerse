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

function extractUserMeta(user: User) {
  const provider =
    (user.app_metadata?.provider as string | undefined) ?? "email";
  const fullName =
    (user.user_metadata?.full_name as string | undefined) ??
    (user.user_metadata?.name as string | undefined) ??
    user.email?.split("@")[0] ??
    "Learner";
  const avatarUrl =
    (user.user_metadata?.avatar_url as string | undefined) ??
    (user.user_metadata?.picture as string | undefined) ??
    null;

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

  const { error: profileErr } = await supabase
    .from("algoverse_profiles")
    .upsert(
      {
        user_id: user.id,
        email: user.email ?? null,
        full_name: fullName,
        avatar_url: avatarUrl,
        auth_provider: provider,
        xp: data.xp,
        streak: data.streak,
        level: data.level,
        learning_path: data.learningPath,
        preferred_code_lang: data.preferredCodeLang,
        last_visited_slug: data.lastVisitedSlug,
        last_visited_name: data.lastVisitedName,
        daily_challenge_solved_date: data.dailyChallengeSolvedDate,
        algorithms_started_count: algorithmsStartedCount,
        algorithms_mastered_count: algorithmsMasteredCount,
        scenarios_solved_count: data.solvedScenarios.length,
        quizzes_completed_count: data.quizHistory.length,
        study_plan_completed_count: data.studyPlanChecks.length,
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
        solved_scenarios: data.solvedScenarios,
        bookmarks: data.bookmarks,
        weak_topics: data.weakTopics,
        quiz_history: data.quizHistory,
        arcade_high_scores: data.arcadeHighScores,
        study_plan_checks: data.studyPlanChecks,
        recent_activity: data.recentActivity,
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
