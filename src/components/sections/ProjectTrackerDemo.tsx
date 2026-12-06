"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { useLanguage } from "@/components/layout/LanguageProvider";

const stages = ["In progress", "Review", "Live"] as const;

export function ProjectTrackerDemo() {
  const [activeStage, setActiveStage] = useState(0);
  const { t } = useLanguage();

  const advance = () => setActiveStage((current) => (current + 1) % stages.length);

  return (
    <section className="border-t border-[var(--border)]/50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t("Sample interface · demo only")}</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {t("A clear view of")} <span className="gradient-animated">{t("project progress")}</span>
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
              {t("A mockup of how a client could follow milestones, review a draft, and see what happens next. This is not a connected client portal or a real project status.")}
            </p>
            <button
              type="button"
              onClick={advance}
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-accent/50 px-5 py-3 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("Preview next status")} <ArrowRight className="size-4" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-[var(--border)]/70 bg-card/60 p-6 shadow-2xl shadow-black/10 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)]/60 pb-5">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("Sample project")}</p>
                <h3 className="mt-1 text-lg font-bold">{t("Small business website")}</h3>
              </div>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                {t("Demo")}
              </span>
            </div>
            <div className="mt-7 space-y-5" aria-live="polite">
              {stages.map((stage, index) => {
                const isComplete = index < activeStage;
                const isActive = index === activeStage;
                return (
                  <div key={stage} className="flex items-center gap-4">
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border ${
                        isComplete || isActive
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-[var(--border)] text-muted-foreground"
                      }`}
                    >
                      {isComplete ? <Check className="size-4" /> : `0${index + 1}`}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className={`font-semibold ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                        {t(stage)}
                      </p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--border)]/40">
                        <div
                          className={`h-full rounded-full bg-accent transition-[width] duration-500 ${isComplete ? "w-full" : isActive ? "w-2/3" : "w-0"}`}
                        />
                      </div>
                    </div>
                    {isActive && <span className="text-xs font-medium text-accent">{t("Current")}</span>}
                  </div>
                );
              })}
            </div>
            <p className="mt-7 border-t border-[var(--border)]/60 pt-5 text-xs leading-relaxed text-muted-foreground">
              {t("Demo status:")} <span className="font-semibold text-foreground">{t(stages[activeStage])}</span>. {t("Use the button to preview the mockup.")}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
