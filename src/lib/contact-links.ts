import { packages } from "@/data/site";
import type { Language } from "@/data/translations";
import { translate } from "@/data/translations";

export function getPackageContactHref(
  pkg: (typeof packages)[number],
  language: Language = "en"
) {
  const price = Number(pkg.price.replace(/[^\d]/g, ""));
  const budget =
    pkg.price.includes("+") || price > 60_000
      ? "₹60k+"
      : price <= 35_000
      ? "₹15k–₹35k"
      : price <= 60_000
        ? "₹35k–₹60k"
        : "₹60k+";
  const timeline = pkg.includes.some((item) => item.includes("14-day"))
    ? "Flexible"
    : "7 days (standard)";
  const params = new URLSearchParams({
    source: "package",
    tier: pkg.name,
    budget,
    projectType: "Custom",
    timeline,
    message: `${translate(language, "Hi, I'm interested in the")} ${translate(language, pkg.name)} ${translate(language, "package")} (${pkg.price}).\n\n${translate(language, "Features")}:\n${pkg.includes.map((item) => `- ${translate(language, item)}`).join("\n")}`,
  });

  return `/contact?${params.toString()}`;
}
