"use client";

import { Reveal } from "@/components/shared/Reveal";
import { stack } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function TrustStrip() {
  const { t } = useLanguage();

  return (
    <section aria-label="Technology used to build this portfolio" className="border-y border-[var(--border)]/60 bg-background/50 py-8 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-center gap-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{t("Technology behind this site")}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-accent"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
