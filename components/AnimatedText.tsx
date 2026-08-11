"use client";

import { useEffect, useRef } from "react";
import type { ElementType } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface AnimatedTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: Element | null;
}

export default function AnimatedText({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.04,
  trigger,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = Array.from(
      el.querySelectorAll<HTMLElement>("[data-word]"),
    );
    if (words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.set(words, { yPercent: 120 });
      ScrollTrigger.create({
        trigger: trigger ?? el,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(words, {
            yPercent: 0,
            duration: 1.15,
            stagger,
            delay,
            ease: "power4.out",
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, trigger]);

  return (
    <Tag ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="reveal-mask"
          aria-hidden
        >
          <span data-word className="reveal-word">
            {word}
          </span>
          {i < text.split(" ").length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
