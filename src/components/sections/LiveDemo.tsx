"use client";

import { useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/shared/LinkButton";

const DEMO_SITES = [
  {
    title: "Bakery Website",
    url: "https://example-bakery.vercel.app",
    category: "Local Business",
  },
  {
    title: "Photographer Portfolio",
    url: "https://example-photo.vercel.app",
    category: "Creator",
  },
  {
    title: "Consulting Site",
    url: "https://example-consult.vercel.app",
    category: "Service Business",
  },
];

export function LiveDemo() {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const deviceClass = device === "desktop" ? "w-full max-w-[900px] h-[600px]" : device === "tablet" ? "w-[768px] h-[1024px]" : "w-[375px] h-[812px]";
  const deviceBorder = device === "desktop" ? "rounded-2xl" : device === "tablet" ? "rounded-3xl" : "rounded-[40px]";

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              See live<span className="gradient-animated"> demos</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Real deployed websites. Toggle between devices to see responsive design in action.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-2">
          <div className="flex flex-col items-center">
            <Reveal>
              <div className="relative group">
                <div
                  className={`relative ${deviceBorder} border border-[var(--border)]/60 bg-black shadow-2xl shadow-black/50 overflow-hidden ${deviceClass}`}
                >
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f7a06d?w=800&q=80')] bg-cover bg-center opacity-80 animate-pulse" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur border border-primary/40 mb-4 flex items-center justify-center mx-auto">
                        <span className="text-xl">🌐</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white">Live Demo</h3>
                      <p className="text-primary/60">Click to visit site</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-2">
                  {[
                    { label: "Desktop", id: "desktop", icon: <Monitor className="size-5" /> },
                    { label: "Tablet", id: "tablet", icon: <Tablet className="size-5" /> },
                    { label: "Mobile", id: "mobile", icon: <Smartphone className="size-5" /> },
                  ].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDevice(d.id as "desktop" | "tablet" | "mobile")}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                        device === d.id
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-[var(--border)] text-muted-foreground hover:border-accent/50"
                      }`}
                    >
                      {d.icon} {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col justify-center">
            <Reveal delay={0.1}>
              <div className="space-y-6">
                {DEMO_SITES.map((demo) => (
                  <div
                    key={demo.title}
                    className="flex items-center justify-between rounded-xl border border-[var(--border)]/60 bg-card/30 p-6 hover:border-accent/40 hover:shadow-lg transition-all duration-300"
                  >
                    <div>
                      <h3 className="font-bold text-foreground">{demo.title}</h3>
                      <p className="text-sm text-muted-foreground">{demo.category}</p>
                    </div>
                    <LinkButton
                      href={demo.url}
                      target="_blank"
                      variant="outline"
                      className="rounded-full px-5 py-2.5 text-sm"
                    >
                      Live demo
                    </LinkButton>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
