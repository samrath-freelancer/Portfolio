import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

import { CustomCursor } from "@/components/shared/Cursor";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/layout/Toaster";
import { CommandMenu } from "@/components/shared/CommandMenu";
import { PageTransition } from "@/components/layout/PageTransition";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { LanguageProvider } from "@/components/layout/LanguageProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { template: "%s | Santhosh K", default: "Santhosh K — Freelance Web Designer for Small Businesses" },
  description: "I build fast, modern websites for small businesses and creators. Live in 7 days, fixed price. Mobile-first, free revisions.",
  metadataBase: new URL("https://samrathfreelancer.netlify.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://santhoshk.dev",
    title: "Santhosh K — Freelance Web Designer for Small Businesses",
    description: "I build fast, modern websites for small businesses and creators. Live in 7 days, fixed price.",
    siteName: "Santhosh K",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Santhosh K - Freelance Web Designer" }],
  },
  twitter: { card: "summary_large_image", title: "Santhosh K — Freelance Web Designer for Small Businesses", description: "I build fast, modern websites for small businesses and creators.", creator: "" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col selection:bg-primary/30 selection:text-primary-foreground">
        <LanguageProvider>
            <ScrollProgress />
            <CustomCursor />
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>
            <Toaster />
            <main className="flex-1">
              <Suspense fallback={null}>
                <PageTransition>{children}</PageTransition>
              </Suspense>
            </main>
            <Footer />
            <FloatingActions />
            <CommandMenu />
        </LanguageProvider>
      </body>
    </html>
  );
}
