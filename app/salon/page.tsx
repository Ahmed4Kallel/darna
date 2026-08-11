import type { Metadata } from "next";
import ScrollVideoSection from "@/components/ScrollVideoSection";
import NextRoomPanel from "@/components/NextRoomPanel";
import JsonLd from "@/components/JsonLd";
import { roomById } from "@/lib/rooms";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Le Salon",
  description:
    "Le salon — l'espace où tout commence. Un lieu pensé pour le confort, le dialogue et la lumière.",
  alternates: { canonical: "/salon" },
  openGraph: {
    title: "DARNA — Le Salon",
    description: "L'espace où tout commence.",
    images: [{ url: "/og/salon.jpg", width: 1200, height: 630, alt: "DARNA — Le Salon" }],
  },
};

export default function SalonPage() {
  const salon = roomById("salon");
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "DARNA — Le Salon",
    description: salon.context,
    thumbnailUrl: `${siteUrl}${salon.poster}`,
    contentUrl: `${siteUrl}${salon.video}`,
    uploadDate: "2026-01-01",
    duration: "PT9S",
  };
  return (
    <main id="contenu">
      <ScrollVideoSection
        room={salon}
        height={330}
        chapters={[
          {
            from: 0.06,
            to: 0.32,
            position: "center",
            align: "center",
            title: "LE SALON",
            rule: true,
            tagline: "L'espace où tout commence.",
          },
          {
            from: 0.4,
            to: 0.62,
            position: "bottom-left",
            description: "Un espace pensé pour le confort.",
            meta: ["Pierre", "Chêne", "Laiton"],
          },
          {
            from: 0.66,
            to: 0.84,
            position: "center",
            image: salon.poster,
            caption: "Pierre · Chêne · Laiton — un dialogue de matières",
          },
          {
            from: 0.86,
            to: 0.98,
            position: "bottom-center",
            hint: "Pièce suivante — La Cuisine",
          },
        ]}
      />
      <NextRoomPanel
        roomId="salon"
        heading="La visite continue."
        cta="Entrer dans la cuisine"
      />
      <JsonLd data={videoSchema} />
    </main>
  );
}
