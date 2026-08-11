import type { Metadata } from "next";
import ScrollVideoSection from "@/components/ScrollVideoSection";
import NextRoomPanel from "@/components/NextRoomPanel";
import JsonLd from "@/components/JsonLd";
import { roomById } from "@/lib/rooms";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "La Cuisine",
  description:
    "La cuisine — l'élégance du quotidien. Marbre, bois et laiton, la matière au service du geste.",
  alternates: { canonical: "/cuisine" },
  openGraph: {
    title: "DARNA — La Cuisine",
    description: "L'élégance du quotidien.",
    images: [{ url: "/og/cuisine.jpg", width: 1200, height: 630, alt: "DARNA — La Cuisine" }],
  },
};

export default function CuisinePage() {
  const cuisine = roomById("cuisine");
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "DARNA — La Cuisine",
    description: cuisine.context,
    thumbnailUrl: `${siteUrl}${cuisine.poster}`,
    contentUrl: `${siteUrl}${cuisine.video}`,
    uploadDate: "2026-01-01",
    duration: "PT11S",
  };
  return (
    <main id="contenu">
      <ScrollVideoSection
        room={cuisine}
        height={340}
        chapters={[
          {
            from: 0.06,
            to: 0.32,
            position: "center",
            align: "center",
            title: "LA CUISINE",
            rule: true,
            tagline: "L'élégance du quotidien.",
          },
          {
            from: 0.38,
            to: 0.64,
            position: "bottom-left",
            description: "Marbre. Bois. Laiton. La matière au service du geste.",
            meta: ["Marbre", "Chêne", "Acier"],
          },
          {
            from: 0.68,
            to: 0.84,
            position: "center",
            image: cuisine.poster,
            caption: "Marbre · Chêne · Acier — la matière au service du geste",
          },
          {
            from: 0.86,
            to: 0.98,
            position: "bottom-center",
            hint: "Pièce suivante — La Salle de Bain",
          },
        ]}
      />
      <NextRoomPanel
        roomId="cuisine"
        heading="La visite continue."
        cta="Entrer dans la salle de bain"
      />
      <JsonLd data={videoSchema} />
    </main>
  );
}
