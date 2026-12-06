"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { packages } from "@/data/site";
import { PricingInfoTooltip } from "@/components/shared/PricingInfoTooltip";
import { getPackageContactHref } from "@/lib/contact-links";
import { useLanguage } from "@/components/layout/LanguageProvider";

export default function PricingPage() {
  const { t, language } = useLanguage();

  return (
    <>
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <Reveal>
              <SectionHeading
                headingLevel={1}
                eyebrow={t("Pricing")}
                title={t("Simple, fixed pricing")}
                description={t("No hidden costs. Everything included.")}
              />
            </Reveal>
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
            <RevealStagger className="grid gap-6 md:grid-cols-3">
              {packages.map((pkg) => (
                <div key={pkg.name}>
                  <article className={`rounded-3xl border p-8 transition-all duration-300 h-full flex flex-col ${
                    pkg.featured
                      ? "border-accent bg-accent/5 shadow-[0_0_40px_oklch(var(--accent)/0.2)]"
                      : "border-[var(--border)]/60 bg-card/30 backdrop-blur hover:border-accent/40 hover:shadow-xl"
                  }`}>
                    {pkg.featured && (
                      <div className="mb-4 flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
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
                      className={`flex w-full items-center justify-center rounded-xl py-3 text-sm font-medium transition-all duration-300 ${pkg.featured ? "bg-accent text-accent-foreground border-accent hover:bg-accent/90" : "border border-[var(--border)] text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent"}`}
                    >
                      {t(pkg.cta)}
                    </Link>
                  </article>
                </div>
              ))}
            </RevealStagger>
          </div>
        </section>
    </>
  );
}
