"use client";

import { Calendar, Clock, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

export function BookingWidget() {
  const { t } = useLanguage();

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              {t("Book a free 15-minute call")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {t("Not sure what you need? Let's chat about your project and I'll give you honest advice.")}
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Calendar className="size-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">{t("When it works for you")}</p>
                  <p className="text-sm text-muted-foreground">{t("Pick any available slot on my calendar")}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="size-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">{t("15 minutes")}</p>
                  <p className="text-sm text-muted-foreground">{t("Quick chat, no pressure to buy")}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="size-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">{t("Video or WhatsApp call")}</p>
                  <p className="text-sm text-muted-foreground">{t("Your choice — video call or WhatsApp")}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Calendar className="size-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t("Book now")}</p>
                <p className="font-bold text-foreground">{t("Calendly booking")}</p>
              </div>
            </div>
            <div className="aspect-video w-full rounded-2xl border border-[var(--border)]/40 bg-muted/30 flex items-center justify-center">
              <iframe
                className="w-full h-full"
                src={`${siteConfig.calLink}?embed=true`}
                title="Calendly booking widget"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
