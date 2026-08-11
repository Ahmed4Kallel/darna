"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AnimatedText from "@/components/AnimatedText";
import { roomById } from "@/lib/rooms";
import type { RoomId } from "@/lib/rooms";

interface NextRoomPanelProps {
  roomId: RoomId;
  heading: string;
  cta: string;
  finale?: boolean;
}

export default function NextRoomPanel({
  roomId,
  heading,
  cta,
  finale = false,
}: NextRoomPanelProps) {
  const router = useRouter();
  const room = roomById(roomId);
  const next = finale
    ? { path: "/fin", index: "06", label: "Épilogue", title: "LE FINAL" }
    : { path: roomById(room.next).path, index: roomById(room.next).index, label: roomById(room.next).label, title: roomById(room.next).title };
  const timerRef = useRef<number | null>(null);
  const routerRef = useRef(router);
  const [entering, setEntering] = useState(false);
  const [gateDelay] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches
        ? 900
        : 650,
  );

  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  useEffect(() => {
    const target = next.path;
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 56;
    const cancel = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
        setEntering(false);
      }
    };
    const arm = () => {
      if (timerRef.current !== null) return;
      setEntering(true);
      timerRef.current = window.setTimeout(() => {
        routerRef.current.push(target);
      }, gateDelay);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) {
        if (atBottom()) arm();
      } else {
        cancel();
      }
    };
    const onTouchMove = () => {
      if (atBottom()) arm();
    };
    const onScroll = () => {
      if (!atBottom()) cancel();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [next.path, gateDelay]);

  return (
    <>
      <section className="relative flex min-h-[70vh] flex-col items-center justify-center gap-10 bg-ink px-6 py-32 text-center">
        <span className="hairline" aria-hidden />
        <AnimatedText
          as="h2"
          text={heading}
          className="font-display text-4xl leading-tight text-bone md:text-6xl"
        />
        <AnimatedText
          text={`Pièce ${next.index} — ${next.label}`}
          delay={0.25}
          stagger={0.03}
          className="eyebrow text-sand/85"
        />
        <Link
          href={next.path}
          data-cursor
          className="group mt-2 flex flex-col items-center gap-5"
        >
          <span className="eyebrow text-champagne/90 transition-colors duration-500 group-hover:text-champagne">
            {cta}
          </span>
          <span className="font-display text-2xl text-bone/90 transition-all duration-700 group-hover:tracking-[0.28em] group-hover:text-bone md:text-4xl">
            {next.title}
          </span>
          <span
            className="block h-px w-10 bg-champagne/60 transition-all duration-700 group-hover:w-24 group-hover:bg-champagne"
            aria-hidden
          />
        </Link>
      </section>

      <div
        aria-hidden
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-9 transition-opacity duration-500 ${
          entering ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="eyebrow text-champagne">
            Entrer dans la pièce suivante
          </span>
          <span className="font-display text-2xl text-bone md:text-3xl">
            {next.title}
          </span>
          <span className="h-px w-16 bg-champagne/70" aria-hidden />
        </div>
      </div>
    </>
  );
}
