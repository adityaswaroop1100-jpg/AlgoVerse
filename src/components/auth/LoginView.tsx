"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Moon,
  Play,
  Sparkles,
  Sun,
  Trophy,
  User as UserIcon,
} from "lucide-react";
import {
  getSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import { useAppStore } from "@/store/useAppStore";
import { HeroBackdrop } from "@/components/home/HeroBackdrop";
import { AlgoVerseLogo } from "@/components/ui/AlgoVerseLogo";
import { Button } from "@/components/ui/Button";

function GoogleGlyph() {
  return (
    <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

const HIGHLIGHTS = [
  {
    icon: Play,
    title: "Interactive Visualizations",
    subtitle: "See sorting, graphs, and DP step by step",
    accent: "from-[#E07A2F]/25 to-[#FBBF24]/10 text-[#E07A2F] border-[#E07A2F]/35 [html[data-theme='light']_&]:from-[#EA580C]/15 [html[data-theme='light']_&]:to-[#F59E0B]/10 [html[data-theme='light']_&]:text-[#EA580C] [html[data-theme='light']_&]:border-[#EA580C]/25",
  },
  {
    icon: BarChart3,
    title: "Real-world Scenarios",
    subtitle: "132 placement & exam clue-spotting stories",
    accent: "from-[#38BDF8]/25 to-[#0284C7]/10 text-[#38BDF8] border-[#38BDF8]/35 [html[data-theme='light']_&]:from-[#0284C7]/15 [html[data-theme='light']_&]:to-[#38BDF8]/10 [html[data-theme='light']_&]:text-[#0284C7] [html[data-theme='light']_&]:border-[#0284C7]/25",
  },
  {
    icon: Trophy,
    title: "Track Your Progress",
    subtitle: "Optional XP, streaks, and cloud sync",
    accent: "from-[#34D399]/25 to-[#059669]/10 text-[#34D399] border-[#34D399]/35 [html[data-theme='light']_&]:from-[#16A34A]/15 [html[data-theme='light']_&]:to-[#34D399]/10 [html[data-theme='light']_&]:text-[#16A34A] [html[data-theme='light']_&]:border-[#16A34A]/25",
  },
];

export function LoginView() {
  const router = useRouter();
  const { theme, toggleTheme, setAuthMode, setHasCompletedEntry } = useAppStore();
  const configured = isSupabaseConfigured();

  const [mode, setMode] = React.useState<"login" | "signup">("login");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [resetCooldownUntil, setResetCooldownUntil] = React.useState<number>(0);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [infoMsg, setInfoMsg] = React.useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    const supabase = getSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        "Google Sign-In requires Supabase credentials in .env.local. You can use Continue as Guest right now — all features stay unlocked."
      );
      return;
    }

    setBusy(true);
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (supabaseUrl && supabaseKey) {
        const res = await fetch(`${supabaseUrl}/auth/v1/settings`, {
          headers: { apikey: supabaseKey },
        });
        if (res.ok) {
          const settings = (await res.json()) as {
            external?: { google?: boolean };
          };
          if (settings.external && settings.external.google === false) {
            setBusy(false);
            setErrorMsg(
              "Google Sign-In is not enabled in your Supabase project yet. Enable Google in Supabase Dashboard → Authentication → Providers (paste your Google Client ID & Secret), or sign in with Email / Continue as Guest."
            );
            return;
          }
        }
      }

      setHasCompletedEntry(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      if (error) {
        setHasCompletedEntry(false);
        setErrorMsg(error.message);
      }
    } catch {
      setErrorMsg("Unable to start Google Sign-In. Please try Email login or Continue as Guest.");
    } finally {
      setBusy(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        "Email login requires Supabase credentials in .env.local. Click Continue as Guest below to start immediately."
      );
      return;
    }

    setBusy(true);
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      setBusy(false);
      if (error) {
        setErrorMsg(error.message);
      } else {
        setAuthMode("authenticated");
        setHasCompletedEntry(true);
        router.push("/");
      }
    } else {
      if (password.length < 8) {
        setBusy(false);
        setErrorMsg("Password must be at least 8 characters long.");
        return;
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
        },
      });
      setBusy(false);
      if (error) {
        setErrorMsg(error.message);
      } else if (data.session) {
        setAuthMode("authenticated");
        setHasCompletedEntry(true);
        router.replace("/");
      } else {
        setInfoMsg("Account created! Check your email to confirm and sign in.");
      }
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    if (Date.now() < resetCooldownUntil) {
      const secs = Math.ceil((resetCooldownUntil - Date.now()) / 1000);
      setErrorMsg(`Please wait ${secs}s before requesting another reset email.`);
      return;
    }
    if (!email.trim()) {
      setErrorMsg("Enter your email address above first to receive a reset link.");
      return;
    }
    const supabase = getSupabaseClient();
    if (!supabase) {
      setErrorMsg("Password reset requires Supabase credentials in .env.local.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/`,
    });
    setBusy(false);
    if (error) {
      setErrorMsg(error.message);
    } else {
      setResetCooldownUntil(Date.now() + 60_000);
      setInfoMsg("Password reset email sent. Check your inbox.");
    }
  };

  const handleGuestContinue = () => {
    setAuthMode("guest");
    setHasCompletedEntry(true);
    router.push("/");
  };

  return (
    <div className="relative flex min-h-screen w-full items-center overflow-hidden">
      <HeroBackdrop />

      {/* Architectural dot-matrix & breathing aurora layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        <div
          className="bg-dot-grid absolute inset-0 opacity-70"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
          }}
        />
        <div
          className="animate-aurora absolute -right-24 top-12 h-[460px] w-[460px] rounded-full blur-[120px] [html[data-theme='light']_&]:opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(56, 189, 248, 0) 70%)",
          }}
        />
        <div
          className="animate-aurora absolute -left-24 bottom-8 h-[420px] w-[420px] rounded-full blur-[120px] [html[data-theme='light']_&]:opacity-55"
          style={{
            animationDelay: "-9s",
            background:
              "radial-gradient(circle, rgba(224, 122, 47, 0.16) 0%, rgba(224, 122, 47, 0) 70%)",
          }}
        />
      </div>

      {/* Clean top-right theme toggle on full-screen entry */}
      <div className="absolute top-5 right-5 z-20">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          className="glass-panel-strong inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-transform hover:scale-105 cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4 text-[#FBBF24]" />
          ) : (
            <Moon className="h-4 w-4 text-[#0284C7]" />
          )}
        </button>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1140px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* Left: Editorial Intro & Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-6"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="glass-panel group inline-flex items-center rounded-full px-3.5 py-1.5"
            >
              <AlgoVerseLogo size="sm" />
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[var(--text-secondary)] backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[var(--accent-primary)]" />
              <span>53 Algos · 132 Scenarios</span>
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] [text-shadow:0_2px_20px_rgba(9,13,22,0.45)] [html[data-theme='light']_&]:[text-shadow:0_1px_14px_rgba(255,255,255,0.75)] sm:text-5xl">
              Step Into{" "}
              <span className="font-editorial bg-gradient-to-r from-[#F59E0B] via-[#EA8C44] to-[#FBBF24] bg-clip-text pr-1 text-[1.06em] text-transparent [html[data-theme='light']_&]:from-[#C2410C] [html[data-theme='light']_&]:via-[#EA580C] [html[data-theme='light']_&]:to-[#D97706]">
                AlgoVerse
              </span>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)] [text-shadow:0_1px_12px_rgba(9,13,22,0.35)] [html[data-theme='light']_&]:[text-shadow:0_1px_10px_rgba(255,255,255,0.85)]">
              Learn, visualize, and master exam &amp; placement algorithms with
              interactive step-by-step practice.
            </p>
          </div>

          <div className="flex w-full max-w-md flex-col gap-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-panel group flex items-center gap-3.5 rounded-2xl p-3.5 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-elevated)]"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-xs ${item.accent}`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-[var(--text-primary)]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Frosted Glass Auth Card with Ambient Halo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[440px] justify-self-center lg:justify-self-end"
        >
          {/* Ambient jewel halo behind card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-[32px] opacity-60 blur-2xl [html[data-theme='light']_&]:opacity-45"
            style={{
              background:
                "radial-gradient(circle at 25% 20%, rgba(224, 122, 47, 0.24), transparent 55%), radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.22), transparent 58%)",
            }}
          />

          <div className="relative overflow-hidden rounded-[24px] border border-white/15 border-t-white/30 bg-[#0B1221]/82 p-6 shadow-[0_28px_68px_rgba(2,6,23,0.68),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-8 [html[data-theme='light']_&]:border-slate-900/10 [html[data-theme='light']_&]:border-t-white [html[data-theme='light']_&]:bg-white/88 [html[data-theme='light']_&]:shadow-[0_24px_56px_rgba(15,23,42,0.13),inset_0_1px_0_rgba(255,255,255,0.96)]">
            {/* Luminous top accent hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-90"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--accent-primary) 35%, var(--accent-cyan) 70%, transparent 100%)",
              }}
            />

            <div className="mb-6 flex flex-col items-center text-center">
              <div className="mb-3">
                <AlgoVerseLogo size="md" />
              </div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {mode === "login" ? "Welcome Back" : "Create Your Account"}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {mode === "login"
                  ? "Continue your algorithm journey or jump straight in as a guest"
                  : "Sync your XP, scenarios, and quiz history across devices"}
              </p>
            </div>

            {/* Direct Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={busy}
              className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-4 text-sm font-semibold text-slate-900 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-60"
            >
              <GoogleGlyph />
              <span>Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                or
              </span>
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            </div>

            {/* Email & Password Form */}
            <form onSubmit={handleEmailAuth} className="flex flex-col gap-3.5">
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 pr-3.5 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:outline-none [html[data-theme='light']_&]:bg-slate-50/90"
                />
              </div>

              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={mode === "signup" ? 8 : undefined}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  aria-label="Password"
                  className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:outline-none [html[data-theme='light']_&]:bg-slate-50/90"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {mode === "login" && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {errorMsg && (
                <div className="rounded-xl border border-[var(--accent-pink)]/35 bg-[var(--accent-pink)]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--accent-pink)]">
                  {errorMsg}
                </div>
              )}

              {infoMsg && (
                <div className="flex items-start gap-2 rounded-xl border border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--accent-lime)]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{infoMsg}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={busy}
                className="mt-1 w-full"
              >
                <span>
                  {busy
                    ? "Please wait..."
                    : mode === "login"
                      ? "Login"
                      : "Create Account"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            {/* Guest Login Option */}
            <button
              type="button"
              onClick={handleGuestContinue}
              className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/65 px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              <UserIcon className="h-4 w-4 text-[var(--text-secondary)]" />
              <span>Continue as Guest</span>
            </button>

            {!configured && (
              <p className="mt-3 text-center text-[11px] text-[var(--text-muted)]">
                Guest mode saves all progress locally. Add Supabase keys in{" "}
                <code className="font-mono text-[var(--text-secondary)]">.env.local</code>{" "}
                to enable Google &amp; email cloud sync.
              </p>
            )}

            {/* Switch Login / Signup */}
            <p className="mt-5 text-center text-xs text-[var(--text-muted)]">
              {mode === "login" ? (
                <>
                  New to AlgoVerse?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signup");
                      setErrorMsg(null);
                      setInfoMsg(null);
                    }}
                    className="font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setErrorMsg(null);
                      setInfoMsg(null);
                    }}
                    className="font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                  >
                    Sign in
                  </button>
                </>
              )}
            </p>
            <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-center text-[11px] text-[var(--text-muted)]">
              © 2026 AlgoVerse · Created by Aditya Swaroop. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
