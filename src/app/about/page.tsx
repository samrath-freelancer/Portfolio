import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { siteConfig } from "@/data/site";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AboutPage() {
  const initials = siteConfig.name.split(" ").map((p) => p[0]).join("");

  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="scroll-mt-24 py-24 sm:py-32 relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Reveal>
                  <div className="relative mx-auto w-fit arc-reactor">
                    <Avatar className="relative size-72 border-2 border-[var(--accent)]/60 lg:size-80 transition-all duration-500 group hover:scale-105 hover:border-accent/80">
                      <AvatarImage src="/avatar.svg" alt={siteConfig.name} />
                      <AvatarFallback className="text-5xl font-bold">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-8 -right-8 rounded-full border border-[var(--border)]/60 bg-card px-5 py-3 text-sm font-medium shadow-2xl iron-glow animate-pulse-glow flex items-center gap-2">
                      <span className="mr-2 inline-block size-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      Available for projects
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="mt-16 grid gap-6">
                    {[
                      { label: "Delivery", value: "7 days" },
                      { label: "Focus", value: "Small business" },
                      { label: "Location", value: siteConfig.location },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-2xl border border-[var(--border)]/60 bg-card/30 p-6 hover:border-accent/40 transition-all duration-300">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                        <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <Reveal>
                  <SectionHeading
                    eyebrow="About me"
                    title={
                      <>
                        I build websites for <span className="gradient-animated">small businesses</span>
                      </>
                    }
                    description="I'm Santhosh K, a freelance web designer based in India. I build fast, modern websites for small businesses and creators — live in 7 days, fixed price."
                  />
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="mt-12 space-y-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                    <p>
                      I help local businesses and creators get online with websites that actually
                      work — mobile-first, fast-loading, and built to convert visitors into
                      customers.
                    </p>
                    <p>
                      No agency overhead, no endless meetings, no hidden costs. Just a clean,
                      professional website delivered in 7 days at a fixed price you can budget
                      for.
                    </p>
                    <p>
                      Whether you need a simple landing page, a business website, or a complete
                      redesign, I handle everything from design to launch — including domain
                      setup and SEO.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.3}>
                  <div className="mt-12 flex flex-wrap gap-3">
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-10 items-center justify-center rounded-xl border border-[var(--border)]/60 text-muted-foreground transition-all hover:border-accent/60 hover:text-accent hover:shadow-lg hover:shadow-accent/10"
                      aria-label="GitHub"
                    >
                      <span className="sr-only">GitHub</span>
                    </a>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-10 items-center justify-center rounded-xl border border-[var(--border)]/60 text-muted-foreground transition-all hover:border-accent/60 hover:text-accent hover:shadow-lg hover:shadow-accent/10"
                      aria-label="LinkedIn"
                    >
                      <span className="sr-only">LinkedIn</span>
                    </a>
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-10 items-center justify-center rounded-xl border border-emerald-500/60 bg-emerald-500/10 text-emerald-500 transition-all hover:bg-emerald-500 hover:text-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20"
                      aria-label="WhatsApp"
                    >
                      <span className="sr-only">WhatsApp</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
