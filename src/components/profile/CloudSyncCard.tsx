"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Database,
  LogIn,
  LogOut,
  Mail,
  RefreshCw,
} from "lucide-react";
import type { User } from "@supabase/supabase-js";
import {
  getSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import {
  pullProgressFromSupabase,
  pushProgressToSupabase,
} from "@/lib/supabase/sync";
import { useAppStore } from "@/store/useAppStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export function CloudSyncCard() {
  const store = useAppStore();
  const configured = isSupabaseConfigured();

  const [user, setUser] = React.useState<User | null>(null);
  const [email, setEmail] = React.useState("");
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase || !email.trim()) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo:
          typeof window !== "undefined" ? `${window.location.origin}/profile` : undefined,
      },
    });
    setBusy(false);
    if (error) {
      setErrorMsg(error.message);
    } else {
      setStatusMsg("Magic sign-in link sent! Check your inbox to connect your account.");
    }
  };

  const handlePush = async () => {
    if (!user) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    const res = await pushProgressToSupabase(user, {
      xp: store.xp,
      streak: store.streak,
      level: store.level,
      learningPath: store.learningPath,
      preferredCodeLang: store.preferredCodeLang,
      lastVisitedSlug: store.lastVisitedSlug,
      lastVisitedName: store.lastVisitedName,
      dailyChallengeSolvedDate: store.dailyChallengeSolvedDate,
      algorithmStatus: store.algorithmStatus,
      solvedScenarios: store.solvedScenarios,
      bookmarks: store.bookmarks,
      weakTopics: store.weakTopics,
      quizHistory: store.quizHistory,
      arcadeHighScores: store.arcadeHighScores,
      studyPlanChecks: store.studyPlanChecks,
      recentActivity: store.recentActivity,
    });
    setBusy(false);
    if (res.ok) setStatusMsg("Progress saved to Supabase cloud.");
    else setErrorMsg(res.error ?? "Failed to sync.");
  };

  const handlePull = async () => {
    if (!user) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    const res = await pullProgressFromSupabase(user.id);
    setBusy(false);
    if (!res.ok) {
      setErrorMsg(res.error ?? "Failed to pull from cloud.");
    } else if (!res.data) {
      setStatusMsg("No cloud snapshot found yet — push your local progress first.");
    } else {
      store.hydrateFromCloud(res.data);
      setStatusMsg("Merged cloud progress with this browser.");
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setStatusMsg("Signed out. Local progress remains saved on this device.");
  };

  return (
    <GlassCard className="flex flex-col gap-4 rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-cyan)]">
            <Database className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              Supabase Cloud Database
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Optional cross-device sync — your progress always works locally without signing in.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge tone={configured ? (user ? "lime" : "cyan") : "neutral"}>
            {configured ? (user ? "Connected" : "Ready to Sign In") : "Local Mode"}
          </Badge>
          {!user && (
            <Link href="/login">
              <Button variant="secondary" size="sm">
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign In Page</span>
              </Button>
            </Link>
          )}
        </div>
      </div>

      {!configured ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs sm:text-sm text-[var(--text-secondary)]">
          <div className="mb-2 flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <CloudOff className="h-4 w-4 text-[var(--text-muted)]" />
            <span>Connect your Supabase project to enable cloud sync</span>
          </div>
          <ol className="list-decimal space-y-1 pl-5 text-xs text-[var(--text-muted)]">
            <li>
              Run <code className="font-mono text-[var(--text-primary)]">supabase/schema.sql</code> in your Supabase SQL Editor.
            </li>
            <li>
              Copy <code className="font-mono text-[var(--text-primary)]">.env.example</code> to{" "}
              <code className="font-mono text-[var(--text-primary)]">.env.local</code> and add{" "}
              <code className="font-mono text-[var(--text-primary)]">NEXT_PUBLIC_SUPABASE_URL</code> &amp;{" "}
              <code className="font-mono text-[var(--text-primary)]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>.
            </li>
            <li>Restart the dev server to unlock magic-link sign-in and one-click cloud sync.</li>
          </ol>
        </div>
      ) : !user ? (
        <form onSubmit={handleMagicLink} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email for optional magic-link sync..."
              className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pr-3 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
            />
          </div>
          <Button type="submit" variant="primary" size="md" disabled={busy}>
            <Cloud className="h-4 w-4" />
            <span>{busy ? "Sending..." : "Send Magic Link"}</span>
          </Button>
        </form>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
          <div className="text-xs sm:text-sm">
            <div className="font-semibold text-[var(--text-primary)]">
              Signed in as {user.email}
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              Auto-syncs XP, solved scenarios, algorithm mastery, quiz history, study plan &amp; login history to your account ID.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary" size="sm" onClick={handlePush} disabled={busy}>
              <Cloud className="h-3.5 w-3.5" />
              <span>Push to Cloud</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={handlePull} disabled={busy}>
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Pull &amp; Merge</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>
      )}

      {statusMsg && (
        <div className="flex items-center gap-2 text-xs text-[var(--accent-lime)]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="text-xs text-[var(--accent-pink)]">{errorMsg}</div>
      )}
    </GlassCard>
  );
}
