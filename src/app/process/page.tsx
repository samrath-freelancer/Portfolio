import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal, RevealStagger } from "@/components/shared/Reveal";
import { processSteps } from "@/data/site";

export default function ProcessPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="scroll-mt-24 py-24 sm:py-32 relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Process"
                title={<>How we <span className="gradient-animated">work together</span></>}
                description="Four simple steps from idea to live website."
              />
            </Reveal>

            <div className="mt-20 relative">
              {/* Alternating timeline - more dynamic */}
              <div className="relative">
                <div className="absolute top-0 bottom-0 left-1/2 w-[3px] bg-[var(--border)]/40" />
                <div className="relative z-10 flex flex-col lg:flex-row gap-16">
                  <RevealStagger>
                    {processSteps.map((step, i) => (
                      <div key={step.step} className={`relative ${i % 2 === 0 ? "ml-auto" : "mr-auto"} lg:ml-0 lg:mr-0 w-full max-w-[300px]`}>
                        <div className="flex items-start gap-4">
                          <div className="relative z-10 flex size-12 items-center justify-center rounded-full border border-accent bg-accent text-accent-foreground font-bold text-lg shadow-[0_0_20px_oklch(var(--accent)/0.4)]">
                            {step.step}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                            <div className="mt-4">
                              <p className="text-xs font-medium text-accent uppercase tracking-wider mb-1">You provide:</p>
                              <p className="text-sm text-muted-foreground">{step.youProvide}</p>
                            </div>
                          </div>
                        </div>
                        {/* Connector line */}
                        <div className="absolute top-6 bottom-6 left-1/2 w-[3px] bg-[var(--border)]/40 lg:hidden" />
                      </div>
                    ))}
                  </RevealStagger>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
