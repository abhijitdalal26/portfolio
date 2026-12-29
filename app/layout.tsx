import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { SITE_URL } from "@/lib/site";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900", variable: "--inter",
});
const newsreader = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2", weight: "200 800" },
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  preload: false, variable: "--newsreader", adjustFontFallback: "Times New Roman",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800", preload: false, variable: "--jetbrains",
});

const title = { template: "%s | Abhijit Dalal", default: "Abhijit Dalal | Software Engineering & Machine Learning" };
const description = "Explore Abhijit Dalal’s software projects, machine learning experiments, interactive demos and writing on AI and engineering.";
const siteUrl = SITE_URL;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    title: "Abhijit Dalal",
    description,
    url: siteUrl,
    siteName: "Abhijit Dalal",
    images: [
      {
        url: `${siteUrl}/og-cover.png?v=2`,
        width: 1200,
        height: 630,
        alt: "Abhijit Dalal — Student, Builder, Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@abhijitdalal26",
    title: "Abhijit Dalal",
    description,
    images: [`${siteUrl}/og-cover.png?v=2`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <noscript><style>{".reveal{opacity:1;transform:none}.site-signature path{stroke-dashoffset:0!important}"}</style></noscript>
      </head>
      <body className="antialiased">
        <Providers>
          <Nav />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
