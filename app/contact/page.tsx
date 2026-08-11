import type { Metadata } from "next";
import Link from "next/link";
import AnimatedText from "@/components/AnimatedText";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez DARNA — résidence privée. Présentation complète de la maison sur demande.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "DARNA — Contact",
    description: "Une maison. Une expérience.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "DARNA — Contact" }],
  },
};

export default function ContactPage() {
  return (
    <main id="contenu" className="px-6 pb-32 pt-36 md:px-10 md:pt-44">
      <header className="flex flex-col items-center text-center">
        <span className="hairline" aria-hidden />
        <AnimatedText
          as="h1"
          text="Contact"
          className="mt-8 font-display text-4xl leading-tight text-bone md:text-6xl"
        />
        <AnimatedText
          text="La présentation complète de la maison est disponible sur demande."
          delay={0.25}
          stagger={0.03}
          className="mt-6 max-w-md text-sm leading-relaxed text-sand/85 md:text-base"
        />
      </header>

      <div className="mx-auto mt-20 grid max-w-4xl gap-16 md:grid-cols-2">
        <section aria-label="Coordonnées" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="eyebrow text-bone/60">Écrivez-nous</span>
            <a
              href="mailto:contact@darna.fr"
              data-cursor
              className="font-display text-xl text-bone transition-colors duration-500 hover:text-champagne md:text-2xl"
            >
              contact@darna.fr
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="eyebrow text-bone/60">La maison</span>
            <span className="text-sm leading-relaxed text-sand/85">
              Paris — Résidence privée
            </span>
          </div>
          <Link
            href="/"
            data-cursor
            className="group flex items-center gap-3"
          >
            <span className="eyebrow text-champagne/90 transition-colors duration-500 group-hover:text-champagne">
              Revenir à l’entrée
            </span>
            <span
              className="block h-px w-10 bg-champagne/60 transition-all duration-700 group-hover:w-16 group-hover:bg-champagne"
              aria-hidden
            />
          </Link>
        </section>

        <form
          action="mailto:contact@darna.fr"
          method="post"
          encType="text/plain"
          aria-label="Formulaire de contact"
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-nom" className="eyebrow text-bone/60">
              Nom
            </label>
            <input
              id="contact-nom"
              name="nom"
              type="text"
              required
              autoComplete="name"
              className="border-b border-bone/20 bg-transparent py-3 text-sm text-bone outline-none transition-colors duration-500 placeholder:text-bone/40 focus:border-champagne"
              placeholder="Votre nom"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-email" className="eyebrow text-bone/60">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="border-b border-bone/20 bg-transparent py-3 text-sm text-bone outline-none transition-colors duration-500 placeholder:text-bone/40 focus:border-champagne"
              placeholder="votre@email.fr"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-message" className="eyebrow text-bone/60">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className="resize-none border-b border-bone/20 bg-transparent py-3 text-sm text-bone outline-none transition-colors duration-500 placeholder:text-bone/40 focus:border-champagne"
              placeholder="Votre message"
            />
          </div>
          <button
            type="submit"
            data-cursor
            className="group flex items-center gap-4 self-start py-1"
          >
            <span className="eyebrow text-champagne transition-colors duration-500 group-hover:text-champagne">
              Envoyer
            </span>
            <span
              className="block h-px w-10 bg-champagne/60 transition-all duration-700 group-hover:w-16 group-hover:bg-champagne"
              aria-hidden
            />
          </button>
        </form>
      </div>
    </main>
  );
}
