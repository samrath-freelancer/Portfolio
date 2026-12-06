"use client";

import { useState } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/shared/LinkButton";
import { useLanguage } from "@/components/layout/LanguageProvider";

type Feature = {
  id: string;
  label: string;
  price: number;
};

const PAGES_OPTIONS = [
  { id: "1", label: "1 page", price: 0 },
  { id: "3", label: "3 pages", price: 5000 },
  { id: "5", label: "5 pages", price: 10000 },
  { id: "10", label: "10+ pages", price: 20000 },
];

const FEATURES_OPTIONS: Feature[] = [
  { id: "contact-form", label: "Contact form", price: 2000 },
  { id: "booking", label: "Booking/Calendar", price: 5000 },
  { id: "blog", label: "Blog section", price: 8000 },
  { id: "ecommerce", label: "Online payments", price: 15000 },
  { id: "cms", label: "Content management", price: 10000 },
];

const TIMELINE_OPTIONS = [
  { id: "7", label: "7 days (standard)", price: 0 },
  { id: "3", label: "3 days (rush +₹5,000)", price: 5000 },
];

export function PriceEstimator() {
  const { t } = useLanguage();
  const [pages, setPages] = useState("1");
  const [features, setFeatures] = useState<string[]>([]);
  const [timeline, setTimeline] = useState("7");

  const basePrice = 15000;
  const pagesPrice = PAGES_OPTIONS.find((p) => p.id === pages)?.price || 0;
  const featuresPrice = features.reduce((sum, id) => sum + (FEATURES_OPTIONS.find((f) => f.id === id)?.price || 0), 0);
  const timelinePrice = TIMELINE_OPTIONS.find((t) => t.id === timeline)?.price || 0;
  const total = basePrice + pagesPrice + featuresPrice + timelinePrice;
  const budget =
    total <= 35_000
      ? "₹15k–₹35k"
      : total <= 60_000
        ? "₹35k–₹60k"
        : "₹60k+";
  const selectedFeatures = FEATURES_OPTIONS.filter((feature) =>
    features.includes(feature.id)
  ).map((feature) => t(feature.label));
  const quoteParams = new URLSearchParams({
    source: "estimator",
    tier: "Website estimate",
    budget,
    projectType: "Custom",
    timeline: timeline === "3" ? "3 days (rush)" : "7 days (standard)",
    message: [
      t("Hi, I used the website price estimator and would like to discuss this quote."),
      `${t("Estimated total")}: ₹${total.toLocaleString()}`,
      `${t("Pages")}: ${t(PAGES_OPTIONS.find((page) => page.id === pages)?.label ?? "1 page")}`,
      `${t("Features")}: ${selectedFeatures.length ? selectedFeatures.join(", ") : t("No add-on features")}`,
      `${t("Delivery")}: ${t(TIMELINE_OPTIONS.find((option) => option.id === timeline)?.label ?? "7 days (standard)")}`,
    ].join("\n"),
  });

  const toggleFeature = (id: string) => {
    setFeatures((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  return (
    <section className="py-16 sm:py-20 border-t border-[var(--border)]/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t("Instant price")}<span className="gradient-animated"> {t("estimator")}</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t("Build your package and see the exact price before you talk to me.")}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8">
              <h3 className="text-xl font-bold text-foreground mb-8">{t("Configure your website")}</h3>

              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">{t("Number of pages")}</p>
                  <div className="grid gap-2 grid-cols-3">
                    {PAGES_OPTIONS.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPages(p.id)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          pages === p.id
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-[var(--border)] text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        {t(p.label)} {p.price > 0 ? `+₹${p.price.toLocaleString()}` : ""}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-3">{t("Add features")}</p>
                  <div className="grid gap-3 grid-cols-2">
                    {FEATURES_OPTIONS.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => toggleFeature(f.id)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          features.includes(f.id)
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-[var(--border)] text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        {t(f.label)} {f.price > 0 ? `+₹${f.price.toLocaleString()}` : ""}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-3">{t("Delivery timeline")}</p>
                  <div className="grid gap-2 grid-cols-2">
                    {TIMELINE_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setTimeline(option.id)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          timeline === option.id
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-[var(--border)] text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        {t(option.label)} {option.price > 0 ? `+₹${option.price.toLocaleString()}` : ""}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-3xl border border-accent/60 bg-accent/10 p-8 shadow-[0_0_40px_oklch(var(--accent)/0.2)]">
              <h3 className="text-xl font-bold text-foreground mb-8">{t("Estimated total")}</h3>
              <div className="flex items-baseline justify-between mb-8">
                <span className="text-lg text-muted-foreground">{t("Base website")}</span>
                <span className="text-lg font-bold text-foreground">₹{basePrice.toLocaleString()}</span>
              </div>
              {pagesPrice > 0 && (
                <div className="flex items-baseline justify-between mb-3 text-sm">
                  <span className="text-muted-foreground">{t("Additional pages")}</span>
                  <span className="font-medium">+₹{pagesPrice.toLocaleString()}</span>
                </div>
              )}
              {featuresPrice > 0 && (
                <div className="flex items-baseline justify-between mb-3 text-sm">
                  <span className="text-muted-foreground">{t("Extra features")}</span>
                  <span className="font-medium">+₹{featuresPrice.toLocaleString()}</span>
                </div>
              )}
              {timelinePrice > 0 && (
                <div className="flex items-baseline justify-between mb-8 text-sm">
                  <span className="text-muted-foreground">{t("Rush delivery")}</span>
                  <span className="font-medium">+₹{timelinePrice.toLocaleString()}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-6 border-t border-accent/30">
                <span className="text-2xl font-black text-accent">{t("Total estimate")}</span>
                <span className="text-3xl font-black text-accent">₹{total.toLocaleString()}</span>
              </div>
              <LinkButton
                href={`/contact?${quoteParams.toString()}`}
                className="w-full rounded-xl py-4 iron-glow"
              >
                {t("Continue with this estimate")}
              </LinkButton>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                {t("This is an estimate. Final price confirmed after we discuss your needs.")}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
