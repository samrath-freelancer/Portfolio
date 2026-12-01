"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type Theme = "light" | "dark" | "system";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (t: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Same initial value on server and client — no localStorage read during render
  const [theme, setThemeState] = useState<Theme>("system");

  useEffect(() => {
    const root = document.documentElement;

    // Apply persisted preference or system preference directly to DOM
    const stored = localStorage.getItem("theme") as Theme | null;
    const effectiveTheme = stored ?? theme;
    const resolved =
      effectiveTheme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : effectiveTheme;
    root.classList.remove("light", "dark");
    root.classList.add(resolved);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (effectiveTheme === "system") {
        const next = media.matches ? "dark" : "light";
        root.classList.remove("light", "dark");
        root.classList.add(next);
      }
    };
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, [theme]);

  const setTheme = useCallback(
    (t: Theme) => {
      setThemeState(t);
      localStorage.setItem("theme", t);
      const root = document.documentElement;
      const resolved = t === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : t;
      root.classList.remove("light", "dark");
      root.classList.add(resolved);
    },
    []
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
