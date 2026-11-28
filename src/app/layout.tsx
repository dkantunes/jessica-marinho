import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Providers } from "@/components/ui/providers";
import { site } from "@/config/site";

import "./globals.css";

// Fontes hospedadas no próprio projeto (sem requisições externas, sem layout shift).
const fraunces = localFont({
  src: [
    { path: "../fonts/fraunces-latin-soft-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/fraunces-latin-soft-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Iowan Old Style", "Georgia", "serif"],
});

const instrumentSans = localFont({
  src: [{ path: "../fonts/instrument-sans-latin-wght-normal.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-instrument",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.instagramUrl }],
  keywords: [
    "social media",
    "gestão de redes sociais",
    "tráfego pago",
    "gestão de e-commerce",
    "SEO",
    "marketing digital",
    "geração de leads",
    "Jéssica Marinho",
  ],
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${site.url}/`,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: `${site.url}/og.jpg`,
        width: 1200,
        height: 630,
        alt: "Jéssica Marinho, Marketing Digital & Estratégia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [`${site.url}/og.jpg`],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#FAF3EB",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${instrumentSans.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
