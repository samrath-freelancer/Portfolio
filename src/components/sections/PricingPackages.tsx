"use client";

import Link from "next/link";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { packages } from "@/data/site";
import { TiltCard } from "@/components/shared/TiltCard";
import { PricingInfoTooltip } from "@/components/shared/PricingInfoTooltip";
import { getPackageContactHref } from "@/lib/contact-links";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function PricingPackages() {
  const { t, language } = useLanguage();

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-5xl font-bold tracking-tight sm:text-6xl">
              {t("Simple, fixed")}<span className="gradient-animated"> {t("pricing")}</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t("No hidden costs. Everything included. Choose what fits your business.")}
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <RevealStagger className="grid gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <TiltCard key={pkg.name} className="h-full">
                <article className={`relative h-full rounded-3xl border p-7 transition-all duration-300 flex flex-col ${
                  pkg.featured
                    ? "border-accent/70 bg-accent/[0.07] shadow-[0_18px_60px_oklch(var(--accent)/0.16)] md:-translate-y-3"
                    : "border-[var(--border)]/60 bg-card/50 backdrop-blur hover:-translate-y-2 hover:border-accent/40 hover:shadow-xl"
                }`}>
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      {t("Most Popular")}
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-foreground mb-4">{t(pkg.name)}</h3>
                  <div className="mb-6">
                    <span className="text-5xl font-black text-foreground">{pkg.price}</span>
                    <span className="text-sm text-muted-foreground">{pkg.pricePeriod}</span>
                    <PricingInfoTooltip />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1">
                    {t(pkg.description)}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {t(item)}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={getPackageContactHref(pkg, language)}
                    className={`flex w-full items-center justify-center rounded-xl border py-3 text-sm font-medium transition-all duration-300 ${pkg.featured ? "bg-accent text-accent-foreground border-accent hover:bg-accent/90" : "border-[var(--border)] text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent"}`}
                  >
                    {t(pkg.cta)}
                  </Link>
                </article>
              </TiltCard>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
