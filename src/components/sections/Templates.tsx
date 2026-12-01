"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LinkButton } from "@/components/shared/LinkButton";
import { Badge } from "@/components/ui/badge";
import { templates } from "@/data/templates";

export function Templates() {
  return (
    <section id="templates" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Templates"
            title={
              <>
                Website <span className="gradient-animated">templates</span>
              </>
            }
            description="Simple, clean website templates I can build for you. Image + text focused — fast and focused."
          />
        </Reveal>

        <div className="mt-20">
          {/* Bento Grid */}
          <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-6">
            {/* Featured Large Card */}
            <div className="md:col-span-2 lg:col-span-3 row-span-2">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)]/80 bg-card/55 transition-all duration-300 hover:border-accent/45 hover:bg-card/80 hover:shadow-xl hover:shadow-black/10">
                <div className="relative h-[500px] bg-muted/30 gradient-border flex items-center justify-center overflow-hidden">
                  <Image
                    src={templates[0].image}
                    alt={templates[0].title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="secondary" className="px-2 py-1 text-[10px]">Featured</Badge>
                    <span className="text-xs font-medium text-muted-foreground">Personal Portfolio</span>
                  </div>
                  <h3 className="text-3xl font-bold text-foreground tracking-tight mb-4">{templates[0].title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1">{templates[0].description}</p>
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-[var(--border)] px-6 py-4 text-sm font-medium transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent"
                  >
                    Use this template <span className="ml-2 text-xs">→</span>
                  </Link>
                </div>
              </article>
            </div>

            {/* Regular Cards */}
            {templates.slice(1).map((t) => (
              <div key={t.slug} className="md:col-span-2 lg:col-span-3">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)]/80 bg-card/55 transition-all duration-300 hover:border-accent/45 hover:bg-card/80 hover:shadow-xl hover:shadow-black/10">
                  <div className="relative h-[300px] bg-muted/30 gradient-border overflow-hidden">
                    <Image
                      src={t.image}
                      alt={t.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground tracking-tight mb-3">{t.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{t.description}</p>
                    <Link
                      href="/contact"
                      className="inline-flex w-full items-center justify-center rounded-xl border border-[var(--border)] px-4 py-3 text-xs font-medium transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent"
                    >
                      Use this template <span className="ml-1 text-[10px]">→</span>
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-24 text-center">
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Don&apos;t see what you need? Tell me about your idea and I&apos;ll build something custom for you.
            </p>
            <LinkButton href="/contact" size="lg" className="rounded-full px-8 py-4 iron-glow">
              Start a project
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
