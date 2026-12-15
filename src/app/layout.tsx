import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_META } from "@/data/site";
import { PreFlightLoader } from "@/components/PreFlightLoader";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HudRulers } from "@/components/HudRulers";
import { TargetCursor } from "@/components/TargetCursor";
import { LenisScrollManager } from "@/components/LenisScrollManager";

export const metadata: Metadata = {
  title: {
    default: SITE_META.title,
    template: "%s — Vayuvya Defence",
  },
  description: SITE_META.description,
  applicationName: SITE_META.brandName,
  metadataBase: new URL(SITE_META.canonical),
  icons: {
    icon: "/images/vayuvya-defense-logo.svg",
  },
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    siteName: SITE_META.brandName,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400..900&family=Rajdhani:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <PreFlightLoader />
        <LenisScrollManager />
        <HudRulers />
        <TargetCursor />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
