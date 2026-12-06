"use client";

import { Reveal } from "@/components/shared/Reveal";
import { useLanguage } from "@/components/layout/LanguageProvider";

const chapters = [
  {
    number: "01",
    title: "Problem",
    heading: "Make the essentials easy to find",
    description:
      "Illustrative brief: a neighborhood bakery needs customers to find its menu, opening hours, location, and contact details quickly on a phone.",
  },
  {
    number: "02",
    title: "Research",
    heading: "Prioritize real visitor questions",
    description:
      "The concept focuses on the information a first-time visitor is most likely to need, instead of adding features before the goal is clear.",
  },
  {
    number: "03",
    title: "Design",
    heading: "Put the next step in view",
    description:
      "A clear page hierarchy, readable type, accessible contrast, and a visible contact action shape the mobile-first layout.",
  },
  {
    number: "04",
    title: "Build",
    heading: "Keep the experience quick and responsive",
    description:
      "The demo uses a reusable page structure, responsive styling, and lightweight interactions. It is a design exercise, not a deployed client project.",
  },
  {
    number: "05",
    title: "Outcome",
    heading: "A useful concept without invented metrics",
    description:
      "The result is a launch-ready visual direction to discuss. No client, sales, conversion, or performance results are claimed for this concept.",
  },
];

export function CaseStudies() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {t("Illustrative concept · not client work")}
            </p>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t("From brief to")} <span className="gradient-animated">{t("website concept")}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {t("A walkthrough of the decisions behind a sample local-business website.")}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-3xl border border-accent/30 bg-accent/5 p-7">
              <p className="text-sm font-semibold text-accent">{t("The brief")}</p>
              <p className="mt-4 text-2xl font-bold leading-snug">
                {t("Help local customers decide, then make it easy to get in touch.")}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t("This is a fictional example used to show the design process. It does not represent a client engagement or measured business result.")}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Mobile first", "Clear content", "Simple contact"].map((item) => (
                <span key={item} className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-muted-foreground">
                  {t(item)}
                </span>
              ))}
            </div>
          </aside>

          <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-accent/25">
            {chapters.map((chapter, index) => (
              <Reveal key={chapter.number} delay={index * 0.04} variant={index % 2 ? "slideLeft" : "fadeUp"}>
                <article className="relative rounded-2xl border border-[var(--border)]/60 bg-card/40 p-6 pl-16 backdrop-blur sm:p-8 sm:pl-20">
                  <span className="absolute left-3 top-6 z-10 flex size-9 items-center justify-center rounded-full border border-accent/50 bg-background text-xs font-bold text-accent">
                    {chapter.number}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{t(chapter.title)}</p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{t(chapter.heading)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(chapter.description)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
