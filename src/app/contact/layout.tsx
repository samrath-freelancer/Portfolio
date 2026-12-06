import type { ReactNode } from "react";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata("/contact", "Contact");

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
