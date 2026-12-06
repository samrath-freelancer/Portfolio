"use client";

import Link from "next/link";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { services } from "@/data/site";
import { Building2, Layout, RotateCcw } from "lucide-react";
import { TiltCard } from "@/components/shared/TiltCard";
import { useLanguage } from "@/components/layout/LanguageProvider";

const ServiceIcons: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-6 h-6" />,
  Layout: <Layout className="w-6 h-6" />,
  RotateCcw: <RotateCcw className="w-6 h-6" />,
};

export function ServiceCards() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-5xl font-bold tracking-tight sm:text-6xl">
              {t("Services")} <span className="gradient-animated">{t("I offer")}</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t("From simple landing pages to full business websites — everything you need to get online.")}
            </p>
          </div>
        </Reveal>

        <RevealStagger className="grid gap-6 md:grid-cols-3" variant="scaleIn">
            {services.map((svc) => (
              <TiltCard key={svc.title} className="h-full">
                <article className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 h-full flex flex-col group">
                  <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                    <span>{ServiceIcons[svc.icon]}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">{t(svc.title)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1">
                    {t(svc.description)}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-accent transition-colors">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover:bg-accent" />
                        {t(f)}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent group-hover:scale-[1.02]"
                  >
                    {t("Get started")} <span className="size-4">→</span>
                  </Link>
                </article>
              </TiltCard>
            ))}
        </RevealStagger>
      </div>
    </section>
  );
}
