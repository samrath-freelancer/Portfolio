import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-8">
              Terms of Service
            </h1>
            <div className="space-y-6 text-muted-foreground">
              <p>By contacting Santhosh K for web design services, you agree to the following terms.</p>
              <h2 className="text-xl font-bold text-foreground">Scope of Work</h2>
              <p>We deliver websites as described in our packages: Starter, Business, or Custom.</p>
              <h2 className="text-xl font-bold text-foreground">Delivery Time</h2>
              <p>Standard websites are delivered within 7 days. Rush delivery is available for an additional fee.</p>
              <h2 className="text-xl font-bold text-foreground">Revisions</h2>
              <p>Starter includes 1 round of revisions. Business includes 2 rounds. Custom includes unlimited revisions during build.</p>
              <h2 className="text-xl font-bold text-foreground">Ownership</h2>
              <p>Once paid in full, you own the website design, code, and content.</p>
              <h2 className="text-xl font-bold text-foreground">Payments</h2>
              <p>50% deposit is required to start work. Remaining 50% is due before launch.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
