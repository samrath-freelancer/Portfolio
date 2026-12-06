import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const siteOpenGraph = {
  type: "website",
  locale: "en_US",
  siteName: siteConfig.name,
  description: siteConfig.description,
  images: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: `${siteConfig.name} - ${siteConfig.title}`,
    },
  ],
} satisfies NonNullable<Metadata["openGraph"]>;

export function createPageMetadata(path: string, title: string): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();

  return {
    title,
    alternates: { canonical },
    openGraph: {
      ...siteOpenGraph,
      url: canonical,
      title: `${title} | ${siteConfig.name}`,
    },
  };
}
