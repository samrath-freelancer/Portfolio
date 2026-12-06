"use client";

import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { processSteps } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t("How we")} <span className="gradient-animated">{t("work together")}</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t("Four simple steps from idea to live website.")}
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <article key={step.step} className="h-full rounded-3xl border border-[var(--border)]/60 bg-card/40 p-6 backdrop-blur transition-colors hover:border-accent/50">
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-accent bg-accent text-accent-foreground font-bold text-lg shadow-[0_0_20px_oklch(var(--accent)/0.25)]">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{t(step.title)}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {t(step.description)}
                      </p>
                      <div className="mt-4">
                        <p className="text-xs font-medium text-accent uppercase tracking-wider mb-1">
                          {t("You provide:")}
                        </p>
                        <p className="text-sm text-muted-foreground">{t(step.youProvide)}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
