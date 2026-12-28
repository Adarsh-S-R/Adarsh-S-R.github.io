import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { shareImage, site } from "@/lib/site";
import "./globals.css";

const newsreader = localFont({
  src: "./fonts/newsreader-latin.woff2",
  weight: "400 500",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
});

const schibsted = localFont({
  src: "./fonts/schibsted-grotesk-latin.woff2",
  weight: "400 500",
  variable: "--font-schibsted",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    type: "profile",
    firstName: "Adarsh",
    lastName: "SR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [shareImage],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    site: "@adarsh_sr_",
    creator: "@adarsh_sr_",
    title: site.title,
    description: site.description,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${schibsted.variable}`}>
      <head>
        {/* GitHub Pages cannot send HTTP headers, so the CSP ships as a meta tag.
            Production only: the dev server needs eval(), which this policy blocks. */}
        {process.env.NODE_ENV === "production" && (
          <meta
            httpEquiv="Content-Security-Policy"
            content="default-src 'self'; base-uri 'self'; object-src 'none'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; form-action 'self'; upgrade-insecure-requests"
          />
        )}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          <div className="page">
            <Header />
            <main id="main">{children}</main>
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
