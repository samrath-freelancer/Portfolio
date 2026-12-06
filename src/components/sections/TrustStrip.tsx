import { Reveal } from "@/components/shared/Reveal";
import { stack } from "@/data/site";

export function TrustStrip() {
  return (
    <section className="py-12 border-t border-[var(--border)]/60 bg-background/50 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-col items-center gap-4 text-center sm:text-left">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Built with</p>
              <div className="flex gap-3">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-accent/50 hover:text-accent transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-muted-foreground hover:border-accent/60 hover:text-accent transition-colors group">
              <span className="size-4">⚡</span>
              <span>Built with Next.js</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
