import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { PricingPackages } from "@/components/sections/PricingPackages";
import { PriceEstimator } from "@/components/sections/PriceEstimator";
import { LiveDemo } from "@/components/sections/LiveDemo";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { FAQ } from "@/components/sections/FAQ";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { siteConfig } from "@/data/site";
import { siteOpenGraph } from "@/data/seo";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
  openGraph: {
    ...siteOpenGraph,
    url: siteConfig.url,
    title: "Santhosh K — Freelance Web Designer for Small Businesses",
    description: siteConfig.description,
  },
};

export default function Page() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServiceCards />
      <PricingPackages />
      <PriceEstimator />
      <LiveDemo />
      <ProcessSection />
      <CaseStudies />
      <FAQ />
      <FooterCTA />
    </>
  );
}
