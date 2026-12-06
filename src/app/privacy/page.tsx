"use client";

import { siteConfig } from "@/data/site";
import { useLanguage } from "@/components/layout/LanguageProvider";

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <>
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-8">
              {t("Privacy Policy")}
            </h1>
            <div className="space-y-6 text-muted-foreground">
              <p>{t("This notice describes how information submitted through this website is handled.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Information We Collect")}</h2>
              <p>{t("The contact form asks for your name, email, and project details. When email delivery is enabled, these details are sent to Resend for delivery to the portfolio owner. This website does not store submissions.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("How We Use Your Information")}</h2>
              <p>{t("If you contact us directly by email, your details are used to reply to your enquiry and discuss web design services.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Third-Party Services")}</h2>
              <p>{t("The booking section embeds Calendly. If you use it, Calendly's privacy policy applies to information you provide there.")}</p>
              <h2 className="text-xl font-bold text-foreground">{t("Contact Us")}</h2>
              <p>{t("Questions? Email us at")} {siteConfig.email}</p>
            </div>
          </div>
        </section>
    </>
  );
}
