// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";

import "./globals.css";
import AppHeader from "./components/AppHeader";
import AnalyticsProvider from "./components/AnalyticsProvider";
import { SITE_URL } from "./lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Canonical and og:url are intentionally NOT set here: every page sets its own.
// (A layout-level canonical "/" was inherited by pages that didn't override it,
// which told search engines /privacy, /terms and /disclaimer were the homepage.)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MarketMint — Gold melt value calculator + live metal prices",
    template: "%s — MarketMint",
  },
  description:
    "Know your gold’s real melt value with live gold, silver, and platinum spot prices. Spot lowball offers before you sell.",
  applicationName: "MarketMint",
  authors: [{ name: "MarketMint" }],
  creator: "MarketMint",
  publisher: "MarketMint",
  keywords: [
    "gold melt value",
    "gold calculator",
    "scrap gold price",
    "14k gold value",
    "18k gold value",
    "cash for gold",
    "pawn shop offer",
    "jewelry valuation",
    "gold selling tool",
  ],
  openGraph: {
    type: "website",
    siteName: "MarketMint",
    title: "MarketMint — Know your melt value. Spot lowball offers instantly.",
    description:
      "Estimate gold melt value in seconds using live spot prices, so you know what a fair offer looks like.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MarketMint — Gold melt value + live metal prices",
    description: "Instant melt values from live spot prices, so you don’t sell blind.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  // Google Search Console ownership verification
  verification: {
    google: "r8eLaOY53buF7y41Uid1rtkTsUnCjfTZihpIQZYp3vo",
  },
};

export const viewport: Viewport = {
  themeColor: "#020617", // slate-950
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
  <head>
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7541548603538723"
      crossOrigin="anonymous"
    />
  </head>
  <body
    className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50`}
  >

        {/* GA4 */}
        <Suspense fallback={null}>
          <AnalyticsProvider />
        </Suspense>

        {/* Global Header */}
        <AppHeader />

        {/* Page Content */}
        <main className="min-h-screen">{children}</main>

        {/* Global Footer (required for AdSense + legal) */}
        <footer className="border-t border-slate-800 bg-slate-950 py-6 text-center text-xs text-slate-400">
          <a href="/guides" className="mx-3 hover:underline">
            Guides
          </a>
          <a href="/about" className="mx-3 hover:underline">
            About
          </a>
          <a href="/contact" className="mx-3 hover:underline">
            Contact
          </a>
          <a href="/privacy" className="mx-3 hover:underline">
            Privacy
          </a>
          <a href="/terms" className="mx-3 hover:underline">
            Terms
          </a>
          <a href="/disclaimer" className="mx-3 hover:underline">
            Disclaimer
          </a>
          <div className="mt-3 text-slate-500">
  © {new Date().getFullYear()} MarketMint
</div>
<div className="mt-1 text-slate-500">
  Reference estimates only. Buyer offers may vary.
</div>
        </footer>
      </body>
    </html>
  );
}
