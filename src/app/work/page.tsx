"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { RevealStagger } from "@/components/shared/Reveal";
import Link from "next/link";
import Image from "next/image";
import { TiltCard } from "@/components/shared/TiltCard";
import { useLanguage } from "@/components/layout/LanguageProvider";

export default function WorkPage() {
  const { t } = useLanguage();

  const concepts = [
    {
      title: "Local business",
      category: "Illustrative concept",
      description: "A clear, mobile-first page for services, hours, location, and enquiries.",
      image: "/templates/local-business.svg",
    },
    {
      title: "Creative portfolio",
      category: "Illustrative concept",
      description: "A visual portfolio concept focused on work samples and a direct contact path.",
      image: "/templates/personal-portfolio.svg",
    },
    {
      title: "Service landing page",
      category: "Illustrative concept",
      description: "A focused landing page concept with a simple story and clear call to action.",
      image: "/templates/landing-page.svg",
    },
  ];

  return (
    <>
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <Reveal>
              <SectionHeading
                headingLevel={1}
                eyebrow={t("Concept demos")}
                title={t("Website design explorations")}
                description={t("Illustrative concepts to show layout and interaction ideas. These are not client projects or live business websites.")}
              />
            </Reveal>
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
            <RevealStagger className="grid gap-6 md:grid-cols-3" variant="scaleIn">
              {concepts.map((project) => (
                <TiltCard
                  key={project.title}
                  className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur transition-all duration-500 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10"
                >
                  <div className="relative h-[260px] bg-muted/30">
                    <Image src={project.image} alt={`${project.title} concept preview`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-medium text-muted-foreground">{t(project.category)}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4">{t(project.title)}</h3>
                    <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{t(project.description)}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <Link
                        href="/templates"
                        className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent"
                      >
                        {t("Explore templates")} <span className="size-4">→</span>
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </RevealStagger>
          </div>
        </section>
    </>
  );
}
