import { Inter, JetBrains_Mono, Bodoni_Moda, Oswald } from "next/font/google";
import "./replicas.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "./siteConfig";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni-moda",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const viewport = {
  themeColor: "#0d0d0d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const baseUrl =
  siteConfig.url?.startsWith("http")
    ? siteConfig.url
    : "https://alexjobbrighten.vercel.app";

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: "Founding Growth for Replicas | Alex Job A.",
  description:
    "An unprompted Founding Growth teardown for Replicas: Gemini (agy) & YAML Env Config as Code for Jules migration, GEO vs. Cursor/Devin/Boxes/Northflank/Murmur, Android + RCS Manager texting, Managers vs. general bots, and Dec 7 Trading Day 60.",
  keywords: siteConfig.keywords,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
      { url: "/image.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Founding Growth for Replicas | Alex Job A.",
    description:
      "An unprompted Founding Growth teardown for Replicas: Gemini (agy) & YAML Env Config as Code for Jules migration, GEO vs. Cursor/Devin/Boxes/Northflank/Murmur, Android + RCS Manager texting, Managers vs. general bots, and Dec 7 Trading Day 60.",
    url: "/",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Founding Growth for Replicas | Alex Job A.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Founding Growth for Replicas | Alex Job A.",
    description:
      "Founding Growth sprint for Replicas: GEO vs. Cursor/Devin/Boxes/Northflank, Gemini (agy) + Env Config as Code, Android + RCS Manager texting, Managers vs. bots, and Dec 7 Trading Day 60.",
    images: [siteConfig.ogImage],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ReplicasRootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${bodoniModa.variable} ${oswald.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0d0d0d] text-[#ededed] antialiased selection:bg-[#3eeba3]/25 selection:text-[#3eeba3]"
      >
        <Analytics />
        <SpeedInsights />
        {children}
      </body>
    </html>
  );
}
