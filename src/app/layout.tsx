import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { CustomCursor } from "@/components/shared/Cursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/layout/Toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Santhosh K",
    default: "Santhosh K — Student Freelance Web Designer",
  },
  description:
    "Student freelance web designer building clean, simple websites for small projects. Available for freelance work.",
  metadataBase: new URL("https://yourdomain.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdomain.com",
    title: "Santhosh K — Student Freelance Web Designer",
    description:
      "Student freelance web designer building clean, simple websites for small projects.",
    siteName: "Santhosh K",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santhosh K — Student Freelance Web Designer",
    description:
      "Student freelance web designer building clean, simple websites for small projects.",
    creator: "@yourusername",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col selection:bg-primary/30 selection:text-primary-foreground">
        <ThemeProvider>
          <CustomCursor />
          <Navbar />
          <Toaster />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
