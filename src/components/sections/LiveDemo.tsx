"use client";

import { useState } from "react";
import { ArrowUpRight, Monitor, Smartphone, Tablet } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/shared/LinkButton";
import { TiltCard } from "@/components/shared/TiltCard";
import { useLanguage } from "@/components/layout/LanguageProvider";

const DEMO_SITES = [
  {
    title: "Local business",
    url: "/templates",
    category: "Concept",
  },
  {
    title: "Creative portfolio",
    url: "/templates",
    category: "Concept",
  },
  {
    title: "Service landing page",
    url: "/templates",
    category: "Concept",
  },
];

export function LiveDemo() {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const { t } = useLanguage();

  const deviceClass =
    device === "desktop"
      ? "aspect-[16/10] w-full"
      : device === "tablet"
        ? "aspect-[4/5] w-[72%]"
        : "aspect-[9/16] w-[46%]";
  const devices = [
    { label: "Desktop", id: "desktop" as const, icon: <Monitor className="size-4" /> },
    { label: "Tablet", id: "tablet" as const, icon: <Tablet className="size-4" /> },
    { label: "Mobile", id: "mobile" as const, icon: <Smartphone className="size-4" /> },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-8 text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t("Explore")}<span className="gradient-animated"> {t("concepts")}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {t("Choose a device to preview illustrative website layouts. These are not live client websites.")}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)]/60 bg-card/60 p-1 backdrop-blur">
              {devices.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setDevice(item.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    device === item.id
                      ? "bg-accent text-accent-foreground shadow-lg"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.icon} {t(item.label)}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid gap-6 md:grid-cols-3">
            {DEMO_SITES.map((demo, index) => (
              <TiltCard
                key={demo.title}
                className="group overflow-hidden rounded-3xl border border-[var(--border)]/60 bg-card/40 backdrop-blur transition-all duration-300 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10"
              >
                <div className="flex h-[300px] items-center justify-center border-b border-[var(--border)]/50 bg-[linear-gradient(145deg,var(--muted),var(--background))] p-5">
                  <div className={`overflow-hidden rounded-lg border border-[var(--border)] bg-background shadow-2xl transition-all duration-500 ${deviceClass}`}>
                    <div className="flex h-7 items-center gap-1.5 border-b border-[var(--border)]/60 px-3">
                      <span className="size-1.5 rounded-full bg-red-400" />
                      <span className="size-1.5 rounded-full bg-amber-400" />
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="p-4">
                      <div className="mb-3 h-2 w-16 rounded-full bg-accent/70" />
                      <div className="mb-4 h-7 w-3/4 rounded-md bg-foreground/90" />
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-20 rounded-md bg-primary/20" />
                        <div className="grid gap-2">
                          <div className="rounded-md bg-muted" />
                          <div className="rounded-md bg-accent/30" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-accent">0{index + 1} · {t(demo.category)}</p>
                    <h3 className="mt-1 font-bold text-foreground">{t(demo.title)}</h3>
                  </div>
                  <LinkButton
                    href={demo.url}
                    variant="outline"
                    size="icon"
                    aria-label={`Explore ${demo.title} concept`}
                    className="rounded-full"
                  >
                    <ArrowUpRight className="size-4" />
                  </LinkButton>
                </div>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
