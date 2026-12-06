import type { MetadataRoute } from "next";
import { templates } from "@/data/templates";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    "/work",
    "/pricing",
    "/process",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/templates",
    ...templates.map((template) => `/templates/${template.slug}`),
    "/blog",
    "/blog/why-small-businesses-dont-need-expensive-websites",
    "/blog/seven-day-website-process",
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
