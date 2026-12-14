"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppStore((s) => s.theme);
  const reduceMotion = useAppStore((s) => s.reduceMotion);

  useEffect(() => {
    const applyTheme = () => {
      if (theme === "system") {
        const prefersDark = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;
        document.documentElement.dataset.theme = prefersDark ? "dark" : "light";
      } else {
        document.documentElement.dataset.theme = theme;
      }
    };

    applyTheme();

    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      mq.addEventListener("change", applyTheme);
      return () => mq.removeEventListener("change", applyTheme);
    }
  }, [theme]);

  const motionSetting =
    reduceMotion === "on"
      ? "always"
      : reduceMotion === "off"
        ? "never"
        : "user";

  return <MotionConfig reducedMotion={motionSetting}>{children}</MotionConfig>;
}
