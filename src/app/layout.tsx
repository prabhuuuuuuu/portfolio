import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  DM_Sans,
  IBM_Plex_Mono,
  Instrument_Serif,
  Literata,
  Young_Serif,
} from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteUrl } from "@/lib/portfolio-data";
import { siteConfig } from "@/data/portfolio";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./cobalt.css";

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const literata = Literata({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-literata",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} | ${siteConfig.role}`;
const defaultDescription =
  "Physical AI Researcher & Co-Founder/CTO at Sentrix Robotics. Building tactile Universal Manipulation Interfaces (UMIs), edge-native VLAs, and dexterous robot learning systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: defaultDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  keywords: [
    "Pranav Prashant Shewale",
    "Physical AI",
    "Robotics",
    "Sentrix Robotics",
    "Universal Manipulation Interface",
    "UMI",
    "Tactile Sensing",
    "Dexterous Manipulation",
    "Reinforcement Learning",
    "Jetson Orin",
    "VIT Chennai",
    "IIT Mandi",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#231ccb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${youngSerif.variable} ${literata.variable} ${instrumentSerif.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <ThemeProvider>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
