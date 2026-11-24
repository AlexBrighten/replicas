import { Inter, JetBrains_Mono, Bodoni_Moda, Oswald } from "next/font/google";
import "./replicas.css";
import Clarity from "@/components/analytics/clarity";
import GoogleAnalytics from "@/components/analytics/google-analytics";
import { Analytics } from "@vercel/analytics/react";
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
  title: "An unprompted growth sprint for Replicas | Alex Job A.",
  description:
    "An unprompted look at how I'd grow Replicas across onboarding, search and AI discovery, launches, community and experiments, with real work on the parts I could test without an API key.",
  verification: {
    google: siteConfig.googleVerification || "google67eaf5de69c6d68f",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
      { url: "/image.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "An unprompted growth sprint for Replicas | Alex Job A.",
    description:
      "An unprompted look at how I'd grow Replicas across onboarding, search and AI discovery, launches, community and experiments, with real work on the parts I could test without an API key.",
    url: "/replicas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "An unprompted growth sprint for Replicas | Alex Job A.",
    description:
      "An unprompted look at how I'd grow Replicas across onboarding, search and AI discovery, launches, community and experiments.",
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
        <Clarity />
        <GoogleAnalytics />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
