"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type LinkButtonProps = {
  href: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
  className?: string;
  children: React.ReactNode;
  target?: string;
  "aria-label"?: string;
};

export function LinkButton({
  href,
  variant = "default",
  size = "default",
  className = "",
  children,
  target = "_self",
  "aria-label": ariaLabel,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      target={target === "_self" ? undefined : target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {children}
    </Link>
  );
}
