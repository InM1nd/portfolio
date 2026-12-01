import type { Metadata, Viewport } from "next";
import SiteAnalytics from "@/components/SiteAnalytics";

const SITE_URL = "https://inm1nd.vercel.app";
const DESCRIPTION =
  "Full-stack product engineer in Vienna. I design web products and build them — production sites, client portals and my own products. React, Next.js, TypeScript and Node since 2021.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Oleksandr Zabolotnyi — Full-stack Product Engineer",
    template: "%s — Oleksandr Zabolotnyi",
  },
  description: DESCRIPTION,
  keywords: [
    "Oleksandr Zabolotnyi",
    "full-stack engineer",
    "frontend engineer",
    "product engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Vienna",
  ],
  authors: [{ name: "Oleksandr Zabolotnyi", url: SITE_URL }],
  creator: "Oleksandr Zabolotnyi",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Oleksandr Zabolotnyi",
    title: "Oleksandr Zabolotnyi — Full-stack Product Engineer",
    description: DESCRIPTION,
    locale: "en_US",
    // generated once with next/og from the classic design (Archivo + stripes); static so crawlers get a real .png
    images: [{ url: "/og-classic.png", width: 1200, height: 630, alt: "Oleksandr Zabolotnyi — Full-stack product engineer, Vienna" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oleksandr Zabolotnyi — Full-stack Product Engineer",
    description: DESCRIPTION,
    images: ["/og-classic.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  appleWebApp: { title: "Zabolotnyi" },
};

export const viewport: Viewport = {
  themeColor: "#EAE6DF",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Bare on purpose: the classic site and /terminal bring their own fonts, CSS and chrome.
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
