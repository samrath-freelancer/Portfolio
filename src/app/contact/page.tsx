import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { BookingWidget } from "@/components/sections/BookingWidget";
import { siteConfig } from "@/data/site";

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section id="contact" className="scroll-mt-24 py-24 sm:py-32 relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/3" />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[160px] translate-y-1/3" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Reveal>
                  <SectionHeading
                    eyebrow="Contact"
                    title={
                      <>
                        Ready to <span className="gradient-animated">start a project</span>?
                      </>
                    }
                    description="I reply within 12 hours. Let's build your website."
                  />
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="mt-16 space-y-10">
                    <ContactInfo
                      icon={<Mail className="size-5" />}
                      title="Email"
                      value={`mailto:${siteConfig.email}`}
                      text={siteConfig.email}
                    />
                    <ContactInfo
                      icon={<Phone className="size-5" />}
                      title="Phone / WhatsApp"
                      value={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                      text={siteConfig.whatsapp}
                    />
                    <ContactInfo
                      icon={<MapPin className="size-5" />}
                      title="Location"
                      value={siteConfig.location}
                      text={siteConfig.location}
                    />
                    <ContactInfo
                      icon={<Clock className="size-5" />}
                      title="Response time"
                      value="#"
                      text="Within 12 hours"
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="mt-16 flex flex-wrap gap-3">
                    <SocialLink
                      href={siteConfig.social.github}
                      label="GitHub"
                      icon={<GitBranch className="size-5" />}
                    />
                    <SocialLink
                      href={siteConfig.social.linkedin}
                      label="LinkedIn"
                      icon={<ExternalLink className="size-5" />}
                    />
                    <SocialLink
                      href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                      label="WhatsApp"
                      icon={<MessageCircle className="size-5" />}
                    />
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <Reveal delay={0.3}>
                  <ContactForm />
                </Reveal>
              </div>
            </div>
          </div>

          <div className="mt-24">
            <BookingWidget />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { GitBranch, ExternalLink, MessageCircle } from "lucide-react";

function ContactInfo({
  icon,
  title,
  value,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <a href={value} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          {text}
        </a>
      </div>
    </div>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-10 items-center justify-center rounded-xl border border-[var(--border)]/60 text-muted-foreground transition-all hover:border-accent/60 hover:text-accent hover:shadow-lg hover:shadow-accent/10"
    >
      {icon}
    </a>
  );
}
