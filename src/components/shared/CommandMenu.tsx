"use client";

import { useState, useEffect } from "react";
import { Search, X, ArrowDown } from "lucide-react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useLanguage } from "@/components/layout/LanguageProvider";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const filtered = navItems.filter((item) =>
    `${item.label} ${t(item.label)}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="hidden rounded-full border border-[var(--border)]/60 bg-card/80 p-2 text-muted-foreground backdrop-blur transition-colors hover:text-accent sm:block"
        aria-label={t("Search pages")}
        title={t("Search pages shortcut")}
      >
        <Search className="size-5" />
      </button>

      {open && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("Search pages")}
            className="relative w-full max-w-lg px-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
              <input
                type="text"
                placeholder={t("Search pages shortcut")}
                aria-label={t("Search pages")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                  if (e.key === "Enter" && filtered[0]) {
                    window.location.href = filtered[0].href;
                    setOpen(false);
                  }
                }}
                className="w-full rounded-3xl border border-[var(--border)] bg-card px-4 py-4 pl-12 text-foreground outline-none focus:border-accent"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-label={t("Close search")}
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-4 max-h-60 overflow-y-auto rounded-3xl border border-[var(--border)] bg-card">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-muted-foreground">
                  {t("No results found")}
                </div>
              ) : (
                filtered.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-6 py-4 text-sm border-b border-[var(--border)]/40 hover:bg-accent/10 hover:text-accent transition-colors last:border-0"
                  >
                    <span>{t(item.label)}</span>
                    <ArrowDown className="size-4 text-muted-foreground" />
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
