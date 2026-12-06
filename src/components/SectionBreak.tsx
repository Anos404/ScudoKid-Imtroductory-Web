"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "@/context/ThemeContext";

export default function SectionBreak() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { theme } = useTheme();

  const text =
    "Safety shouldn't feel intrusive. Scudo protects children, women, and elderly loved ones with respectful boundaries, instant SOS response, and proactive AI care.";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const chars = heading.querySelectorAll<HTMLSpanElement>(".tf-char");
    if (!chars.length) return;

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isDark = theme === "dark";
    const initialBase = isDark ? "#94a3b8" : "#111111";
    const midColor = isDark ? "#64748b" : "#aaaaaa";
    const highlightColor = isDark ? "#34D399" : "#2D8B8B";

    gsap.set(chars, { color: initialBase, clearProps: "opacity" });

    if (isReduced) {
      const anim = gsap.to(chars, {
        color: highlightColor,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "bottom 85%",
          scrub: 0.6,
        },
      });
      return () => {
        anim.kill();
      };
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        end: "bottom 85%",
        scrub: 0.6,
      },
    });

    tl.to(chars, {
      color: midColor,
      opacity: 0.65,
      duration: 4.2,
      stagger: 0.5,
      ease: "sine.inOut",
    });

    tl.to(
      chars,
      {
        color: highlightColor,
        opacity: 1,
        duration: 5,
        stagger: 0.5,
        ease: "sine.inOut",
      },
      "+=0.6"
    );

    return () => {
      tl.kill();
    };
  }, [theme]);

  const words = text.split(" ");

  return (
    <section
      id="scudo-section-break"
      ref={sectionRef}
      className="relative min-h-[75vh] md:min-h-screen w-full bg-white dark:bg-[#070F0F] transition-colors duration-500 flex items-center justify-center py-16 md:py-0"
    >
      <div className="md:sticky md:top-0 flex w-full md:h-screen items-center justify-center overflow-x-hidden px-5 sm:px-8">
        <div className="tf-text-wrapper relative z-10 mx-auto text-center w-full max-w-5xl">
          <h3
            ref={headingRef}
            className="tf-heading leading-[1.35] tracking-[-0.03em] font-heading !font-medium text-[clamp(1.65rem,4.2vw,4rem)]"
            style={{ opacity: 1 }}
          >
            {words.map((word, wIdx) => (
              <React.Fragment key={wIdx}>
                <span className="inline-block whitespace-nowrap">
                  {word.split("").map((char, cIdx) => (
                    <span
                      key={cIdx}
                      className="tf-char inline-block text-[#111111] dark:text-slate-400"
                      style={{ willChange: "color, opacity" }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
                {wIdx < words.length - 1 && (
                  <span
                    className="tf-char inline-block text-[#111111] dark:text-slate-400"
                    style={{ whiteSpace: "pre" }}
                  >
                    {" "}
                  </span>
                )}
              </React.Fragment>
            ))}
          </h3>
        </div>
      </div>
    </section>
  );
}
