import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LinkButton } from "@/components/shared/LinkButton";

export default function NotFound() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 text-center">
          <h1 className="text-6xl font-bold tracking-tight text-shadow">404</h1>
          <p className="mt-4 text-xl text-muted-foreground">Page not found.</p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <LinkButton href="/" variant="default" className="rounded-full px-6 py-3 iron-glow">
              Back home
            </LinkButton>
            <LinkButton href="#contact" variant="outline" className="rounded-full px-6 py-3 iron-border">
              Contact me
            </LinkButton>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
