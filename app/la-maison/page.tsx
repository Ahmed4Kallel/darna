import type { Metadata } from "next";
import Image from "next/image";
import AnimatedText from "@/components/AnimatedText";
import { roomById } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "La Maison",
  description:
    "DARNA — une résidence privée, un parcours en cinq pièces. Architecture, lumière et matière.",
  alternates: { canonical: "/la-maison" },
  openGraph: {
    title: "DARNA — La Maison",
    description: "Architecture, lumière et matière.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "DARNA — La Maison" }],
  },
};

export default function LaMaisonPage() {
  const home = roomById("home");
  return (
    <main id="contenu" className="px-6 pb-32 pt-36 md:px-10 md:pt-44">
      <header className="flex flex-col items-center text-center">
        <span className="hairline" aria-hidden />
        <AnimatedText
          as="h1"
          text="La Maison"
          className="mt-8 font-display text-4xl leading-tight text-bone md:text-6xl"
        />
        <AnimatedText
          text="DARNA — Résidence privée, 2026"
          delay={0.25}
          stagger={0.03}
          className="eyebrow mt-6 text-sand/85"
        />
      </header>

      <div className="mx-auto mt-20 grid max-w-5xl gap-14 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[3/4] overflow-hidden border border-bone/10 bg-coal">
          <Image
            src={home.poster}
            alt="L’entrée de la maison DARNA"
            fill
            sizes="(max-width: 768px) 90vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-8">
          <section aria-label="Le projet" className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-sand/90 md:text-base">
              DARNA est une résidence privée conçue comme un film dont le
              défilement devient la               caméra. Cinq pièces, un parcours, une même
              lumière — de l’entrée au salon, de la cuisine à la salle de bain,
              jusqu’à la chambre.
            </p>
            <p className="text-sm leading-relaxed text-sand/90 md:text-base">
              Chaque pièce raconte une matière : la pierre et le chêne du
              salon, le marbre et l’acier de la cuisine, le travertin et l’eau
              de la salle de bain, le lin et le noyer de la chambre.
            </p>
            <p className="text-sm leading-relaxed text-sand/90 md:text-base">
              La visite se parcourt pièce par pièce, au rythme du scroll. Le
              calme est le matériau principal.
            </p>
          </section>
          <ul aria-label="Les matières de la maison" className="flex flex-col gap-3">
            {[
              "Pierre · Chêne · Laiton",
              "Marbre · Chêne · Acier",
              "Travertin · Eau · Lumière",
              "Lin · Noyer · Silence",
            ].map((matiere) => (
              <li key={matiere} className="eyebrow text-bone/70">
                {matiere}
              </li>
            ))}
          </ul>
          <p className="eyebrow text-bone/55">
            Architecture · Lumière · Résidence privée — Paris
          </p>
        </div>
      </div>
    </main>
  );
}
