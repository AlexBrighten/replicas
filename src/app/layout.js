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
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-display",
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
    "An unprompted Founding Growth teardown for Replicas: Gemini (Antigravity CLI) & Jules capture, GEO vs. Cursor, Devin, OpenHands & Boxes.dev/Northflank, X/LinkedIn/Reddit distribution, and voice-first mobile positioning.",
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
      "An unprompted Founding Growth teardown for Replicas: Gemini (Antigravity CLI) & Jules capture, GEO vs. Cursor, Devin, OpenHands & Boxes.dev/Northflank, X/LinkedIn/Reddit distribution, and voice-first mobile positioning.",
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
      "Unprompted Founding Growth plan for Replicas: GEO vs. Cursor, Devin & Boxes.dev/Northflank, Gemini launch capture, X/LinkedIn/Reddit playbooks, and voice-first positioning.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Founding Growth for Replicas | Alex Job A.",
      },
    ],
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
