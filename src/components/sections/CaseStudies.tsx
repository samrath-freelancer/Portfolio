import Link from "next/link";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";

const caseStudies = [
  {
    title: "Local Bakery",
    problem: "No online presence, customers couldn't find menu or hours",
    solution: "Simple one-page site with menu, hours, location, and contact form",
    result: "2x online orders in first 30 days",
    image: "/templates/personal-portfolio.svg",
    tech: ["Next.js", "Tailwind", "Vercel"],
  },
  {
    title: "Freelance Photographer",
    problem: "Old site loaded slowly, looked dated on mobile",
    solution: "Redesigned with image optimization and mobile-first layout",
    result: "50% faster load time, more inquiry emails",
    image: "/templates/landing-page.svg",
    tech: ["Next.js", "Framer Motion", "Vercel"],
  },
  {
    title: "Business Consultant",
    problem: "No way to book consultations online",
    solution: "Added Calendly integration and inquiry form",
    result: "3x more booked calls per week",
    image: "/templates/blog-layout.svg",
    tech: ["Next.js", "TypeScript", "Vercel"],
  },
];

export function CaseStudies() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Real <span className="gradient-animated">results</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Case studies from businesses I&apos;ve helped.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <RevealStagger>
            {caseStudies.map((cs) => (
              <div key={cs.title}>
                <article className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-[200px] bg-muted/30 rounded-2xl overflow-hidden mb-6">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80')] bg-cover bg-center opacity-60" />
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    <span className="text-xs font-medium text-accent">{cs.result}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{cs.title}</h3>
                  <div className="space-y-2 mb-6">
                    <p className="text-sm text-muted-foreground"><strong>Problem:</strong> {cs.problem}</p>
                    <p className="text-sm text-muted-foreground"><strong>Solution:</strong> {cs.solution}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cs.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 rounded bg-primary/10 text-primary text-xs border border-primary/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-6">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent"
                    >
                      Discuss this <span className="size-4">→</span>
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
