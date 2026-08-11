"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { Room } from "@/lib/rooms";

export type ChapterPosition =
  | "center"
  | "bottom-left"
  | "bottom-center"
  | "left-center"
  | "top-left"
  | "top-center";

export interface Chapter {
  from: number;
  to: number;
  position?: ChapterPosition;
  align?: "left" | "center" | "right";
  title?: string;
  rule?: boolean;
  tagline?: string;
  description?: string;
  meta?: string[];
  hint?: string;
  image?: string;
  caption?: string;
}

interface ScrollVideoSectionProps {
  room: Room;
  chapters?: Chapter[];
  height?: number;
  overlay?: boolean;
  autoLoad?: boolean;
  posterPriority?: boolean;
  className?: string;
  children?: ReactNode;
}

const POSITION_CLASSES: Record<ChapterPosition, string> = {
  center: "items-center justify-center",
  "bottom-left": "items-end justify-start pb-[14vh] pl-[16vw] pr-[18vw]",
  "bottom-center": "items-end justify-center pb-[14vh] px-6",
  "left-center": "items-center justify-start pl-[16vw] pr-[22vw]",
  "top-left": "items-start justify-start pt-[20vh] pl-[16vw] pr-[24vw]",
  "top-center": "items-start justify-center pt-[20vh] px-6",
};

const ALIGN_CLASSES = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const CHAPTER_THEME = {
  light: {
    text: "text-bone",
    hint: "text-bone/60",
  },
  dark: {
    text: "text-ink",
    hint: "text-ink/60",
  },
};

const SECTION_DEFAULT_HEIGHT = 330;

