"use client";

export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LinkButton } from "@/components/shared/LinkButton";
import { Badge } from "@/components/ui/badge";
import { templates } from "@/data/templates";
import { useLanguage } from "@/components/layout/LanguageProvider";

export default function TemplateDetailPage({ params }: { params: { slug: string } }) {
  const { t } = useLanguage();

  const template = templates.find((t) => t.slug === params.slug);

  if (!template) {
    return (
      <div className="flex flex-col flex-1">
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Template not found
            </h1>
            <Link href="/templates" className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent">
              Browse templates
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1">
      <section className="scroll-mt-24 py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeading
                  eyebrow={t("Template")}
                  title={<>{template.title}</>}
                  description={t(template.description)}
                />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-12 relative h-[500px] rounded-3xl overflow-hidden border border-[var(--border)]/60 bg-card/30 backdrop-blur">
                  <Image
                    src={template.image}
                    alt={`${template.title} template preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 z-10">
                    <Badge variant="secondary" className="px-3 py-1 text-xs">
                      {t("Concept template")}
                    </Badge>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-12 space-y-6">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {t(
                      "A clean, focused template ideal for showcasing your work and contact information. Built with Next.js and Tailwind CSS."
                    )}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)]/60 bg-card/30 px-3 py-1 text-xs text-muted-foreground">
                      Next.js
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)]/60 bg-card/30 px-3 py-1 text-xs text-muted-foreground">
                      Tailwind CSS
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)]/60 bg-card/30 px-3 py-1 text-xs text-muted-foreground">
                      Responsive
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-16 flex flex-col gap-4">
                  <LinkButton
                    href="/contact"
                    className="w-full inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-6 py-4 text-sm font-medium transition-all duration-300 hover:bg-accent hover:text-accent hover:border-accent hover:shadow-lg hover:shadow-accent/10 group-hover:scale-[1.02]"
                  >
                    {t("Use this template")} <span className="ml-2 text-xs">→</span>
                  </LinkButton>
                  <Link
                    href="/templates"
                    className="w-full inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-6 py-4 text-sm font-medium transition-all duration-300 hover:bg-accent hover:text-accent hover:border-accent"
                  >
                    {t("Browse all templates")} <span className="ml-2 text-xs">→</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.4}>
                <div className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8">
                  <h3 className="text-lg font-bold text-foreground mb-6">{t("Details")}</h3>
                  <ul className="space-y-4">
                    <li className="flex justify-between text-sm text-muted-foreground">
                      <span>{t("Type")}</span>
                      <span className="text-foreground">One-page website</span>
                    </li>
                    <li className="flex justify-between text-sm text-muted-foreground">
                      <span>{t("Best for")}</span>
                      <span className="text-foreground">
                        {template.title.toLowerCase()}
                      </span>
                    </li>
                    <li className="flex justify-between text-sm text-muted-foreground">
                      <span>{t("Stack")}</span>
                      <span className="text-foreground">Next.js, Tailwind CSS</span>
                    </li>
                    <li className="flex justify-between text-sm text-muted-foreground">
                      <span>{t("Delivery")}</span>
                      <span className="text-foreground">7 days</span>
                    </li>
                    <li className="flex justify-between text-sm text-muted-foreground">
                      <span>{t("Revisions")}</span>
                      <span className="text-foreground">2 rounds</span>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.5}>
                <div className="mt-8 rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8">
                  <h3 className="text-lg font-bold text-foreground mb-4">{t("What's included")}</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Custom domain setup</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Contact form</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Mobile-responsive design</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Basic SEO setup</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>7-day delivery</span>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
