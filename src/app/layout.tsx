import type { Metadata } from "next";
import SiteAnalytics from "@/components/SiteAnalytics";

const SITE_URL = "https://inm1nd.vercel.app";
const DESCRIPTION =
  "Full-stack product engineer in Vienna. React, Next.js, TypeScript — production sites, products and developer tooling, shipped since 2021.";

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
    images: [{ url: "/og-portfolio-live.jpg", width: 1200, height: 630, alt: "Oleksandr Zabolotnyi — Full-stack Product Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oleksandr Zabolotnyi — Full-stack Product Engineer",
    description: DESCRIPTION,
    images: ["/og-portfolio-live.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Bare on purpose: the classic site and /terminal bring their own fonts, CSS and chrome.
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
