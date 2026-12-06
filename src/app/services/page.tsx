"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { RevealStagger } from "@/components/shared/Reveal";
import { services } from "@/data/site";
import { packages } from "@/data/site";
import { getPackageContactHref } from "@/lib/contact-links";
import { useLanguage } from "@/components/layout/LanguageProvider";

export default function ServicesPage() {
  const { t, language } = useLanguage();

  return (
    <>
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <Reveal>
              <SectionHeading
                headingLevel={1}
                eyebrow={t("Services")}
                title={t("Choose the right fit")}
                description={t("Simple, fixed-price packages for small businesses and creators.")}
              />
            </Reveal>
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
            <RevealStagger className="grid gap-6 md:grid-cols-3">
              {packages.map((pkg) => (
                <div key={pkg.name}>
                  <article className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8 transition-all duration-300 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 h-full flex flex-col">
                    <div className="mb-6 flex items-center gap-2 rounded-full border border-[var(--border)]/40 bg-primary/10 px-3 py-1 text-xs font-medium text-accent">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      {pkg.featured ? t("Most Popular") : ""}
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">{t(pkg.name)}</h3>
                    <div className="mb-6">
                      <span className="text-4xl font-black text-foreground">{pkg.price}</span>
                      <span className="text-sm text-muted-foreground">{pkg.pricePeriod}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-8">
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
                      className={`w-full rounded-xl border py-3 text-sm font-medium transition-all duration-300 ${pkg.featured ? "bg-accent text-accent-foreground border-accent hover:bg-accent/90" : "border-[var(--border)] text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent"}`}
                    >
                      {t(pkg.cta)}
                    </Link>
                  </article>
                </div>
              ))}
            </RevealStagger>
          </div>

          <div className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
            <RevealStagger className="grid gap-6 md:grid-cols-3">
              {services.map((svc) => (
                <div key={svc.title}>
                  <article className="rounded-2xl border border-[var(--border)]/60 bg-card/30 p-6 hover:border-accent/40 transition-all duration-300">
                    <h3 className="text-xl font-bold text-foreground mb-3">{t(svc.title)}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">{t(svc.description)}</p>
                    <ul className="space-y-2">
                      {svc.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {t(f)}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              ))}
            </RevealStagger>
          </div>
        </section>
    </>
  );
}
