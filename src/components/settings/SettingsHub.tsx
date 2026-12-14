"use client";

import * as React from "react";
import { Check, Trash2 } from "lucide-react";
import {
  useAppStore,
  type CodeLang,
  type MotionPref,
  type ThemeMode,
} from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export function SettingsHub() {
  const {
    theme,
    setTheme,
    reduceMotion,
    setReduceMotion,
    soundEnabled,
    toggleSound,
    preferredCodeLang,
    setPreferredCodeLang,
    showGamification,
    setShowGamification,
    showDailyChallenge,
    setShowDailyChallenge,
    defaultSpeed,
    setDefaultSpeed,
    clearSavedData,
  } = useAppStore();

  const [confirmClear, setConfirmClear] = React.useState(false);
  const [clearedBanner, setClearedBanner] = React.useState(false);

  const handleClear = () => {
    clearSavedData();
    setConfirmClear(false);
    setClearedBanner(true);
    window.setTimeout(() => setClearedBanner(false), 3000);
  };

  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-6 px-4 py-10 sm:px-6">
      <PageHeader
        title="Settings"
        subtitle="Customize how AlgoVerse looks, sounds, and behaves. Everything stays saved quietly in your browser — no account required."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Settings" }]}
      />

      {/* Appearance & Accessibility */}
      <GlassCard className="divide-y divide-[var(--border-subtle)] rounded-[24px] p-2 sm:p-4">
        <SettingRow
          title="Theme"
          description="Choose dark mode, light mode, or match your device."
        >
          <SegmentedControl<ThemeMode>
            value={theme}
            onChange={setTheme}
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "system", label: "System" },
            ]}
          />
        </SettingRow>

        <SettingRow
          title="Reduce motion"
          description="Use simple fades instead of spring movement."
        >
          <SegmentedControl<MotionPref>
            value={reduceMotion}
            onChange={setReduceMotion}
            options={[
              { value: "system", label: "System" },
              { value: "on", label: "On" },
              { value: "off", label: "Off" },
            ]}
          />
        </SettingRow>

        <SettingRow
          title="Sound effects"
          description="Soft audio cues during sorting steps (off by default)."
        >
          <ToggleSwitch checked={soundEnabled} onChange={toggleSound} />
        </SettingRow>
      </GlassCard>

      {/* Study Preferences */}
      <GlassCard className="divide-y divide-[var(--border-subtle)] rounded-[24px] p-2 sm:p-4">
        <SettingRow
          title="Preferred code language"
          description="Default language shown in the Code tab on algorithm pages."
        >
          <SegmentedControl<CodeLang>
            value={preferredCodeLang}
            onChange={setPreferredCodeLang}
            options={[
              { value: "python", label: "Python" },
              { value: "cpp", label: "C++" },
              { value: "java", label: "Java" },
            ]}
          />
        </SettingRow>

        <SettingRow
          title="Default animation speed"
          description="Starting playback speed for visualizers."
        >
          <SegmentedControl<0.5 | 1 | 2>
            value={defaultSpeed}
            onChange={setDefaultSpeed}
            options={[
              { value: 0.5, label: "0.5x" },
              { value: 1, label: "1x" },
              { value: 2, label: "2x" },
            ]}
          />
        </SettingRow>
      </GlassCard>

      {/* Optional Engagement Layer (Section 13) */}
      <GlassCard className="divide-y divide-[var(--border-subtle)] rounded-[24px] p-2 sm:p-4">
        <SettingRow
          title="Show XP, streak and badges"
          description="Optional progress chips in the header and profile. Turn off for a pure reference view."
        >
          <ToggleSwitch
            checked={showGamification}
            onChange={() => setShowGamification(!showGamification)}
          />
        </SettingRow>

        <SettingRow
          title="Show Today's Challenge on Home"
          description="An optional single question on the Home page. Skipping it has no penalty."
        >
          <ToggleSwitch
            checked={showDailyChallenge}
            onChange={() => setShowDailyChallenge(!showDailyChallenge)}
          />
        </SettingRow>
      </GlassCard>

      {/* Local Data Control */}
      <GlassCard className="flex flex-col justify-between gap-4 rounded-[24px] p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
            Clear saved data
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
            Reset bookmarks, quiz history, solved scenarios, and optional XP
            stored in this browser.
          </p>
        </div>

        {confirmClear ? (
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="danger" size="sm" onClick={handleClear}>
              Confirm Reset
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmClear(false)}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            variant="danger"
            size="sm"
            onClick={() => setConfirmClear(true)}
            className="shrink-0"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Data</span>
          </Button>
        )}
      </GlassCard>

      {clearedBanner && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-[#A3E635]/45 bg-[#A3E635]/15 px-4 py-3 text-sm font-semibold text-[#A3E635]"
        >
          <Check className="h-4 w-4" />
          <span>All local progress and history have been cleared.</span>
        </div>
      )}
    </div>
  );
}

function SettingRow({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
      <div>
        <h2 className="font-heading text-sm font-bold text-[var(--text-primary)] sm:text-base">
          {title}
        </h2>
        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
          {description}
        </p>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SegmentedControl<T extends string | number>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (val: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-1">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              active
                ? "bg-[var(--accent-primary)] text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "relative inline-flex h-7 w-12 items-center rounded-full border transition-colors cursor-pointer",
        checked
          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]"
          : "border-[var(--border-strong)] bg-[var(--bg-elevated)]"
      )}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform",
          checked ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  );
}
