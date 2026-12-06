"use client";

import Link from "next/link";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function FooterCTA() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 border-t border-[var(--border)]/60 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-accent/60 bg-accent/5 p-12 sm:p-16 text-center shadow-[0_0_40px_oklch(var(--accent)/0.2)]">
          <h2 className="text-3xl font-bold text-accent tracking-tight sm:text-4xl">
            {t("Ready to get online?")}
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            {t("I build fast, modern websites for small businesses — live in 7 days, fixed price.")}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="rounded-xl bg-accent px-9 py-4 text-accent-foreground font-bold shadow-[0_0_20px_oklch(var(--accent)/0.4)] hover:bg-accent/90 transition-all">
              {t("Get a free quote")}
            </Link>
            <Link href={siteConfig.calLink} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[var(--border)]/60 bg-card px-9 py-4 text-sm font-medium text-foreground hover:border-accent/60 hover:text-accent transition-all">
              {t("Book a 15-min call")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
