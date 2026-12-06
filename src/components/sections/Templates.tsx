"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LinkButton } from "@/components/shared/LinkButton";
import { Badge } from "@/components/ui/badge";
import { templates } from "@/data/templates";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function Templates() {
  const { t } = useLanguage();

  return (
    <section id="templates" className="scroll-mt-24 py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[160px] translate-y-1/3" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            headingLevel={1}
            eyebrow={t("Templates")}
            title={<>{t("Website")} <span className="gradient-animated">{t("templates")}</span></>}
            description={t("Simple, clean website templates I can build for you. Image + text focused — fast and focused.")}
          />
        </Reveal>

        <div className="mt-24">
          <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-6">
            <div className="md:col-span-2 lg:col-span-3 row-span-2">
              <article className="group relative rounded-3xl overflow-hidden border border-[var(--border)]/60 bg-card/30 backdrop-blur transition-all duration-700 hover:border-accent/60 hover:bg-card/50 hover:shadow-2xl hover:shadow-accent/10 h-full flex flex-col">
                <div className="relative h-[500px] bg-muted/30 gradient-border flex items-center justify-center overflow-hidden">
                  <Image
                    src={templates[0].image}
                    alt={t(templates[0].title)}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 z-10">
                    <Badge variant="secondary" className="px-3 py-1 text-xs">{t("Featured")}</Badge>
                    <span className="text-xs font-medium text-muted-foreground">{t("Personal Portfolio")}</span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-3xl font-bold text-foreground tracking-tight mb-4">{t(templates[0].title)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1">{t(templates[0].description)}</p>
                  <div className="flex flex-col gap-3">
                    <LinkButton
                      href={`/templates/${templates[0].slug}`}
                      className="w-full inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-6 py-4 text-sm font-medium transition-all duration-300 hover:bg-accent hover:text-accent hover:border-accent hover:shadow-lg hover:shadow-accent/10 group-hover:scale-[1.02]"
                    >
                      {t("View demo")} <span className="ml-2 text-xs">→</span>
                    </LinkButton>
                    <LinkButton
                      href="/contact"
                      className="w-full inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-6 py-4 text-sm font-medium transition-all duration-300 hover:bg-accent hover:text-accent hover:border-accent hover:shadow-lg hover:shadow-accent/10 group-hover:scale-[1.02]"
                    >
                      {t("Use this template")} <span className="ml-2 text-xs">→</span>
                    </LinkButton>
                  </div>
                </div>
              </article>
            </div>

            {templates.slice(1).map((template, i) => {
              const colSpan = i === 1 ? "row-span-2" : "";
              const heightClass = i === 1 ? "h-[400px]" : "h-[300px]";
              const mdColSpan = "md:col-span-2";
              const lgColSpan = "lg:col-span-3";
              return (
                <div key={template.slug} className={`${mdColSpan} ${lgColSpan} ${colSpan}`}>
                  <article className="group relative rounded-3xl overflow-hidden border border-[var(--border)]/60 bg-card/30 backdrop-blur transition-all duration-700 hover:border-accent/60 hover:bg-card/50 hover:shadow-2xl hover:shadow-accent/10 h-full flex flex-col">
                    <div className={`relative ${heightClass} bg-muted/30 gradient-border overflow-hidden`}>
                      <Image
                        src={template.image}
                        alt={t(template.title)}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold text-foreground tracking-tight mb-3">{t(template.title)}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{t(template.description)}</p>
                      <div className="flex flex-col gap-3">
                        <Link
                          href={`/templates/${template.slug}`}
                          className="inline-flex items-center justify-center w-full rounded-xl border border-[var(--border)] px-4 py-3 text-xs font-medium transition-all duration-300 hover:bg-accent hover:text-accent hover:border-accent"
                        >
                          {t("View demo")} <span className="ml-1 text-[10px]">→</span>
                        </Link>
                        <LinkButton
                          href="/contact"
                          className="inline-flex items-center justify-center w-full rounded-xl border border-[var(--border)] px-4 py-3 text-xs font-medium transition-all duration-300 hover:bg-accent hover:text-accent hover:border-accent"
                        >
                          {t("Use this template")} <span className="ml-1 text-[10px]">→</span>
                        </LinkButton>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-24 text-center">
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              {t("Don't see what you need? Tell me about your idea and I'll build something custom for you.")}
            </p>
            <LinkButton href="/contact" size="lg" className="rounded-full px-8 py-4 iron-glow">
              {t("Start a project")}
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
