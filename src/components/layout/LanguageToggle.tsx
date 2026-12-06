"use client";

import { useLanguage } from "./LanguageProvider";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Choose language"
      className="inline-flex items-center rounded-full border border-[var(--border)]/70 p-0.5"
    >
      {(["en", "ta"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLanguage(option)}
          aria-pressed={language === option}
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
            language === option
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {option === "en" ? "EN" : "தமிழ்"}
        </button>
      ))}
    </div>
  );
}
