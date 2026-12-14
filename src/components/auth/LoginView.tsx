"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Moon,
  Play,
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
  },
  {
    icon: BarChart3,
    title: "Real-world Scenarios",
    subtitle: "120 placement & exam clue-spotting stories",
  },
  {
    icon: Trophy,
    title: "Track Your Progress",
    subtitle: "Optional XP, streaks, and cloud sync",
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
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
        },
      });
      setBusy(false);
      if (error) {
        setErrorMsg(error.message);
      } else {
        setInfoMsg("Account created! Check your email to confirm and sign in.");
      }
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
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
    if (error) setErrorMsg(error.message);
    else setInfoMsg("Password reset email sent. Check your inbox.");
  };

  const handleGuestContinue = () => {
    setAuthMode("guest");
    setHasCompletedEntry(true);
    router.push("/");
  };

  return (
    <div className="relative flex min-h-screen w-full items-center overflow-hidden">
      <HeroBackdrop />

      {/* Clean top-right theme toggle on full-screen entry */}
      <div className="absolute top-5 right-5 z-20">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 text-[var(--text-primary)] backdrop-blur-md transition-colors hover:border-[var(--border-strong)] cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4 text-[#FBBF24]" />
          ) : (
            <Moon className="h-4 w-4 text-[#6366F1]" />
          )}
        </button>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1140px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* Left: Editorial Intro & Highlights */}
        <div className="flex flex-col items-start gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] backdrop-blur-md"
          >
            <Code2 className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>AlgoVerse</span>
          </Link>

          <div className="space-y-3">
            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] [text-shadow:0_2px_20px_rgba(9,13,22,0.45)] [html[data-theme='light']_&]:[text-shadow:0_1px_14px_rgba(255,255,255,0.7)] sm:text-5xl">
              Step Into{" "}
              <span className="font-editorial bg-gradient-to-r from-[#F59E0B] via-[#EA8C44] to-[#FBBF24] bg-clip-text pr-1 text-[1.06em] text-transparent [html[data-theme='light']_&]:from-[#C2410C] [html[data-theme='light']_&]:via-[#EA580C] [html[data-theme='light']_&]:to-[#D97706]">
                AlgoVerse
              </span>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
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
                  className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-3.5 backdrop-blur-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E07A2F]/30 bg-[#E07A2F]/12 text-[var(--accent-primary)]">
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
        </div>

        {/* Right: Frosted Glass Auth Card */}
        <div className="w-full max-w-[440px] justify-self-center lg:justify-self-end">
          <div className="rounded-2xl border border-white/15 border-t-white/25 bg-[#0B101B]/84 p-6 shadow-[0_24px_64px_rgba(2,6,23,0.68)] backdrop-blur-xl sm:p-8 [html[data-theme='light']_&]:border-[var(--border-strong)] [html[data-theme='light']_&]:bg-white/94 [html[data-theme='light']_&]:shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="mb-2 flex items-center gap-2 font-heading text-base font-bold text-[var(--text-primary)]">
                <Code2 className="h-5 w-5 text-[var(--accent-primary)]" />
                <span>AlgoVerse</span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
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
              className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 shadow-sm transition-all hover:bg-slate-50 active:scale-[0.99] cursor-pointer disabled:opacity-60"
            >
              <GoogleGlyph />
              <span>Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span className="text-xs font-medium text-[var(--text-muted)]">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 pr-3.5 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
                />
              </div>

              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  aria-label="Password"
                  className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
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
          </div>
        </div>
      </div>
    </div>
  );
}
