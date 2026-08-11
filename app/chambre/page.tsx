import type { Metadata } from "next";
import ScrollVideoSection from "@/components/ScrollVideoSection";
import NextRoomPanel from "@/components/NextRoomPanel";
import JsonLd from "@/components/JsonLd";
import { roomById } from "@/lib/rooms";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "La Chambre",
  description:
    "La chambre — le calme après la lumière. Un espace pensé pour se retrouver.",
  alternates: { canonical: "/chambre" },
  openGraph: {
    title: "DARNA — La Chambre",
    description: "Le calme après la lumière.",
    images: [
      {
        url: "/og/chambre.jpg",
        width: 1200,
        height: 630,
        alt: "DARNA — La Chambre",
      },
    ],
  },
};

export default function ChambrePage() {
  const chambre = roomById("chambre");
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "DARNA — La Chambre",
    description: chambre.context,
    thumbnailUrl: `${siteUrl}${chambre.poster}`,
    contentUrl: `${siteUrl}${chambre.video}`,
    uploadDate: "2026-01-01",
    duration: "PT9S",
  };
  return (
    <main id="contenu">
      <ScrollVideoSection
        room={chambre}
        height={360}
        chapters={[
          {
            from: 0.06,
            to: 0.34,
            position: "center",
            align: "center",
            title: "LA CHAMBRE",
            rule: true,
            tagline: "Le calme après la lumière.",
          },
          {
            from: 0.42,
            to: 0.64,
            position: "bottom-left",
            description: "Un espace pensé pour se retrouver.",
            meta: ["Lin", "Noyer", "Silence"],
          },
          {
            from: 0.68,
            to: 0.84,
            position: "center",
            image: chambre.poster,
            caption: "Lin · Noyer · Silence — la dernière scène",
          },
          {
            from: 0.86,
            to: 0.98,
            position: "bottom-center",
            hint: "La visite s'achève",
          },
        ]}
      />
      <NextRoomPanel
        roomId="chambre"
        heading="La visite s'achève."
        cta="Découvrir le final"
        finale
      />
      <JsonLd data={videoSchema} />
    </main>
  );
}
