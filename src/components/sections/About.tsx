"use client";

import { ArrowUpRight, BookOpen, Code2, Compass, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MagneticLinkButton } from "@/components/shared/MagneticLinkButton";
import { Reveal } from "@/components/shared/Reveal";
import { siteConfig } from "@/data/site";

const thingsIbuild = [
  "Personal portfolios",
  "Landing pages",
  "Small business sites",
  "Blogs",
  "Event pages",
  "One-page sites",
];

export function About() {
  const reduceMotion = useReducedMotion();
  const initials = siteConfig.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-accent">
              <span className="h-px w-6 bg-accent/70" />
              A little about me
            </p>
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
              Thoughtful websites,{" "}
              <span className="gradient-animated">built with care.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              I&apos;m {siteConfig.name}, a student learning web design and taking on small,
              well-scoped projects.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <BentoCard className="p-7 sm:p-9 lg:col-span-7" reduceMotion={!!reduceMotion}>
            <div className="flex h-full flex-col justify-between gap-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  My approach
                </span>
                <p className="mt-5 max-w-2xl text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                  Clear layouts. Fast-loading pages. No unnecessary complexity.
                </p>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                I enjoy turning ideas into straightforward, useful websites. I focus on clean
                design, responsive details, and communicating clearly from the first draft to
                launch.
              </p>
            </div>
          </BentoCard>

          <BentoCard
            className="relative overflow-hidden p-7 sm:p-9 lg:col-span-5"
            reduceMotion={!!reduceMotion}
          >
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-14 size-48 rounded-full border border-accent/20"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-8 size-36 rounded-full border border-accent/15"
            />
            <div className="relative flex h-full items-center gap-5">
              <Avatar className="size-20 shrink-0 border border-accent/40 shadow-[0_0_28px_color-mix(in_oklab,var(--accent)_18%,transparent)] sm:size-24">
                <AvatarImage src="/avatar.svg" alt={siteConfig.name} />
                <AvatarFallback className="text-xl font-bold">{initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xl font-semibold tracking-tight">{siteConfig.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{siteConfig.title}</p>
                <p className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-accent">
                  <span className="size-2 rounded-full bg-accent" />
                  Available for small projects
                </p>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="p-6 sm:p-7 lg:col-span-4" reduceMotion={!!reduceMotion}>
            <div className="flex size-11 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
              <BookOpen className="size-5" aria-hidden="true" />
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Currently learning
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">Web design & development</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Building a stronger foundation in HTML, CSS, and modern web tools through hands-on
              projects.
            </p>
          </BentoCard>

          <BentoCard className="p-6 sm:p-7 lg:col-span-5" reduceMotion={!!reduceMotion}>
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                <Code2 className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  What I can build
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {thingsIbuild.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border)]/70 bg-background/40 px-3 py-1.5 text-xs text-muted-foreground transition-colors group-hover:border-accent/30 group-hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          <BentoCard
            className="flex flex-col justify-between gap-8 p-6 sm:p-7 lg:col-span-3"
            reduceMotion={!!reduceMotion}
          >
            <div>
              <div className="flex size-11 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                <Compass className="size-5" aria-hidden="true" />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Working remotely
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-medium">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                {siteConfig.location}
              </p>
            </div>
            <MagneticLinkButton
              href="/contact"
              size="sm"
              variant="outline"
              className="w-full rounded-full"
            >
              Let&apos;s talk <ArrowUpRight className="ml-1 size-4" />
            </MagneticLinkButton>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  children,
  className,
  reduceMotion,
}: {
  children: ReactNode;
  className: string;
  reduceMotion: boolean;
}) {
  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -5, scale: 1.005 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className={`group relative rounded-3xl border border-[var(--border)]/80 bg-card/55 transition-colors duration-300 hover:border-accent/40 hover:bg-card/80 ${className}`}
    >
      {children}
    </motion.article>
  );
}
