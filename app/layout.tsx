import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import SectionIndicator from "@/components/SectionIndicator";
import RoomDefinitions from "@/components/RoomDefinitions";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DARNA — Résidence privée",
    template: "%s — DARNA",
  },
  description:
    "Une maison privée, une expérience cinématique. Parcourez chaque pièce comme un film — le défilement devient la caméra.",
  keywords: [
    "résidence privée",
    "architecture",
    "maison de luxe",
    "visite immersive",
  ],
  openGraph: {
    siteName: "DARNA",
    type: "website",
    locale: "fr_FR",
    images: [
      {
        url: "/posters/home.jpg",
        width: 1200,
        height: 630,
        alt: "DARNA — Résidence privée",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0c0b09",
  colorScheme: "dark",
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "DARNA",
  url: siteUrl,
  description:
    "Une maison privée, une expérience cinématique. Parcourez chaque pièce comme un film.",
  inLanguage: "fr-FR",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-bone">
        <a
          href="#contenu"
          className="skip-link"
        >
          Aller au contenu
        </a>
        <Navigation />
        <RoomDefinitions />
        <SectionIndicator />
        <PageTransition />
        <CustomCursor />
        <JsonLd data={webSiteSchema} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
