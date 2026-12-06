"use client";

import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { faq } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function FAQ() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t("Frequently")}<span className="gradient-animated"> {t("asked")}</span>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-4">
          <RevealStagger>
            {faq.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-[var(--border)]/60 bg-card/30 p-5 transition-colors hover:border-accent/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-medium text-foreground">{t(item.q)}</h3>
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-xs text-muted-foreground transition-all duration-200 group-open:border-accent group-open:bg-accent group-open:text-accent-foreground">
                    <span className="transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {t(item.a)}
                </p>
              </details>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
