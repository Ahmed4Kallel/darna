import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import AnimatedText from "@/components/AnimatedText";
import { ROOMS } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "Fin de la visite",
  description:
    "La visite de la maison s'achève. Cinq pièces, un parcours — demandez la présentation de la résidence.",
  alternates: { canonical: "/fin" },
  openGraph: {
    title: "DARNA — Fin de la visite",
    description: "Cinq pièces, un parcours.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "DARNA — Fin de la visite" }],
  },
};

export default function FinPage() {
  return (
    <main id="contenu" className="px-6 pb-32 pt-36 md:px-10 md:pt-44">
      <header className="flex flex-col items-center text-center">
        <span className="hairline" aria-hidden />
        <AnimatedText
          as="h1"
          text="La visite s'achève."
          className="mt-8 font-display text-4xl leading-tight text-bone md:text-6xl"
        />
        <AnimatedText
          text="Cinq pièces, un parcours — merci d'avoir parcouru la maison."
          delay={0.25}
          stagger={0.03}
          className="mt-6 max-w-md text-sm leading-relaxed text-sand/85 md:text-base"
        />
      </header>

      <section aria-label="Les cinq pièces de la maison" className="mx-auto mt-20 max-w-5xl">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-5">
          {ROOMS.map((room) => (
            <li key={room.id}>
              <Link
                href={room.path}
                data-cursor
                className="group flex flex-col gap-3"
              >
                <span className="eyebrow text-champagne">
                  {room.index}
                </span>
                <span className="relative aspect-[3/4] overflow-hidden border border-bone/10 bg-coal">
                  <Image
                    src={room.poster}
                    alt={`${room.label} — ${room.description}`}
                    fill
                    sizes="(max-width: 768px) 40vw, 18vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </span>
                <span className="font-display text-lg text-bone transition-colors duration-500 group-hover:text-champagne md:text-xl">
                  {room.label}
                </span>
                <span className="text-xs leading-relaxed text-bone/60">
                  {room.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="eyebrow mt-4 text-right text-bone/60">
          {`00${ROOMS.length}`.slice(-2)} / 05 — pièces visitées
        </p>
      </section>

      <section className="mt-28 flex flex-col items-center gap-8 text-center">
        <span className="hairline" aria-hidden />
        <AnimatedText
          as="h2"
          text="DARNA est une résidence privée."
          className="font-display text-3xl text-bone md:text-5xl"
        />
        <p className="max-w-md text-sm leading-relaxed text-sand/85 md:text-base">
          Architecture, lumière et matière — conçue en 2026. La présentation
          complète de la maison est disponible sur demande.
        </p>
        <Link
          href="mailto:contact@darna.fr?subject=Pr%C3%A9sentation%20de%20la%20maison"
          data-cursor
          className="group mt-2 flex flex-col items-center gap-5"
        >
          <span className="eyebrow text-champagne/90 transition-colors duration-500 group-hover:text-champagne">
            Recevoir la présentation
          </span>
          <span className="font-display text-2xl text-bone/90 transition-all duration-700 group-hover:tracking-[0.28em] group-hover:text-bone md:text-3xl">
            contact@darna.fr
          </span>
          <span
            className="block h-px w-10 bg-champagne/60 transition-all duration-700 group-hover:w-24 group-hover:bg-champagne"
            aria-hidden
          />
        </Link>
      </section>
    </main>
  );
}
