import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/site";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-8">
              Privacy Policy
            </h1>
            <div className="space-y-6 text-muted-foreground">
              <p>This privacy policy explains how Santhosh K collects, uses, and protects your information.</p>
              <h2 className="text-xl font-bold text-foreground">Information We Collect</h2>
              <p>We collect information you provide through our contact form, including your name, email, and message.</p>
              <h2 className="text-xl font-bold text-foreground">How We Use Your Information</h2>
              <p>We use your information to respond to your inquiries and provide our web design services.</p>
              <h2 className="text-xl font-bold text-foreground">Third-Party Services</h2>
              <p>We use Calendly for scheduling and Resend for email delivery. Their privacy policies apply.</p>
              <h2 className="text-xl font-bold text-foreground">Contact Us</h2>
              <p>Questions? Email us at {siteConfig.email}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
