import Image from "next/image";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { LinkButton } from "@/components/shared/LinkButton";
import { MagneticLinkButton } from "@/components/shared/MagneticLinkButton";
import { Reveal } from "@/components/shared/Reveal";
import { templates } from "@/data/templates";

const featuredTemplate = templates[0];

export default function Page() {
  return (
    <>
      <Hero />

      <section
        id="templates"
        aria-labelledby="templates-heading"
        className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col gap-6 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-7 bg-accent/70" />
                Ready-to-customize starting points
              </p>
              <h2
                id="templates-heading"
                className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl"
              >
                Find your starting{" "}
                <span className="gradient-animated">point.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="max-w-md">
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Browse simple layouts for personal sites, launches, blogs, and local businesses.
                  Each one can be adapted to fit your content.
                </p>
                <LinkButton
                  href="/templates"
                  variant="ghost"
                  className="mt-3 rounded-full px-0 text-accent hover:bg-transparent hover:text-foreground"
                >
                  See all {templates.length} templates <ArrowRight className="ml-2 size-4" />
                </LinkButton>
              </div>
            </Reveal>
          </div>

          {featuredTemplate && (
            <div className="grid gap-4 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <article className="group relative flex h-full min-h-[32rem] flex-col overflow-hidden rounded-[2rem] border border-accent/25 bg-card/45 shadow-[0_30px_100px_-55px_color-mix(in_oklab,var(--accent)_38%,transparent)] backdrop-blur-xl transition-all duration-500 hover:border-accent/50">
                  <div className="relative min-h-[23rem] flex-1 overflow-hidden sm:min-h-[27rem]">
                    <Image
                      src={featuredTemplate.image}
                      alt={`${featuredTemplate.title} website template preview`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/5 to-transparent" />
                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
                      <span className="rounded-full border border-white/15 bg-background/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground backdrop-blur">
                        Featured layout
                      </span>
                      <span className="grid size-10 place-items-center rounded-full border border-white/20 bg-background/60 text-accent backdrop-blur transition-transform duration-300 group-hover:rotate-45">
                        <MoveUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        01 / Personal
                      </p>
                      <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                        {featuredTemplate.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
                    <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                      {featuredTemplate.description}
                    </p>
                    <MagneticLinkButton
                      href="/contact"
                      size="sm"
                      variant="outline"
                      className="shrink-0 rounded-full border-accent/30"
                    >
                      Customize this <ArrowRight className="ml-2 size-4" />
                    </MagneticLinkButton>
                  </div>
                </article>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {templates.slice(1).map((template, index) => (
                  <Reveal key={template.slug} delay={0.08 * (index + 1)}>
                    <article className="group flex h-full min-h-44 overflow-hidden rounded-3xl border border-[var(--border)]/70 bg-card/40 backdrop-blur-xl transition-all duration-300 hover:border-accent/40 hover:bg-card/70">
                      <div className="relative min-h-44 w-[38%] shrink-0 overflow-hidden bg-muted/30 sm:w-[42%] lg:w-40">
                        <Image
                          src={template.image}
                          alt={`${template.title} website template preview`}
                          fill
                          sizes="(max-width: 640px) 38vw, (max-width: 1024px) 42vw, 160px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/25" />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                            0{index + 2} / Template
                          </p>
                          <h3 className="mt-2 text-lg font-semibold tracking-tight">
                            {template.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {template.description}
                          </p>
                        </div>
                        <LinkButton
                          href="/contact"
                          variant="ghost"
                          size="sm"
                          className="mt-3 h-auto justify-start px-0 text-accent hover:bg-transparent hover:text-foreground"
                        >
                          Make it yours <ArrowRight className="ml-1 size-3.5" />
                        </LinkButton>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-accent/20 bg-gradient-to-r from-primary/20 via-card/60 to-accent/10 p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Have something different in mind?
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  Let&apos;s shape a site around your idea.
                </p>
              </div>
              <LinkButton href="/contact" size="lg" className="shrink-0 rounded-full px-7 iron-glow">
                Tell me about it <ArrowRight className="ml-2 size-4" />
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
