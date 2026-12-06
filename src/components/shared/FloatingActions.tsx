"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      {/* WhatsApp button */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex size-14 items-center justify-center rounded-full border border-emerald-500/60 bg-emerald-500 text-emerald-500 shadow-[0_0_20px_oklch(0.776 0.185 131.191 / 0.4)] hover:bg-emerald-500/90 hover:shadow-[0_0_30px_oklch(0.776 0.185 131.191 / 0.6)] transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-5" />
      </a>

      {/* Sticky CTA */}
      <Link
        href="/contact"
        className="flex size-14 items-center justify-center rounded-full border border-accent bg-accent text-accent-foreground shadow-[0_0_20px_oklch(0.68 0.18 60 / 0.4)] hover:bg-accent/90 hover:shadow-[0_0_30px_oklch(0.68 0.18 60 / 0.6)] transition-all duration-300"
      >
        <Phone className="size-5" />
      </Link>
    </div>
  );
}
