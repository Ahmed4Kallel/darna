"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!fine || reduced) return;

    document.documentElement.classList.add("has-custom-cursor");

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.18, ease: "power3" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.18, ease: "power3" });
    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.42,
      ease: "power3",
    });
    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.42,
      ease: "power3",
    });

    const onMove = (event: MouseEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    };

    const onLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    };

    const isInteractive = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return (
        target.closest("a, button, [data-cursor], [role='button']") !== null
      );
    };

    const onOver = (event: MouseEvent) => {
      const expanded = isInteractive(event.target);
      gsap.to(ring, {
        scale: expanded ? 2.2 : 1,
        backgroundColor: expanded
          ? "rgba(200, 184, 154, 0.12)"
          : "rgba(200, 184, 154, 0)",
        duration: 0.35,
        ease: "power2.out",
      });
      gsap.to(dot, {
        scale: expanded ? 0.4 : 1,
        duration: 0.35,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("has-custom-cursor");
      gsap.killTweensOf([dot, ring]);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 rounded-full bg-champagne mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] h-9 w-9 rounded-full border border-champagne/50 mix-blend-difference"
      />
    </>
  );
}
