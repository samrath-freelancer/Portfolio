export type Template = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export const templates: Template[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    description: "A simple one-page portfolio to show your work and contact info.",
    image: "/templates/personal-portfolio.svg",
  },
  {
    slug: "landing-page",
    title: "Landing Page",
    description: "Clean landing page for a small product or service launch.",
    image: "/templates/landing-page.svg",
  },
  {
    slug: "blog-layout",
    title: "Blog Layout",
    description: "Minimal blog layout focused on readable articles.",
    image: "/templates/blog-layout.svg",
  },
  {
    slug: "local-business",
    title: "Local Business",
    description: "Simple site for a local shop or service with hours and contact.",
    image: "/templates/local-business.svg",
  },
];