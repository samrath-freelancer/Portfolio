"use client";

import Link from "next/link";
import { GitBranch, X, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-[var(--border)]/70 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-bold tracking-tight">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{siteConfig.title}</p>
          </div>
          <div className="flex items-center gap-2">
            <SocialLink href={siteConfig.social.github} label="GitHub" icon={<GitBranch className="size-4" />} />
            <SocialLink href={siteConfig.social.twitter} label="X / Twitter" icon={<X className="size-4" />} />
            <SocialLink href={`mailto:${siteConfig.email}`} label="Email" icon={<Mail className="size-4" />} />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[var(--border)]/70 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <Link href="/services" className="hover:text-foreground">
                Services
              </Link>
              <Link href="/work" className="hover:text-foreground">
                Work
              </Link>
              <Link href="/pricing" className="hover:text-foreground">
                Pricing
              </Link>
              <Link href="/process" className="hover:text-foreground">
                Process
              </Link>
              <Link href="/about" className="hover:text-foreground">
                About
              </Link>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-10 items-center justify-center rounded-full border border-[var(--border)]/70 text-muted-foreground transition-all duration-200 hover:border-accent/50 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {icon}
    </a>
  );
}
