"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeMode = "dark" | "light" | "system";
export type MotionPref = "system" | "on" | "off";
export type CodeLang = "python" | "cpp" | "java";
export type LearningPath = "exam" | "placement" | "explore";
export type MasteryStatus = "new" | "in_progress" | "mastered";

export interface QuizAttempt {
  id: string;
  quizId: string;
  title: string;
  mode: "exam" | "placement" | "mock";
  score: number;
  total: number;
  xpEarned: number;
  date: string;
}

export interface ActivityEntry {
  id: string;
  title: string;
  category: "algorithm" | "scenario" | "practice" | "arcade" | "daily";
  xp: number;
  date: string;
}

interface AppState {
  // Settings (Section 5.10)
  theme: ThemeMode;
  reduceMotion: MotionPref;
  soundEnabled: boolean;
  preferredCodeLang: CodeLang;
  showGamification: boolean;
  showDailyChallenge: boolean;
  defaultSpeed: 0.5 | 1 | 2;
  authMode: "guest" | "authenticated";
  hasCompletedEntry: boolean;
  activeUserId: string | null;

  // Optional progress & bookmarks
  xp: number;
  streak: number;
  level: number;
  lastActiveDate: string | null;
  dailyActivityMap: Record<string, number>;
  learningPath: LearningPath;
  lastVisitedSlug: string;
  lastVisitedName: string;
  bookmarks: string[];
  weakTopics: string[];
  dailyChallengeSolvedDate: string | null;
  algorithmStatus: Record<string, MasteryStatus>;
  solvedScenarios: string[];
  notifySlugs: string[];
  quizHistory: QuizAttempt[];
  arcadeHighScores: Record<string, number>;
  recentActivity: ActivityEntry[];
  studyPlanChecks: string[];

  // Actions
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setReduceMotion: (pref: MotionPref) => void;
  toggleSound: () => void;
  setPreferredCodeLang: (lang: CodeLang) => void;
  setShowGamification: (show: boolean) => void;
  setShowDailyChallenge: (show: boolean) => void;
  setDefaultSpeed: (speed: 0.5 | 1 | 2) => void;
  toggleBookmark: (slug: string) => void;
  addXp: (
    amount: number,
    activityTitle?: string,
    category?: ActivityEntry["category"]
  ) => void;
  setLearningPath: (path: LearningPath) => void;
  setLastVisited: (slug: string, name: string) => void;
  setAlgorithmStatus: (slug: string, status: MasteryStatus) => void;
  toggleAlgorithmDone: (slug: string, name?: string) => void;
  markScenarioSolved: (
    scenarioId: string,
    title: string,
    xpReward: number
  ) => void;
  toggleScenarioSolved: (scenarioId: string, title?: string) => void;
  toggleNotifySlug: (slug: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, "id" | "date">) => void;
  recordArcadeScore: (
    gameId: string,
    score: number,
    xpEarned: number,
    gameTitle: string
  ) => void;
  completeDailyChallenge: (dateKey: string) => void;
  toggleStudyPlanItem: (itemId: string) => void;
  hydrateFromCloud: (cloud: Partial<AppState>) => void;
  setAuthMode: (mode: "guest" | "authenticated") => void;
  setHasCompletedEntry: (done: boolean) => void;
  setActiveUserId: (userId: string | null) => void;
  resetForAccountSwitch: (userId: string | null) => void;
  clearSavedData: () => void;
}

function getLocalDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function computeStreakUpdate(
  prevStreak: number,
  lastActiveDate: string | null,
  dailyActivityMap: Record<string, number>
) {
  const today = getLocalDateKey(0);
  const yesterday = getLocalDateKey(-1);

  let nextStreak = prevStreak;
  if (lastActiveDate === today) {
    nextStreak = Math.max(1, prevStreak);
  } else if (lastActiveDate === yesterday) {
    nextStreak = prevStreak + 1;
  } else {
    nextStreak = 1;
  }

  return {
    streak: nextStreak,
    lastActiveDate: today,
    dailyActivityMap: {
      ...dailyActivityMap,
      [today]: (dailyActivityMap[today] ?? 0) + 1,
    },
  };
}

