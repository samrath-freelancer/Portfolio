"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { useLanguage } from "@/components/layout/LanguageProvider";

const posts = [
  {
    slug: "why-small-businesses-dont-need-expensive-websites",
    title: "Why a small business may not need an expensive website",
    description: "Start with the pages and features that help customers take the next step.",
    label: "Scope & pricing",
  },
  {
    slug: "seven-day-website-process",
    title: "A practical seven-day website process",
    description: "A sample sequence for planning, designing, building, and launching a small website.",
    label: "Process",
  },
];

export default function BlogPage() {
  const { t } = useLanguage();

  return (
    <section className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <SectionHeading
              headingLevel={1}
              eyebrow={t("Notes")}
              title={<>{t("Ideas for")} <span className="gradient-animated">{t("better websites")}</span></>}
              description={t("Practical notes on website scope, process, and making useful choices for a small business.")}
            />
          </div>
        </Reveal>
        <RevealStagger className="mt-14 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="flex h-full flex-col rounded-3xl border border-[var(--border)]/60 bg-card/30 p-7 transition-colors hover:border-accent/50"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">{t(post.label)}</p>
              <h2 className="mt-4 text-2xl font-bold tracking-tight">{t(post.title)}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t(post.description)}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                {t("Read article")} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
