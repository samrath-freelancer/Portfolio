"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error(`Couldn't copy ${label.toLowerCase()}. Please copy it manually.`);
    }
  };

  return (
    <button
      type="button"
      onClick={copyValue}
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
      className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--border)]/70 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Copy className="size-4" />
    </button>
  );
}
