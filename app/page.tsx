import type { Metadata } from "next";
import ScrollVideoSection from "@/components/ScrollVideoSection";
import NextRoomPanel from "@/components/NextRoomPanel";
import JsonLd from "@/components/JsonLd";
import { ROOMS } from "@/lib/rooms";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "L'Entrée",
  description:
    "L'entrée de la maison. Défilez pour entrer — la porte s'ouvre au rythme du scroll.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DARNA — L'Entrée",
    description: "Une maison. Une expérience.",
    images: [
      {
        url: "/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "DARNA — L'Entrée",
      },
    ],
  },
};

const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "DARNA — L'Entrée",
  description: "L'entrée de la maison. Un lieu pensé pour vivre.",
  thumbnailUrl: `${siteUrl}/posters/home.jpg`,
  contentUrl: `${siteUrl}/videos/home.mp4`,
  uploadDate: "2026-01-01",
  duration: "PT15S",
};

export default function HomePage() {
  const home = ROOMS[0];
  return (
    <main id="contenu">
      <ScrollVideoSection
        room={home}
        posterPriority
        height={380}
        chapters={[
          {
            from: 0.1,
            to: 0.34,
            position: "center",
            align: "center",
            title: "LA MAISON",
            rule: true,
            tagline: "Une maison. Une expérience.",
          },
          {
            from: 0.46,
            to: 0.66,
            position: "center",
            align: "center",
            description: "Un lieu pensé pour vivre.",
            meta: ["Résidence privée", "Architecture", "Lumière"],
          },
          {
            from: 0.7,
            to: 0.86,
            position: "center",
            image: home.poster,
            caption: "Cinq pièces, un parcours, une même lumière",
          },
          {
            from: 0.02,
            to: 0.2,
            position: "bottom-center",
            hint: "Scroller pour entrer",
          },
          {
            from: 0.9,
            to: 0.98,
            position: "bottom-center",
            hint: "La visite commence",
          },
        ]}
      />
      <NextRoomPanel
        roomId="home"
        heading="La visite commence."
        cta="Entrer dans le salon"
      />
      <JsonLd data={videoSchema} />
    </main>
  );
}
