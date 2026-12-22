import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./exhibition.css";
import "./studies.css";
import { SITE_URL, company } from "@/data/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionProvider } from "@/components/MotionProvider";
import { JsonLd } from "@/components/JsonLd";

const bodyFont = localFont({
  src: "./fonts/geist-latin-wght-normal.woff2",
  variable: "--body",
  weight: "100 900",
});
const display = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin-400-normal.woff2",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-latin-400-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--display",
});
export const viewport: Viewport = {
  themeColor: "#182b36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${company.name} | Real Estate Developer in Navi Mumbai & Maharashtra`,
    template: `%s | ${company.name}`,
  },
  description: company.summary,
  keywords: [
    "Bhosale Patekar Group",
    "Navi Mumbai real estate developer",
    "Ulwe residential projects",
    "Panvel real estate",
    "Kharghar developments",
    "Chiplun builders",
    "CBD Belapur developer",
    "civil contractors Maharashtra",
  ],
  authors: [{ name: company.name }],
  creator: "Mindlooms",
  icons: {
    icon: "/images/brand/favicon.webp",
    apple: "/images/brand/favicon.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: company.name,
    title: `${company.name} | Real Estate Developer in Navi Mumbai & Maharashtra`,
    description: company.summary,
    images: [
      {
        url: `${SITE_URL}/images/brand/og-share.jpg`,
        secureUrl: `${SITE_URL}/images/brand/og-share.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${company.name} — Real Estate Developer in Navi Mumbai & Maharashtra`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} | Real Estate Developer`,
    description: company.summary,
    images: [
      {
        url: `${SITE_URL}/images/brand/og-share.jpg`,
        alt: `${company.name} — Real Estate Developer in Navi Mumbai & Maharashtra`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bodyFont.variable} ${display.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-obsidian focus:text-inverse focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
