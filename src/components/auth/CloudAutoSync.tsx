"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  pullProgressFromSupabase,
  pushProgressToSupabase,
  recordUserLoginInSupabase,
} from "@/lib/supabase/sync";
import { useAppStore } from "@/store/useAppStore";

export function CloudAutoSync() {
  const router = useRouter();
  const pathname = usePathname();
  const pathnameRef = React.useRef(pathname);
  pathnameRef.current = pathname;

  const [user, setUser] = React.useState<User | null>(null);
  const lastRecordedLoginUserRef = React.useRef<string | null>(null);
  const hydratedForUserRef = React.useRef<string | null>(null);

  // Watch Supabase Auth session and hydrate per-user study progress
  React.useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const handleSignedInUser = async (
      signedInUser: User,
      recordLoginEvent: boolean
    ) => {
      setUser(signedInUser);
      const store = useAppStore.getState();

      // Prevent cross-account local data leakage when switching users
      if (store.activeUserId && store.activeUserId !== signedInUser.id) {
        store.resetForAccountSwitch(signedInUser.id);
      } else {
        store.setActiveUserId(signedInUser.id);
        store.setAuthMode("authenticated");
      }
      useAppStore.getState().setHasCompletedEntry(true);
      if (pathnameRef.current === "/login") {
        router.replace("/");
      }

      if (
        recordLoginEvent &&
        lastRecordedLoginUserRef.current !== signedInUser.id
      ) {
        lastRecordedLoginUserRef.current = signedInUser.id;
        await recordUserLoginInSupabase(signedInUser);
      }

      if (hydratedForUserRef.current !== signedInUser.id) {
        hydratedForUserRef.current = signedInUser.id;
        const pulled = await pullProgressFromSupabase(signedInUser.id);
        if (pulled.ok && pulled.data) {
          useAppStore.getState().hydrateFromCloud(pulled.data);
        } else if (pulled.ok && !pulled.data) {
          // Brand-new account: seed their cloud row with current state
          const latest = useAppStore.getState();
          await pushProgressToSupabase(signedInUser, {
            xp: latest.xp,
            streak: latest.streak,
            level: latest.level,
            learningPath: latest.learningPath,
            preferredCodeLang: latest.preferredCodeLang,
            lastVisitedSlug: latest.lastVisitedSlug,
            lastVisitedName: latest.lastVisitedName,
            dailyChallengeSolvedDate: latest.dailyChallengeSolvedDate,
            algorithmStatus: latest.algorithmStatus,
            solvedScenarios: latest.solvedScenarios,
            bookmarks: latest.bookmarks,
            weakTopics: latest.weakTopics,
            quizHistory: latest.quizHistory,
            arcadeHighScores: latest.arcadeHighScores,
            studyPlanChecks: latest.studyPlanChecks,
            recentActivity: latest.recentActivity,
          });
        }
      }
    };

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        void handleSignedInUser(data.user, false);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        void handleSignedInUser(session.user, event === "SIGNED_IN");
      } else if (event === "SIGNED_OUT") {
        setUser(null);
        lastRecordedLoginUserRef.current = null;
        hydratedForUserRef.current = null;
        useAppStore.getState().setAuthMode("guest");
        useAppStore.getState().setActiveUserId(null);
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  // Debounced auto-sync whenever study progress changes for an authenticated user
  const xp = useAppStore((s) => s.xp);
  const streak = useAppStore((s) => s.streak);
  const algorithmStatus = useAppStore((s) => s.algorithmStatus);
  const solvedScenarios = useAppStore((s) => s.solvedScenarios);
  const quizHistory = useAppStore((s) => s.quizHistory);
  const studyPlanChecks = useAppStore((s) => s.studyPlanChecks);
  const bookmarks = useAppStore((s) => s.bookmarks);
  const arcadeHighScores = useAppStore((s) => s.arcadeHighScores);
  const lastVisitedSlug = useAppStore((s) => s.lastVisitedSlug);

  React.useEffect(() => {
    if (!user) return;

    const timer = window.setTimeout(() => {
      const latest = useAppStore.getState();
      void pushProgressToSupabase(user, {
        xp: latest.xp,
        streak: latest.streak,
        level: latest.level,
        learningPath: latest.learningPath,
        preferredCodeLang: latest.preferredCodeLang,
        lastVisitedSlug: latest.lastVisitedSlug,
        lastVisitedName: latest.lastVisitedName,
        dailyChallengeSolvedDate: latest.dailyChallengeSolvedDate,
        algorithmStatus: latest.algorithmStatus,
        solvedScenarios: latest.solvedScenarios,
        bookmarks: latest.bookmarks,
        weakTopics: latest.weakTopics,
        quizHistory: latest.quizHistory,
        arcadeHighScores: latest.arcadeHighScores,
        studyPlanChecks: latest.studyPlanChecks,
        recentActivity: latest.recentActivity,
      });
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [
    user,
    xp,
    streak,
    algorithmStatus,
    solvedScenarios,
    quizHistory,
    studyPlanChecks,
    bookmarks,
    arcadeHighScores,
    lastVisitedSlug,
  ]);

  return null;
}
