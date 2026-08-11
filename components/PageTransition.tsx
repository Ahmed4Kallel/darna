"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { roomByPath } from "@/lib/rooms";

export default function PageTransition() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const pageLabel = (path: string) => {
    if (path === "/fin") return "FIN DE LA VISITE";
    if (path === "/la-maison") return "LA MAISON";
    if (path === "/contact") return "CONTACT";
    return roomByPath(path).title;
  };

  useEffect(() => {
    const overlay = overlayRef.current;
    const label = labelRef.current;
    if (!overlay || !label) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const playWipe = () => {
        label.textContent = pageLabel(pathname);
        const tl = gsap.timeline();
        tl.set(overlay, { pointerEvents: "auto", opacity: 1 })
          .set(label, { opacity: 0, y: 18, letterSpacing: "0.5em" })
          .fromTo(
            overlay,
            { clipPath: "circle(0% at 50% 50%)" },
            {
              clipPath: "circle(141% at 50% 50%)",
              duration: 0.35,
              ease: "power3.inOut",
            },
          )
          .to(
            label,
            {
              opacity: 1,
              y: 0,
              letterSpacing: "0.3em",
              duration: 0.35,
              ease: "power2.out",
            },
            "-=0.2",
          )
          .to(
            overlay,
            {
              clipPath: "circle(0% at 50% 50%)",
              duration: 0.5,
              ease: "power3.inOut",
              delay: 0.2,
            },
          )
          .set(overlay, { pointerEvents: "none", opacity: 0 });
        return tl;
      };

      if (firstRender.current) {
        firstRender.current = false;
        label.textContent = pageLabel(pathname);
        const tl = gsap.timeline();
        tl.set(overlay, { pointerEvents: "none", opacity: 1 })
          .set(label, { opacity: 0, y: 18, letterSpacing: "0.6em" })
          .to(label, {
            opacity: 1,
            y: 0,
            letterSpacing: "0.32em",
            duration: 0.8,
            delay: 0.25,
            ease: "power2.out",
          })
          .to(
            overlay,
            {
              clipPath: "circle(0% at 50% 50%)",
              duration: 0.85,
              ease: "power4.inOut",
            },
            "-=0.15",
          )
          .set(overlay, { opacity: 0 });
        return tl;
      }

      return playWipe();
    }, overlay);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-ink"
      style={{ clipPath: "circle(0% at 50% 50%)" }}
    >
      <div
        ref={labelRef}
        className="font-display text-3xl text-bone md:text-5xl"
      />
    </div>
  );
}
