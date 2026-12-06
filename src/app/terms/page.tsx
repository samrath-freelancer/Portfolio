
"use client";

import { useLanguage } from "@/components/layout/LanguageProvider";

export default function TermsPage() {
  const { t } = useLanguage();

  return (
    <>
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-8">
              {t("Terms of Service")}
            </h1>
            <div className="space-y-6 text-muted-foreground">
              <p>{t("By contacting Santhosh K for web design services, you agree to the following terms.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Scope of Work")}</h2>
              <p>{t("We deliver websites as described in our packages: Starter, Business, or Custom.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Delivery Time")}</h2>
              <p>{t("Standard websites are delivered within 7 days. Rush delivery is available for an additional fee.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Revisions")}</h2>
              <p>{t("Starter includes 1 round of revisions. Business includes 2 rounds. Custom includes unlimited revisions during build.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Ownership")}</h2>
              <p>{t("Once paid in full, you own the website design, code, and content.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Payments")}</h2>
              <p>{t("50% deposit is required to start work. Remaining 50% is due before launch.")}</p>
            </div>
          </div>
        </section>
    </>
  );
}
