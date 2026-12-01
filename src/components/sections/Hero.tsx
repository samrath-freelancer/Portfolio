"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, LayoutTemplate, Sparkles } from "lucide-react";
import { MagneticLinkButton } from "@/components/shared/MagneticLinkButton";
import { LinkButton } from "@/components/shared/LinkButton";
import { Reveal } from "@/components/shared/Reveal";
import { siteConfig } from "@/data/site";

export function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const initials = siteConfig.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0
          ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
          : 0;
      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <div
        className="fixed left-0 top-0 z-[60] h-1 bg-gradient-to-r from-primary via-accent to-primary"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-label="Page reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-3 rounded-full border border-accent/25 bg-accent/5 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {siteConfig.availability}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              id="hero-heading"
              className="mt-8 max-w-4xl text-5xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl md:text-7xl xl:text-8xl"
            >
              Clean websites,
              <br />
              <span className="gradient-animated">built for your next idea.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {siteConfig.description}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticLinkButton
                href="/contact"
                size="lg"
                className="rounded-full px-7 py-4 iron-glow"
              >
                Start a project <ArrowRight className="ml-2 size-4" />
              </MagneticLinkButton>
              <LinkButton
                href="/templates"
                size="lg"
                variant="outline"
                className="rounded-full border-accent/25 px-7 py-4"
              >
                Explore templates
              </LinkButton>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--border)]/70 pt-5 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <LayoutTemplate className="size-4 text-accent" aria-hidden="true" />
                Small, focused builds
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14} className="lg:col-span-5">
          <aside
            aria-label="Abstract web design interface illustration"
            className="relative mx-auto w-full max-w-[28rem]"
          >
            <div className="hud-grid relative overflow-hidden rounded-[2rem] border border-accent/25 bg-card/55 p-5 shadow-[0_30px_120px_-50px_color-mix(in_oklab,var(--accent)_35%,transparent)] backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-[var(--border)]/70 pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
                  Visual system
                </span>
                <span>01 / 04</span>
              </div>

              <div className="relative grid min-h-[18rem] place-items-center sm:min-h-[21rem]">
                <div aria-hidden="true" className="orbit-ring orbit-ring--outer" />
                <div aria-hidden="true" className="orbit-ring orbit-ring--inner" />
                <div aria-hidden="true" className="orbit-ring orbit-ring--dashed" />
                <div aria-hidden="true" className="absolute h-px w-[82%] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                <div aria-hidden="true" className="absolute h-[82%] w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent" />

                <div className="relative grid size-28 place-items-center rounded-full border border-accent/60 bg-background/80 shadow-[0_0_70px_color-mix(in_oklab,var(--accent)_22%,transparent)] sm:size-32">
                  <div className="absolute inset-2 rounded-full border border-accent/20" />
                  <span className="font-mono text-3xl font-semibold tracking-widest text-accent">
                    {initials}
                  </span>
                  <span className="absolute -right-1 top-1/2 size-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
                </div>

                <div className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground [writing-mode:vertical-rl]">
                  Design / Build / Launch
                </div>
                <div className="absolute bottom-4 right-2 font-mono text-[10px] text-accent">
                  {siteConfig.name}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)]/70 pt-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Current focus
                  </p>
                  <p className="mt-1 text-sm font-medium">Useful, uncomplicated websites</p>
                </div>
                <span className="grid size-10 place-items-center rounded-full border border-accent/25 text-accent">
                  <ArrowDown className="size-4" aria-hidden="true" />
                </span>
              </div>

              <div aria-hidden="true" className="hud-scanline absolute inset-x-0 top-0" />
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
