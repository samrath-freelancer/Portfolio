import type { ReactNode } from "react";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata("/about", "About");

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
