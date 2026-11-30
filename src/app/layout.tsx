import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import siteConfig from "@/content/site-config.json";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import chrome from "@/content/site-chrome.json";

// Both families are variable fonts, so no weight list is needed.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const ogImageUrl = "/opengraph-image";

type SeoWithOptionalGoogle = typeof siteConfig.seo & {
  googleSiteVerification?: string;
};
const seo = siteConfig.seo as SeoWithOptionalGoogle;

export const metadata: Metadata = {
  // Pages set their full title with buildPageMetadata; no template, so no second suffix.
  title: "VirtuALL NP",
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.seo.description,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    url: siteConfig.url,
    siteName: siteConfig.siteName,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: siteConfig.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImageUrl],
  },
  ...(seo.googleSiteVerification
    ? {
        verification: {
          google: seo.googleSiteVerification,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-ui bg-paper px-4 py-3 text-ui font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]"
        >
          {chrome.skipLink}
        </a>
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
