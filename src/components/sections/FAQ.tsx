"use client";

import { useState } from "react";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { faq } from "@/data/site";

export function FAQ() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Frequently<span className="gradient-animated"> asked</span>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-4">
          <RevealStagger>
            {faq.map((item) => {
              const isOpen = open === item.q;
              return (
                <div
                  key={item.q}
                  onClick={() => setOpen(isOpen ? null : item.q)}
                  className="rounded-xl border border-[var(--border)]/60 bg-card/30 p-5 hover:border-accent/40 transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-medium text-foreground">{item.q}</h3>
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs transition-all duration-200 ${
                        isOpen
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-[var(--border)] text-muted-foreground"
                      }`}
                    >
                      {isOpen ? "✕" : "+"}
                    </span>
                  </div>
                  {isOpen && (
                    <div className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
