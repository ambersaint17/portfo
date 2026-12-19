import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE } from "@/lib/site";
import { getTowerStats } from "@/lib/github";
import TopBar from "@/components/TopBar";
import Dock from "@/components/Dock";
import LiquidDefs from "@/components/LiquidDefs";
import "./globals.css";

const doto = localFont({ src: "../fonts/doto.woff2", variable: "--font-doto", weight: "100 900", display: "swap" });
const head = localFont({ src: "../fonts/bricolage.woff2", variable: "--font-head", weight: "200 800", display: "swap" });
const body = localFont({ src: "../fonts/geist.woff2", variable: "--font-body", weight: "100 900", display: "swap" });
const hand = localFont({ src: "../fonts/caveat.woff2", variable: "--font-hand", weight: "400 700", display: "swap" });
const mono = localFont({ src: "../fonts/geist-mono.woff2", variable: "--font-mono", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s | Amber Saint" },
  description: SITE.description,
  applicationName: "Amber Saint",
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  keywords: ["Amber Saint", "amber_saint17", "Discord community manager", "Discord server administrator", "Discord bot developer", "project manager", "Discord moderation", "community growth", "Roblox community management", "hire Discord manager"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE.url, siteName: "Amber Saint", title: SITE.title, description: SITE.description, locale: "en_US", images: [{ url: "/og/default.png", width: 1200, height: 630, alt: "Amber Saint, project manager, Discord server admin and bot developer" }] },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: ["/og/default.png"], creator: "@amber_saint17" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-icon.png" },
  manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F3F5FB", colorScheme: "dark light" };

const themeScript = `try{var t=localStorage.getItem('theme');if(!t&&matchMedia('(prefers-color-scheme: dark)').matches)t='dark';if(t)document.documentElement.dataset.theme=t;if(t==='dark')document.querySelector('meta[name=theme-color]')?.setAttribute('content','#070C24')}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const stats = await getTowerStats();
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${doto.variable} ${head.variable} ${body.variable} ${hand.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <LiquidDefs />
        <TopBar stars={stats?.stars ?? null} />
        {children}
        <Dock />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
