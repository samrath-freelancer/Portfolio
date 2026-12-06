import Link from "next/link";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { services } from "@/data/site";

export function ServiceCards() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Services <span className="gradient-animated">I offer</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From simple landing pages to full business websites — everything you need to get online.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-3">
          <RevealStagger>
            {services.map((svc) => (
              <div key={svc.title}>
                <article className="rounded-3xl border border-[var(--border)]/60 bg-card/30 backdrop-blur p-8 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 h-full flex flex-col">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1">
                    {svc.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent"
                  >
                    Get started <span className="size-4">→</span>
                  </Link>
                </article>
              </div>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
