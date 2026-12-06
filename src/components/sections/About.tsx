import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/data/site";

export function About() {
  const initials = siteConfig.name.split(" ").map((p) => p[0]).join("");

  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] rounded-full bg-primary/10 blur-[250px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent/10 blur-[200px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
          {/* Left column - Content */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="About me"
                title={
                  <>
                    I build websites for{" "}
                    <span className="gradient-animated">small businesses</span>
                  </>
                }
                description="I'm Santhosh K, a freelance web designer based in India. I build fast, modern websites for small businesses and creators — live in 7 days, fixed price."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12 space-y-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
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
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12">
                <p className="mb-6 text-sm font-medium text-foreground uppercase tracking-wider">What I can build</p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {["Personal Portfolios", "Landing Pages", "Blog Layouts", "Local Business Sites", "One-Page Sites", "Event Pages"].map(
                    (item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-[var(--border)]/60 bg-card/20 p-5 hover:border-accent/50 hover:bg-accent/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
                      >
                        <Badge
                          variant="secondary"
                          className="rounded-full px-3 py-1.5 text-xs font-medium border border-[var(--border)]/60 mb-2"
                        >
                          {item}
                        </Badge>
                        <div className="h-1 w-4 bg-primary group-hover:w-full transition-all duration-300" />
                      </div>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column - Avatar + Stats (offset) */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative mx-auto max-w-[400px]">
                <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />
                <Avatar className="relative size-72 border-2 border-[var(--accent)]/60 lg:size-80 transition-all duration-500 group hover:scale-105 hover:border-accent/80 z-10">
                  <AvatarImage src="/avatar.svg" alt={siteConfig.name} />
                  <AvatarFallback className="text-5xl font-bold">{initials}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-6 -right-6 rounded-full border border-[var(--border)]/60 bg-card px-5 py-3 text-sm font-medium shadow-2xl iron-glow animate-pulse-glow flex items-center gap-2 z-20">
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
                    <div className="mt-3 h-1 w-8 bg-accent group-hover:w-full transition-all duration-300" />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
