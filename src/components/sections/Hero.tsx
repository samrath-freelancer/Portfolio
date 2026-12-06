"use client";

import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/shared/LinkButton";
import { Reveal } from "@/components/shared/Reveal";
import { BackgroundBlobs } from "@/components/shared/BackgroundBlobs";
import { siteConfig, stats } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      <BackgroundBlobs />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-24 pb-32 flex flex-col items-center justify-center text-center">
        <Reveal>
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)]/30 bg-primary/10 px-5 py-2 text-sm font-medium text-accent tracking-wide uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-80" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {siteConfig.availability}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="mt-8 max-w-[900px] text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl gradient-animated leading-[1]">
            {siteConfig.tagline}
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
            {siteConfig.description}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
            <LinkButton
              href="/contact"
              size="lg"
              className="rounded-full px-8 py-4 iron-glow"
            >
              Get a free quote <ArrowRight className="ml-2 size-5" />
            </LinkButton>
            <LinkButton
              href="/work"
              size="lg"
              variant="outline"
              className="rounded-full px-8 py-4 iron-border"
            >
              See live demos
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-[var(--border)]/30 pt-10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-black text-foreground">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
