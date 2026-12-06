"use client";

import { useState } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/shared/LinkButton";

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
  const [pages, setPages] = useState("1");
  const [features, setFeatures] = useState<string[]>([]);
  const [timeline, setTimeline] = useState("7");

  const basePrice = 15000;
  const pagesPrice = PAGES_OPTIONS.find((p) => p.id === pages)?.price || 0;
  const featuresPrice = features.reduce((sum, id) => sum + (FEATURES_OPTIONS.find((f) => f.id === id)?.price || 0), 0);
  const timelinePrice = TIMELINE_OPTIONS.find((t) => t.id === timeline)?.price || 0;
  const total = basePrice + pagesPrice + featuresPrice + timelinePrice;

  const toggleFeature = (id: string) => {
    setFeatures((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  return (
    <section className="py-24 sm:py-32 border-t border-[var(--border)]/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Instant price<span className="gradient-animated"> estimator</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Build your package and see the exact price before you talk to me.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8">
              <h3 className="text-xl font-bold text-foreground mb-8">Configure your website</h3>

              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Number of pages</p>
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
                        {p.label} {p.price > 0 ? `+₹${p.price.toLocaleString()}` : ""}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Add features</p>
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
                        {f.label} {f.price > 0 ? `+₹${f.price.toLocaleString()}` : ""}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Delivery timeline</p>
                  <div className="grid gap-2 grid-cols-2">
                    {TIMELINE_OPTIONS.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTimeline(t.id)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          timeline === t.id
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-[var(--border)] text-muted-foreground hover:border-accent/50"
                        }`}
                      >
                        {t.label} {t.price > 0 ? `+₹${t.price.toLocaleString()}` : ""}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-3xl border border-accent/60 bg-accent/10 p-8 shadow-[0_0_40px_oklch(var(--accent)/0.2)]">
              <h3 className="text-xl font-bold text-foreground mb-8">Estimated total</h3>
              <div className="flex items-baseline justify-between mb-8">
                <span className="text-lg text-muted-foreground">Base website</span>
                <span className="text-lg font-bold text-foreground">₹{basePrice.toLocaleString()}</span>
              </div>
              {pagesPrice > 0 && (
                <div className="flex items-baseline justify-between mb-3 text-sm">
                  <span className="text-muted-foreground">Additional pages</span>
                  <span className="font-medium">+₹{pagesPrice.toLocaleString()}</span>
                </div>
              )}
              {featuresPrice > 0 && (
                <div className="flex items-baseline justify-between mb-3 text-sm">
                  <span className="text-muted-foreground">Extra features</span>
                  <span className="font-medium">+₹{featuresPrice.toLocaleString()}</span>
                </div>
              )}
              {timelinePrice > 0 && (
                <div className="flex items-baseline justify-between mb-8 text-sm">
                  <span className="text-muted-foreground">Rush delivery</span>
                  <span className="font-medium">+₹{timelinePrice.toLocaleString()}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-6 border-t border-accent/30">
                <span className="text-2xl font-black text-accent">Total estimate</span>
                <span className="text-3xl font-black text-accent">₹{total.toLocaleString()}</span>
              </div>
              <LinkButton
                href="/contact"
                className="w-full rounded-xl py-4 iron-glow"
              >
                Get this quote
              </LinkButton>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                This is an estimate. Final price confirmed after we discuss your needs.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
