import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-bone/10 bg-ink px-6 py-10 md:px-10">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-lg tracking-[0.42em] text-bone">
            DARNA
          </span>
          <span className="eyebrow text-bone/60">Résidence privée</span>
        </div>
        <nav aria-label="Navigation pied de page" className="flex flex-wrap gap-x-8 gap-y-3">
          <Link
            href="/la-maison"
            className="eyebrow text-bone/60 transition-colors duration-500 hover:text-champagne"
          >
            La Maison
          </Link>
          <Link
            href="/contact"
            className="eyebrow text-bone/60 transition-colors duration-500 hover:text-champagne"
          >
            Contact
          </Link>
          <Link
            href="/fin"
            className="eyebrow text-bone/60 transition-colors duration-500 hover:text-champagne"
          >
            Fin de la visite
          </Link>
        </nav>
        <div className="flex flex-col gap-1 text-right">
          <a
            href="mailto:contact@darna.fr"
            className="eyebrow text-bone/60 transition-colors duration-500 hover:text-champagne"
          >
            contact@darna.fr
          </a>
          <span className="eyebrow text-bone/60">
            Paris — © {new Date().getFullYear()} DARNA
          </span>
        </div>
      </div>
    </footer>
  );
}
