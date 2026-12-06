"use client";

import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/shared/LinkButton";
import { Reveal } from "@/components/shared/Reveal";
import { BackgroundBlobs } from "@/components/shared/BackgroundBlobs";
import { siteConfig, stats } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden flex items-start">
      <BackgroundBlobs />

      {/* Abstract accent shape top-right */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/10 blur-[200px] -translate-y-1/3" />

      <div className="mx-auto w-full max-w-7xl px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20">
        {/* Offset badge */}
        <Reveal>
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)]/30 bg-primary/10 px-5 py-2 text-sm font-medium text-accent tracking-wide uppercase shadow-[0_0_15px_oklch(var(--accent)/0.2)]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-80" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {t(siteConfig.availability)}
          </div>
        </Reveal>

        <Reveal delay={0.08} variant="slideLeft">
          <div className="mt-6 max-w-[800px]">
            <h1 className="text-6xl font-black tracking-tight sm:text-7xl lg:text-8xl gradient-animated leading-[0.95]">
              {siteConfig.name.split(" ")[0]} —{" "}
              <span className="text-current opacity-90">
                {siteConfig.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>
            <h2 className="mt-4 text-2xl font-semibold text-accent tracking-wide uppercase lg:text-3xl">
              {t(siteConfig.title)}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-[520px] text-lg text-muted-foreground sm:text-xl leading-relaxed">
            {t(siteConfig.description)}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap gap-5">
            <LinkButton
              href="/contact"
              size="lg"
              className="rounded-full px-9 py-4 iron-glow text-base font-bold shadow-[0_0_20px_oklch(var(--accent)/0.3)]"
            >
              {t("Get a free quote")} <ArrowRight className="ml-2.5 size-5" />
            </LinkButton>
            <LinkButton
              href="/work"
              size="lg"
              variant="outline"
              className="rounded-full px-9 py-4 iron-border text-base font-bold"
            >
              {t("See live demos")}
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--border)]/30 pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-black text-foreground">{s.value}</p>
                <p className="mt-2 text-xs font-bold text-accent tracking-wider uppercase">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
