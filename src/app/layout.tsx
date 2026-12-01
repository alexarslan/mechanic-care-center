import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex German Auto Care | BMW, Mercedes, Audi, Porsche Service in Austin",
  description:
    "Factory-trained technicians for German luxury & sports cars. Oil changes, brake jobs, tune-ups and diagnostics with upfront pricing and a 24-month labor warranty. Book online in 60 seconds.",
  keywords: [
    "German auto repair",
    "BMW service",
    "Mercedes-Benz repair",
    "Audi service",
    "Porsche maintenance",
    "oil change",
    "brake job",
    "tune up",
    "Austin mechanic",
  ],
  openGraph: {
    title: "Apex German Auto Care | German Luxury & Sports Car Specialists",
    description:
      "Oil changes, brake jobs, tune-ups and diagnostics for BMW, Mercedes-Benz, Audi, Porsche, VW & MINI. Upfront pricing. Book in 60 seconds.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Serif:wght@400;500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <Script id="theme-preference-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`}
        </Script>
      </head>
      <body className="flex min-h-full flex-col pb-16 lg:pb-0">{children}</body>
    </html>
  );
}