export default function ScrollVideoSection({
  room,
  chapters = [],
  height = SECTION_DEFAULT_HEIGHT,
  overlay = true,
  autoLoad = false,
  posterPriority = false,
  className = "",
  children,
}: ScrollVideoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);

  const [staticMode, setStaticMode] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const stateRef = useRef({
    ready: false,
    failed: false,
    duration: 0,
    progress: 0,
    videoLoaded: false,
    seeked: false,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!section || !frame || !video) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || staticMode) return;

    let rafId = 0;
    let currentProgress = 0;

    const loadVideo = () => {
      const state = stateRef.current;
      if (state.videoLoaded || state.failed) return;
      state.videoLoaded = true;
      video.preload = "auto";
      video.load();
    };

    if (autoLoad) loadVideo();

    const ctx = gsap.context(() => {
      const targets = chapters.map((_, i) => ({
        title: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="title"]`,
        ),
        rule: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="rule"]`,
        ),
        tagline: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="tagline"]`,
        ),
        description: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="description"]`,
        ),
        meta: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="meta"]`,
        ),
        hint: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="hint"]`,
        ),
        image: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="image"]`,
        ),
        caption: section.querySelector<HTMLElement>(
          `[data-chapter="${i}"] [data-el="caption"]`,
        ),
      }));

      const progressEl = section.querySelector<HTMLElement>(
        "[data-progress]",
      );
      const loadingEl = section.querySelector<HTMLElement>(
        "[data-loading]",
      );

      const tl = gsap.timeline({ paused: true });

      chapters.forEach((chapter, i) => {
        const group = Object.values(targets[i]).filter(
          (el): el is HTMLElement => el !== null,
        );
        const windowSize = Math.max(chapter.to - chapter.from, 0.08);
        const enterDuration = windowSize * 0.45;
        const exitDuration = windowSize * 0.4;
        const exitStart = chapter.from + windowSize * 0.5;

        gsap.set(group, { opacity: 0, y: 44 });

        tl.to(
          group,
          {
            opacity: 1,
            y: 0,
            duration: enterDuration,
            stagger: 0.035,
            ease: "power2.out",
          },
          chapter.from,
        );

        tl.to(
          group,
          {
            opacity: 0,
            y: -36,
            duration: exitDuration,
            stagger: 0.035,
            ease: "power2.in",
          },
          exitStart,
        );
      });

      if (progressEl) {
        gsap.set(progressEl, { width: 0 });
        tl.to(
          progressEl,
          { width: "100%", duration: 1, ease: "none" },
          0,
        );
      }

      if (loadingEl) {
        gsap.set(loadingEl, { opacity: 1 });
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        animation: tl,
        onUpdate: (self) => {
          currentProgress = self.progress;
        },
        onEnter: () => {
          if (!autoLoad) loadVideo();
        },
        onEnterBack: () => {
          if (!autoLoad) loadVideo();
        },
      });
    }, section);

    const onLoadedMetadata = () => {
      const duration = Number.isFinite(video.duration)
        ? video.duration
        : 10;
      stateRef.current.duration = duration;
      try {
        video.currentTime = 0.001;
      } catch {
        /* noop */
      }
    };

    const onLoadedData = () => {
      stateRef.current.ready = true;
      if (stateRef.current.seeked) setReady(true);
    };

    const onSeeked = () => {
      stateRef.current.seeked = true;
      if (stateRef.current.ready) setReady(true);
    };

    const onError = () => {
      stateRef.current.failed = true;
      setFailed(true);
      setStaticMode(true);
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("error", onError);

    const touchDevice = window.matchMedia("(hover: none)").matches;
    let seekFrame = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const state = stateRef.current;
      if (!state.ready || state.failed || document.hidden) return;
      const videoEl = videoRef.current;
      if (!videoEl || state.duration <= 0) return;
      if (touchDevice) {
        seekFrame++;
        if (seekFrame % 2 !== 0) return;
      }

      state.progress = currentProgress;
      const target = currentProgress * state.duration;
      const current = videoEl.currentTime;
      const delta = target - current;
      if (Math.abs(delta) > 0.02) {
        try {
          videoEl.currentTime = current + delta * 0.5;
        } catch {
          /* noop */
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    const onLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", onLoad);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onLoad);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("error", onError);
      ctx.revert();
    };
  }, [chapters, autoLoad, staticMode]);

  const theme = CHAPTER_THEME[room.theme] ?? CHAPTER_THEME.light;
  const firstTitleIndex = chapters.findIndex((chapter) => chapter.title);

  return (
    <section
      ref={sectionRef}
      className={`cinema-section ${staticMode ? "cinema-static" : ""} ${className}`}
      style={{ "--section-h": `${height}vh` } as CSSProperties}
      aria-label={room.label}
      suppressHydrationWarning
    >
      <div ref={frameRef} className="cinema-frame">
        <Image
          ref={posterRef}
          src={room.poster}
          alt=""
          aria-hidden
          draggable={false}
          fill
          sizes="100vw"
          loading={posterPriority ? "eager" : "lazy"}
          fetchPriority={posterPriority ? "high" : "low"}
          className={`cinema-poster object-contain ${ready || failed ? "opacity-0" : "opacity-100"}`}
        />
        <video
          ref={videoRef}
          className="absolute inset-0 z-0 h-full w-full object-contain"
          muted
          playsInline
          disablePictureInPicture
          preload={autoLoad ? "auto" : "none"}
          tabIndex={-1}
          aria-label={`Film — ${room.label}`}
        >
          <source src={room.videoWebm} type="video/webm" />
          <source src={room.video} type="video/mp4" />
        </video>
        {overlay && (
          <div className="cinema-vignette pointer-events-none absolute inset-0 z-10" />
        )}
        {overlay && <div className="cinema-grain" aria-hidden />}

        <div className="chapter-stack z-20">
          {chapters.map((chapter, i) => {
            const position = chapter.position ?? "center";
            const align = chapter.align ?? "left";
            const HeadingTag = i === firstTitleIndex ? "h1" : "h2";
            return (
              <div
                key={i}
                data-chapter={i}
                className={`chapter flex ${POSITION_CLASSES[position]}`}
              >
                <div
                  className={`chapter-content flex flex-col ${ALIGN_CLASSES[align]} ${theme.text} ${position === "center" ? "items-center" : ""}`}
                >
                  {chapter.title && (
                    <HeadingTag
                      data-el="title"
                      className="font-display text-[clamp(2.75rem,9vw,8rem)] leading-[0.94] tracking-[0.05em]"
                    >
                      {chapter.title}
                    </HeadingTag>
                  )}
                  {chapter.rule && (
                    <span data-el="rule" className="hairline my-6" />
                  )}
                  {chapter.tagline && (
                    <p
                      data-el="tagline"
                      className="mt-1 text-lg leading-snug text-current/85 md:text-2xl"
                    >
                      {chapter.tagline}
                    </p>
                  )}
                  {chapter.description && (
                    <p
                      data-el="description"
                      className="mt-6 max-w-md text-[11px] uppercase tracking-[0.3em] text-current/70 md:text-xs"
                    >
                      {chapter.description}
                    </p>
                  )}
                  {chapter.meta && chapter.meta.length > 0 && (
                    <p
                      data-el="meta"
                      className="eyebrow mt-8 flex items-center gap-3 text-current/55"
                    >
                      {chapter.meta.map((item, j) => (
                        <span key={item} className="flex items-center gap-3">
                          {j > 0 && <span aria-hidden>·</span>}
                          {item}
                        </span>
                      ))}
                    </p>
                  )}
                  {chapter.image && (
                    <div
                      data-el="image"
                      className="relative mt-2 aspect-[3/4] h-[46vh] max-w-[82vw] overflow-hidden border border-bone/15 bg-coal md:h-[58vh]"
                    >
                      <Image
                        src={chapter.image}
                        alt=""
                        aria-hidden
                        draggable={false}
                        fill
                        sizes="40vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  {chapter.caption && (
                    <p
                      data-el="caption"
                      className="eyebrow mt-4 text-current/60"
                    >
                      {chapter.caption}
                    </p>
                  )}
                  {chapter.hint && (
                    <p
                      data-el="hint"
                      className={`eyebrow ${theme.hint}`}
                    >
                      {chapter.hint}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
          {children}
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-bone/15"
          aria-hidden
        >
          <div data-progress className="h-full bg-champagne/80" />
        </div>

        <div
          className={`pointer-events-none absolute bottom-7 right-6 z-30 transition-opacity duration-700 md:right-10 ${ready || failed || staticMode ? "opacity-0" : "opacity-100"}`}
          aria-hidden
        >
          <span data-loading className="eyebrow text-bone/60">
            Chargement de la scène
          </span>
        </div>
      </div>
    </section>
  );
}
