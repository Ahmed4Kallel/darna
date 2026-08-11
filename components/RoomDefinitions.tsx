"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { ROOMS } from "@/lib/rooms";

export default function RoomDefinitions() {
  const pathname = usePathname();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const items = panel.querySelectorAll<HTMLElement>("[data-def-item]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, x: -16 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.06,
          delay: 1.15,
          ease: "power3.out",
        },
      );
    }, panel);

    return () => ctx.revert();
  }, []);

  return (
    <aside
      ref={panelRef}
      aria-label="Index des pièces de la maison"
      className="fixed left-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-7 md:flex xl:left-10"
    >
      {ROOMS.map((room) => {
        const active = room.path === pathname;
        return (
          <Link
            key={room.id}
            href={room.path}
            data-def-item
            data-cursor
            aria-label={`${room.label} — ${room.description}`}
            aria-current={active ? "page" : undefined}
            className="group flex w-44 flex-col gap-1.5"
          >
            <span
              className={`eyebrow transition-colors duration-500 ${
                active
                  ? "text-champagne"
                  : "text-bone/55 group-hover:text-bone/80"
              }`}
            >
              {room.index}
            </span>
            <span
              className={`text-[11px] uppercase tracking-[0.3em] transition-colors duration-500 ${
                active ? "text-bone" : "text-bone/60 group-hover:text-bone/85"
              }`}
            >
              {room.label}
            </span>
            <span
              className={`line-clamp-2 text-[11px] leading-relaxed transition-colors duration-500 ${
                active
                  ? "text-bone/70"
                  : "text-bone/55 group-hover:text-bone/75"
              }`}
            >
              {room.description}
            </span>
            <span
              aria-hidden
              className={`mt-1.5 h-px bg-champagne/50 transition-all duration-500 ${
                active ? "w-8" : "w-0 group-hover:w-8"
              }`}
            />
          </Link>
        );
      })}
    </aside>
  );
}
