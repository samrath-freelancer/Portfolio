import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export default function BlogPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <Reveal>
              <SectionHeading
                eyebrow="Blog"
                title="Coming soon"
                description="I'll be sharing tips on web design, small business websites, and freelancing here."
              />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
