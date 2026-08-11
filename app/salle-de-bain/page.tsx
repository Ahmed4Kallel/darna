import type { Metadata } from "next";
import ScrollVideoSection from "@/components/ScrollVideoSection";
import NextRoomPanel from "@/components/NextRoomPanel";
import JsonLd from "@/components/JsonLd";
import { roomById } from "@/lib/rooms";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "La Salle de Bain",
  description:
    "La salle de bain — chaque détail compte. La lumière, l'eau et la matière en dialogue.",
  alternates: { canonical: "/salle-de-bain" },
  openGraph: {
    title: "DARNA — La Salle de Bain",
    description: "Chaque détail compte.",
    images: [{ url: "/og/salle-de-bain.jpg", width: 1200, height: 630, alt: "DARNA — La Salle de Bain" }],
  },
};

export default function SalleDeBainPage() {
  const bathroom = roomById("salle-de-bain");
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "DARNA — La Salle de Bain",
    description: bathroom.context,
    thumbnailUrl: `${siteUrl}${bathroom.poster}`,
    contentUrl: `${siteUrl}${bathroom.video}`,
    uploadDate: "2026-01-01",
    duration: "PT8S",
  };
  return (
    <main id="contenu">
      <ScrollVideoSection
        room={bathroom}
        height={340}
        chapters={[
          {
            from: 0.06,
            to: 0.32,
            position: "center",
            align: "center",
            title: "LA SALLE DE BAIN",
            rule: true,
            tagline: "Chaque détail compte.",
          },
          {
            from: 0.38,
            to: 0.62,
            position: "bottom-left",
            description: "La lumière, l'eau et la matière en dialogue.",
            meta: ["Travertin", "Eau", "Lumière"],
          },
          {
            from: 0.66,
            to: 0.84,
            position: "center",
            image: bathroom.poster,
            caption: "Travertin · Eau · Lumière — la matière en dialogue",
          },
          {
            from: 0.86,
            to: 0.98,
            position: "bottom-center",
            hint: "Pièce suivante — La Chambre",
          },
        ]}
      />
      <NextRoomPanel
        roomId="salle-de-bain"
        heading="La visite continue."
        cta="Entrer dans la chambre"
      />
      <JsonLd data={videoSchema} />
    </main>
  );
}
