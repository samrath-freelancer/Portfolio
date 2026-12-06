import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { RevealStagger } from "@/components/shared/Reveal";
import Link from "next/link";

export default function WorkPage() {
  const work = [
    {
      title: "Bakery Website",
      category: "Local Business",
      result: "2x online orders in 30 days",
      image: "/templates/personal-portfolio.svg",
      liveUrl: "https://example-bakery.vercel.app",
      tech: ["Next.js", "Tailwind", "Vercel"],
    },
    {
      title: "Photographer Portfolio",
      category: "Creator",
      result: "50% faster load time",
      image: "/templates/landing-page.svg",
      liveUrl: "https://example-photo.vercel.app",
      tech: ["Next.js", "Framer Motion", "Vercel"],
    },
    {
      title: "Consulting Site",
      category: "Service Business",
      result: "3x inquiry form submissions",
      image: "/templates/blog-layout.svg",
      liveUrl: "https://example-consult.vercel.app",
      tech: ["Next.js", "TypeScript", "Vercel"],
    },
  ];

  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <Reveal>
              <SectionHeading
                eyebrow="Work"
                title="Live websites I've built"
                description="Real deployed projects for real businesses."
              />
            </Reveal>
          </div>

          <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <RevealStagger>
              {work.map((project) => (
                <article
                  key={project.title}
                  className="relative rounded-3xl overflow-hidden border border-[var(--border)]/60 bg-card/30 backdrop-blur transition-all duration-500 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 h-full flex flex-col"
                >
                  <div className="relative h-[300px] bg-muted/30 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="relative h-[280px] w-full bg-[var(--border)] rounded-[4px] flex items-center justify-center text-muted-foreground text-sm">
                        {project.title}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10 flex gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 rounded bg-primary/10 text-primary text-xs border border-primary/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-medium text-muted-foreground">{project.category}</span>
                      <span className="w-1 h-1 rounded-full bg-accent" />
                      <span className="text-xs font-medium text-accent">{project.result}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4">{project.title}</h3>
                    <div className="mt-auto flex items-center justify-between">
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent"
                      >
                        Live demo <span className="size-4">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </RevealStagger>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
