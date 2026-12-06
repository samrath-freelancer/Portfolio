"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { LinkButton } from "@/components/shared/LinkButton";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { ThemeToggle } from "./ThemeToggle";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-[var(--border)]/60 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2 font-bold tracking-tight">
          <span className="brand-mark relative z-10 flex size-9 items-center justify-center rounded-xl border border-accent/40 bg-primary text-sm font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-105">
            {siteConfig.name
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                pathname === item.href
                  ? "bg-accent/10 text-foreground"
                  : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
              }`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LinkButton href="/contact" size="sm" className="hidden rounded-full md:inline-flex">
            Get a free quote
          </LinkButton>

          <Sheet>
            <SheetTrigger className="rounded-full md:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 glass-card">
              <div className="mt-8 flex flex-col gap-2">
                {siteConfig.nav.map((item) => (
                  <SheetClose key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-lg px-3 py-2 text-base text-muted-foreground transition-colors hover:bg-accent/20 hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose key="contact">
                  <LinkButton href="/contact" className="mt-4 rounded-full w-full justify-center">
                    Get a free quote
                  </LinkButton>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
