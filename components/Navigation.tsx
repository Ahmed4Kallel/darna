"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { ROOMS } from "@/lib/rooms";

export default function Navigation() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const hideHeader = gsap.to(header, {
      yPercent: -120,
      duration: 0.45,
      ease: "power3.inOut",
      paused: true,
    });

    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        const hidden = delta > 8 && y > 140;
        if (hidden) hideHeader.play();
        else hideHeader.reverse();
        header.classList.toggle("nav-solid", y > 60);
        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      hideHeader.kill();
    };
  }, []);

  useEffect(() => {
    openRef.current = open;
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (open) {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        overlay,
        { clipPath: "circle(0% at calc(100% - 3.2rem) 3.2rem)" },
        {
          clipPath: "circle(150% at calc(100% - 3.2rem) 3.2rem)",
          duration: 0.8,
          ease: "power4.inOut",
        },
      );
      gsap.fromTo(
        overlay.querySelectorAll("[data-menu-item]"),
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          delay: 0.35,
          ease: "power3.out",
        },
      );
      overlay.querySelector<HTMLElement>("[data-menu-item]")?.focus();
    } else {
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      gsap.to(overlay.querySelectorAll("[data-menu-item]"), {
        yPercent: 40,
        opacity: 0,
        duration: 0.3,
        stagger: 0.02,
        ease: "power2.in",
      });
      gsap.to(overlay, {
        clipPath: "circle(0% at calc(100% - 3.2rem) 3.2rem)",
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => overlay.classList.remove("is-open"),
      });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && openRef.current) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-500"
      >
        <div className="flex items-center justify-between px-6 py-5 md:px-10 md:py-7">
          <Link
            href="/"
            data-cursor
            aria-label="DARNA — Accueil"
            className="group flex items-baseline gap-3"
          >
            <span className="font-display text-xl tracking-[0.42em] text-bone md:text-2xl">
              DARNA
            </span>
            <span className="eyebrow hidden text-bone/60 transition-colors duration-500 group-hover:text-champagne sm:block">
              Résidence privée
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Navigation principale"
          >
            {ROOMS.map((room) => {
              const active = pathname === room.path;
              return (
                <Link
                  key={room.id}
                  href={room.path}
                  data-cursor
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex items-center gap-2 py-1 text-[11px] tracking-[0.32em] transition-colors duration-500 ${
                    active
                      ? "text-champagne"
                      : "text-bone/70 hover:text-bone"
                  }`}
                >
                  <span className="text-[9px] text-bone/55">
                    {room.index}
                  </span>
                  <span className="uppercase">{room.label}</span>
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-500 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            data-cursor
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-overlay"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex h-10 w-10 flex-col items-end justify-center gap-[7px] md:hidden"
          >
            <span
              className={`h-px bg-bone transition-all duration-500 ${
                open ? "w-7 translate-y-1 rotate-45" : "w-7"
              }`}
            />
            <span
              className={`h-px bg-bone transition-all duration-500 ${
                open ? "w-7 -translate-y-1 -rotate-45" : "w-5"
              }`}
            />
          </button>
        </div>
      </header>

      <div
        id="menu-overlay"
        ref={overlayRef}
        inert={!open}
        aria-hidden={open ? "false" : "true"}
        className="fixed inset-0 z-40 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-md"
        style={{ clipPath: "circle(0% at calc(100% - 3.2rem) 3.2rem)" }}
      >
        <div className="flex flex-col gap-2">
          {ROOMS.map((room) => {
            const active = pathname === room.path;
            return (
              <Link
                key={room.id}
                href={room.path}
                data-menu-item
                data-cursor
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 overflow-hidden py-2"
              >
                <span className="text-[10px] tracking-[0.3em] text-champagne/80">
                  {room.index}
                </span>
                <span
                  className={`font-display text-4xl transition-colors duration-500 ${
                    active ? "text-champagne" : "text-bone group-hover:text-champagne"
                  }`}
                >
                  {room.label}
                </span>
              </Link>
            );
          })}
          <div className="mt-8 flex flex-col gap-4 border-t border-bone/10 pt-8">
            <Link
              href="/la-maison"
              data-menu-item
              data-cursor
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-4"
            >
              <span className="text-[10px] tracking-[0.3em] text-champagne/80">
                —
              </span>
              <span className="eyebrow text-bone transition-colors duration-500 group-hover:text-champagne">
                La Maison
              </span>
            </Link>
            <Link
              href="/contact"
              data-menu-item
              data-cursor
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-4"
            >
              <span className="text-[10px] tracking-[0.3em] text-champagne/80">
                —
              </span>
              <span className="eyebrow text-bone transition-colors duration-500 group-hover:text-champagne">
                Contact
              </span>
            </Link>
          </div>
        </div>
        <p className="eyebrow mt-14 text-bone/60">Paris — Résidence privée</p>
      </div>
    </>
  );
}
