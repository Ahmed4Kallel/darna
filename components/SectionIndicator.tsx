"use client";

import { usePathname } from "next/navigation";
import { ROOMS, roomByPath } from "@/lib/rooms";

export default function SectionIndicator() {
  const pathname = usePathname();
  const current = roomByPath(pathname);
  const currentIndex = ROOMS.findIndex((room) => room.path === pathname);

  return (
    <>
      <div
        className="pointer-events-none fixed bottom-6 left-6 z-40 flex items-center gap-3 md:hidden"
        aria-hidden
      >
        <span className="eyebrow text-bone/70">
          {current.index}
          <span className="text-bone/55"> / 05</span>
        </span>
        <span className="h-px w-6 bg-bone/30" />
        <span className="eyebrow text-bone/60">{current.label}</span>
      </div>

      <div
        className="pointer-events-none fixed bottom-6 left-7 z-40 hidden items-center gap-3 md:flex"
        aria-hidden
      >
        <span className="eyebrow text-bone/55">Résidence privée</span>
        <span className="h-px w-8 bg-bone/20" />
        <span className="eyebrow text-bone/70">
          {`${currentIndex + 1}`.padStart(2, "0")} / 05
        </span>
      </div>
    </>
  );
}