const INITIAL_PROGRESS = {
  xp: 0,
  streak: 0,
  level: 1,
  lastActiveDate: null as string | null,
  dailyActivityMap: {} as Record<string, number>,
  learningPath: "exam" as LearningPath,
  lastVisitedSlug: "bubble-sort",
  lastVisitedName: "Bubble Sort",
  bookmarks: [] as string[],
  weakTopics: [] as string[],
  dailyChallengeSolvedDate: null as string | null,
  algorithmStatus: {} as Record<string, MasteryStatus>,
  solvedScenarios: [] as string[],
  notifySlugs: [] as string[],
  quizHistory: [] as QuizAttempt[],
  arcadeHighScores: {} as Record<string, number>,
  studyPlanChecks: [] as string[],
  recentActivity: [] as ActivityEntry[],
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "dark",
      reduceMotion: "system",
      soundEnabled: false,
      preferredCodeLang: "python",
      showGamification: true,
      showDailyChallenge: true,
      defaultSpeed: 1,
      authMode: "guest",
      hasCompletedEntry: false,
      activeUserId: null,
      ...INITIAL_PROGRESS,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark",
        })),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      toggleSound: () =>
        set((state) => ({ soundEnabled: !state.soundEnabled })),
      setPreferredCodeLang: (preferredCodeLang) => set({ preferredCodeLang }),
      setShowGamification: (showGamification) => set({ showGamification }),
      setShowDailyChallenge: (showDailyChallenge) =>
        set({ showDailyChallenge }),
      setDefaultSpeed: (defaultSpeed) => set({ defaultSpeed }),
      setAuthMode: (authMode) => set({ authMode }),
      setHasCompletedEntry: (hasCompletedEntry) => set({ hasCompletedEntry }),
      setActiveUserId: (activeUserId) => set({ activeUserId }),
      resetForAccountSwitch: (userId) =>
        set({
          ...INITIAL_PROGRESS,
          xp: 0,
          streak: 0,
          level: 1,
          algorithmStatus: {},
          recentActivity: [],
          activeUserId: userId,
          authMode: userId ? "authenticated" : "guest",
        }),
      toggleBookmark: (slug) =>
        set((state) => ({
          bookmarks: state.bookmarks.includes(slug)
            ? state.bookmarks.filter((s) => s !== slug)
            : [...state.bookmarks, slug],
        })),
      addXp: (amount, activityTitle, category = "algorithm") =>
        set((state) => {
          const nextXp = state.xp + amount;
          const nextLevel = Math.floor(nextXp / 250) + 1;
          const streakPatch = computeStreakUpdate(
            state.streak,
            state.lastActiveDate,
            state.dailyActivityMap
          );
          const nextActivity = activityTitle
            ? [
                {
                  id: `act-${Date.now()}`,
                  title: activityTitle,
                  category,
                  xp: amount,
                  date: "Just now",
                },
                ...state.recentActivity,
              ].slice(0, 12)
            : state.recentActivity;
          return {
            xp: nextXp,
            level: nextLevel,
            ...streakPatch,
            recentActivity: nextActivity,
          };
        }),
      setLearningPath: (learningPath) => set({ learningPath }),
      setLastVisited: (lastVisitedSlug, lastVisitedName) =>
        set((state) => ({
          lastVisitedSlug,
          lastVisitedName,
          algorithmStatus: {
            ...state.algorithmStatus,
            [lastVisitedSlug]:
              state.algorithmStatus[lastVisitedSlug] === "mastered"
                ? "mastered"
                : "in_progress",
          },
        })),
      setAlgorithmStatus: (slug, status) =>
        set((state) => ({
          algorithmStatus: { ...state.algorithmStatus, [slug]: status },
        })),
      toggleAlgorithmDone: (slug, name) =>
        set((state) => {
          const isCurrentlyDone = state.algorithmStatus[slug] === "mastered";
          const nextStatus: MasteryStatus = isCurrentlyDone ? "in_progress" : "mastered";
          const xpBonus = isCurrentlyDone ? 0 : 40;
          const nextXp = state.xp + xpBonus;
          const streakPatch = !isCurrentlyDone
            ? computeStreakUpdate(
                state.streak,
                state.lastActiveDate,
                state.dailyActivityMap
              )
            : {};
          return {
            algorithmStatus: { ...state.algorithmStatus, [slug]: nextStatus },
            xp: nextXp,
            level: Math.floor(nextXp / 250) + 1,
            ...streakPatch,
            recentActivity:
              !isCurrentlyDone && name
                ? [
                    {
                      id: `algo-done-${Date.now()}`,
                      title: `Completed ${name}`,
                      category: "algorithm" as const,
                      xp: 40,
                      date: "Just now",
                    },
                    ...state.recentActivity,
                  ].slice(0, 12)
                : state.recentActivity,
          };
        }),
      markScenarioSolved: (scenarioId, title, xpReward) =>
        set((state) => {
          const already = state.solvedScenarios.includes(scenarioId);
          const nextXp = already ? state.xp : state.xp + xpReward;
          const nextLevel = Math.floor(nextXp / 250) + 1;
          const streakPatch = already
            ? {}
            : computeStreakUpdate(
                state.streak,
                state.lastActiveDate,
                state.dailyActivityMap
              );
          return {
            solvedScenarios: already
              ? state.solvedScenarios
              : [...state.solvedScenarios, scenarioId],
            xp: nextXp,
            level: nextLevel,
            ...streakPatch,
            recentActivity: already
              ? state.recentActivity
              : [
                  {
                    id: `sc-${Date.now()}`,
                    title: `Solved scenario: ${title}`,
                    category: "scenario" as const,
                    xp: xpReward,
                    date: "Just now",
                  },
                  ...state.recentActivity,
                ].slice(0, 12),
          };
        }),
      toggleScenarioSolved: (scenarioId, title) =>
        set((state) => {
          const isSolved = state.solvedScenarios.includes(scenarioId);
          if (isSolved) {
            return {
              solvedScenarios: state.solvedScenarios.filter((s) => s !== scenarioId),
            };
          }
          const nextXp = state.xp + 35;
          const streakPatch = computeStreakUpdate(
            state.streak,
            state.lastActiveDate,
            state.dailyActivityMap
          );
          return {
            solvedScenarios: [...state.solvedScenarios, scenarioId],
            xp: nextXp,
            level: Math.floor(nextXp / 250) + 1,
            ...streakPatch,
            recentActivity: title
              ? [
                  {
                    id: `sc-done-${Date.now()}`,
                    title: `Completed scenario: ${title}`,
                    category: "scenario" as const,
                    xp: 35,
                    date: "Just now",
                  },
                  ...state.recentActivity,
                ].slice(0, 12)
              : state.recentActivity,
          };
        }),
      toggleNotifySlug: (slug) =>
        set((state) => ({
          notifySlugs: state.notifySlugs.includes(slug)
            ? state.notifySlugs.filter((s) => s !== slug)
            : [...state.notifySlugs, slug],
        })),
      recordQuizAttempt: (attempt) =>
        set((state) => {
          const nextXp = state.xp + attempt.xpEarned;
          const nextLevel = Math.floor(nextXp / 250) + 1;
          const entry: QuizAttempt = {
            ...attempt,
            id: `quiz-${Date.now()}`,
            date: new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
          };
          return {
            xp: nextXp,
            level: nextLevel,
            quizHistory: [entry, ...state.quizHistory].slice(0, 20),
            recentActivity: [
              {
                id: `act-${Date.now()}`,
                title: `${attempt.title} (${attempt.score}/${attempt.total})`,
                category: "practice" as const,
                xp: attempt.xpEarned,
                date: "Just now",
              },
              ...state.recentActivity,
            ].slice(0, 12),
          };
        }),
      recordArcadeScore: (gameId, score, xpEarned, gameTitle) =>
        set((state) => {
          const prevBest = state.arcadeHighScores[gameId] ?? 0;
          const nextXp = state.xp + xpEarned;
          const nextLevel = Math.floor(nextXp / 250) + 1;
          return {
            arcadeHighScores: {
              ...state.arcadeHighScores,
              [gameId]: Math.max(prevBest, score),
            },
            xp: nextXp,
            level: nextLevel,
            recentActivity: [
              {
                id: `arc-${Date.now()}`,
                title: `Played ${gameTitle} (Score: ${score})`,
                category: "arcade" as const,
                xp: xpEarned,
                date: "Just now",
              },
              ...state.recentActivity,
            ].slice(0, 12),
          };
        }),
      completeDailyChallenge: (dateKey) =>
        set((state) => {
          if (state.dailyChallengeSolvedDate === dateKey) return state;
          const nextXp = state.xp + 30;
          const nextLevel = Math.floor(nextXp / 250) + 1;
          return {
            dailyChallengeSolvedDate: dateKey,
            xp: nextXp,
            level: nextLevel,
            streak: state.streak + 1,
            recentActivity: [
              {
                id: `daily-${Date.now()}`,
                title: "Completed Today's Challenge",
                category: "daily" as const,
                xp: 30,
                date: "Just now",
              },
              ...state.recentActivity,
            ].slice(0, 12),
          };
        }),
      toggleStudyPlanItem: (itemId) =>
        set((state) => ({
          studyPlanChecks: state.studyPlanChecks.includes(itemId)
            ? state.studyPlanChecks.filter((id) => id !== itemId)
            : [...state.studyPlanChecks, itemId],
        })),
      hydrateFromCloud: (cloud) =>
        set((state) => {
          const mergedXp = Math.max(state.xp, cloud.xp ?? 0);
          const mergedStreak = Math.max(state.streak, cloud.streak ?? 0);
          const mergedSolved = Array.from(
            new Set([
              ...state.solvedScenarios,
              ...(cloud.solvedScenarios ?? []),
            ])
          );
          const mergedBookmarks = Array.from(
            new Set([...state.bookmarks, ...(cloud.bookmarks ?? [])])
          );
          const mergedChecks = Array.from(
            new Set([...state.studyPlanChecks, ...(cloud.studyPlanChecks ?? [])])
          );
          return {
            xp: mergedXp,
            streak: mergedStreak,
            level: Math.floor(mergedXp / 250) + 1,
            learningPath: cloud.learningPath ?? state.learningPath,
            preferredCodeLang: cloud.preferredCodeLang ?? state.preferredCodeLang,
            lastVisitedSlug: cloud.lastVisitedSlug ?? state.lastVisitedSlug,
            lastVisitedName: cloud.lastVisitedName ?? state.lastVisitedName,
            dailyChallengeSolvedDate:
              cloud.dailyChallengeSolvedDate ?? state.dailyChallengeSolvedDate,
            algorithmStatus: {
              ...state.algorithmStatus,
              ...(cloud.algorithmStatus ?? {}),
            },
            solvedScenarios: mergedSolved,
            bookmarks: mergedBookmarks,
            studyPlanChecks: mergedChecks,
            arcadeHighScores: {
              ...state.arcadeHighScores,
              ...(cloud.arcadeHighScores ?? {}),
            },
            quizHistory:
              (cloud.quizHistory?.length ?? 0) > state.quizHistory.length
                ? cloud.quizHistory!
                : state.quizHistory,
            recentActivity:
              (cloud.recentActivity?.length ?? 0) > state.recentActivity.length
                ? cloud.recentActivity!
                : state.recentActivity,
          };
        }),
      clearSavedData: () =>
        set({
          ...INITIAL_PROGRESS,
          xp: 0,
          streak: 0,
          level: 1,
          algorithmStatus: {},
          recentActivity: [],
          hasCompletedEntry: false,
          authMode: "guest",
          activeUserId: null,
        }),
    }),
    {
      name: "algoverse-storage-v5",
    }
  )
);
