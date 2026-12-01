import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Inter,
  Noto_Serif,
  Public_Sans,
} from "next/font/google";
import Script from "next/script";
import { assetPath } from "@/lib/assets";
import { services, site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "500", "600", "700"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "500", "600", "700"],
});

const pageTitle =
  "German & European Auto Repair in Boston | Apex German Auto Care";
const pageDescription =
  "Boston South End and Greater Boston German & European auto care for BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI. Model-specific diagnostics, factory-interval service, and clear OEM/OE parts options.";

export const metadata: Metadata = {
  metadataBase: new URL("https://alexarslan.github.io"),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "German auto repair Boston",
    "European auto repair Boston",
    "German auto repair South End Boston",
    "BMW service Boston",
    "Mercedes-Benz repair Boston",
    "Audi repair Boston",
    "Porsche maintenance Boston",
    "Volkswagen service Boston",
    "MINI repair Greater Boston",
    "German auto repair Greater Boston",
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [
      {
        url: assetPath("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Apex German Auto Care for Boston's South End and Greater Boston",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [assetPath("/og-image.png")],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: site.name,
  description: pageDescription,
  areaServed: [
    { "@type": "City", name: "Boston" },
    { "@type": "Place", name: "South End, Boston, Massachusetts" },
    { "@type": "AdministrativeArea", name: "Greater Boston" },
  ],
  knowsAbout: [
    ...site.brands.map((brand) => `${brand} repair and maintenance`),
    ...services.map((service) => service.name),
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "German and European Auto Care",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.blurb,
      },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${notoSerif.variable} ${publicSans.variable} h-full antialiased`}
    >
      <head>
        {/* App Router loads fonts globally; this rule targets the pages router. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <Script id="theme-preference-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`}
        </Script>
        <Script
          id="local-business-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
        >
          {JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c")}
        </Script>
      </head>
      <body className="flex min-h-full flex-col pb-16 lg:pb-0">{children}</body>
    </html>
  );
}