"use client";

import React, { useEffect, useRef, useState } from "react";
import ArrowButton from "./ui/ArrowButton";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Story {
  name: string;
  meta: string;
  quote: string;
  image: string;
}

const STORIES: Story[] = [
  {
    name: "Sarah Jenkins",
    meta: "Parent of 2 · Child Digital Wellness Pilot",
    quote:
      "“The non-punitive approach completely transformed our household dynamic. Instead of fighting over hard screen locks, my 10-year-old takes pride in maintaining his 6-day habit streak to earn his Flappy Bird mini-game rewards.”",
    image: "/assets/media/sarah.421om4_1rin5r.webp",
  },
  {
    name: "Ayesha Siddiqui",
    meta: "Working Woman & Commuter · Women's Safety Pilot",
    quote:
      "“Commuting home after late shifts used to make my family anxious. With Scudo's safe commute corridor and one-tap silent SOS, my trusted circle knows I'm safe—and can reach my live GPS in under 45 seconds if anything feels wrong.”",
    image: "/assets/media/priya.2x66i3s4enqsw.webp",
  },
  {
    name: "Dr. Farooq Ahmed",
    meta: "Family Caregiver · Old Age & Child Protection",
    quote:
      "“Scudo protects both my 76-year-old father and my son in one portal. When Dad's phone showed unusual prolonged inactivity one afternoon, Scudo's Isolation Forest alert notified me immediately—while keeping my son's screen habits balanced.”",
    image: "/assets/media/james.3q2ap-0j9ziko.webp",
  },
  {
    name: "Dr. Tariq Memon",
    meta: "Academic Advisor · Inclusive Safety AI Research",
    quote:
      "“Scudo proves that sophisticated AI safety for children, women, and senior citizens shouldn't be a privilege limited to high-income nations. It is built for accessibility, privacy, and genuine family trust.”",
    image: "/assets/media/daniel.2nbusuabhs95u.webp",
  },
  {
    name: "Marcus Vance",
    meta: "Multi-Generation Household · Guardian Hub User",
    quote:
      "“Managing safe zones for school, my wife's evening commute, and my elderly mother's neighborhood walk in one place—alongside Gemini's plain-language weekly digests—gives our entire family peace of mind.”",
    image: "/assets/media/marcus.3kzcdjovw68uj.webp",
  },
];

export default function Stories() {
  const [current, setCurrent] = useState(0);
  const zCounterRef = useRef(1);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stripWrapperRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const imageRefs = useRef<HTMLDivElement[]>([]);
  const textRefs = useRef<HTMLDivElement[]>([]);

  const D = STORIES.length;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    [headingRef.current, paragraphRef.current, cardRef.current, stripWrapperRef.current].forEach(
      (el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: isReduced ? 0 : 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    );
  }, []);

  const goTo = (index: number) => {
    const next = ((index % D) + D) % D;
    if (next === current) return;

    const prev = current;
    setCurrent(next);

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clipActive = "inset(0%)";
    const clipIdle = "inset(50%)";

    const nextImg = imageRefs.current[next];
    const prevText = textRefs.current[prev];
    const nextText = textRefs.current[next];

    if (isReduced) {
      imageRefs.current.forEach((im, i) => {
        if (im) im.style.clipPath = i === next ? clipActive : clipIdle;
      });
      textRefs.current.forEach((t, i) => {
        if (t) {
          t.style.opacity = i === next ? "1" : "0";
          t.style.visibility = i === next ? "visible" : "hidden";
        }
      });
      return;
    }

    if (nextImg) {
      zCounterRef.current++;
      gsap.set(nextImg, { zIndex: zCounterRef.current, clipPath: clipIdle, autoAlpha: 1 });
      gsap.to(nextImg, {
        clipPath: clipActive,
        duration: 0.6,
        ease: "power2.inOut",
        overwrite: "auto",
      });
    }

    if (prevText) {
      gsap.to(prevText, { autoAlpha: 0, duration: 0.24, ease: "power2.in" });
    }

    if (nextText) {
      gsap.fromTo(
        nextText,
        { autoAlpha: 0, y: 15 },
        { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.24, ease: "power3.out", overwrite: "auto" }
      );
    }
  };

  return (
    <section
      id="stories"
      className="relative w-full overflow-hidden bg-white dark:bg-[#070F0F] py-16 md:py-[7%] text-black dark:text-white transition-colors duration-500"
    >
      <div className="px-5 sm:px-8 lg:pl-[5%]">
        <h2
          ref={headingRef}
          className="font-heading w-full lg:w-[52vw] leading-[1.1] font-normal tracking-[-0.02em] text-black dark:text-white opacity-0"
        >
          Real Families. All-Generation Peace of Mind.
        </h2>

        <p
          ref={paragraphRef}
          className="text-24 mt-4 lg:mt-[1.6vw] max-w-full lg:max-w-[46vw] tracking-wide leading-[1.6] text-black/80 dark:text-slate-300 opacity-0"
        >
          Discover how Scudo&apos;s proactive AI models protect children online, empower women on daily commutes, and safeguard elderly parents every day.
        </p>
      </div>

      <div className="mt-8 lg:mt-[4vw] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_36vw] px-5 sm:px-8 lg:pr-0 lg:pl-[5%] items-start gap-8 lg:gap-[1.5vw]">
        {/* Main testimonial card */}
        <div
          ref={cardRef}
          className="border-[#2D8B8B] dark:border-emerald-500/30 bg-white dark:bg-[#0D1818] shadow-xl dark:shadow-[0_15px_35px_rgba(0,0,0,0.6)] relative overflow-hidden rounded-3xl lg:rounded-[1.6vw] border p-6 sm:p-8 lg:px-[3vw] lg:py-[3.2vw] opacity-0 transition-colors duration-500"
        >
          <div className="flex flex-col md:flex-row items-start gap-6 lg:gap-[2.6vw]">
            {/* Square image stack */}
            <div className="relative aspect-square w-36 sm:w-44 md:w-52 lg:w-[17vw] max-w-[260px] shrink-0 overflow-hidden rounded-2xl lg:rounded-[1.1vw]">
              {STORIES.map((s, idx) => (
                <div
                  key={s.name}
                  ref={(el) => {
                    if (el) imageRefs.current[idx] = el;
                  }}
                  className="absolute inset-0"
                  style={{
                    clipPath: idx === 0 ? "inset(0%)" : "inset(50%)",
                    zIndex: idx === 0 ? 1 : 0,
                    willChange: "clip-path",
                  }}
                >
                  <img
                    alt={s.name}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="object-cover grayscale size-full"
                    style={{ color: "transparent" }}
                    src={s.image}
                  />
                </div>
              ))}
            </div>

            {/* Testimonial Quote & Author */}
            <div className="relative flex flex-1 flex-col justify-start w-full">
              <svg
                className="h-auto w-10 sm:w-12 lg:w-14"
                width="79"
                height="59"
                viewBox="0 0 79 59"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M60.5663 58.4512C70.7473 58.4512 79.0005 50.1957 79.0005 40.0111C79.0005 29.8302 70.7473 21.5747 60.5663 21.5747C60.5663 21.5747 60.6555 14.7251 66.2201 4.86679C66.8382 2.89148 65.7364 0.787945 63.7598 0.173382C62.3574 -0.267754 60.8817 0.161037 59.9288 1.15918C47.1337 15.1539 42.1252 31.6248 42.1252 40.0111C42.1252 50.1957 50.3783 58.4512 60.5663 58.4512Z"
                  fill="#2D8B8B"
                />
                <path
                  d="M18.4413 58.4512C28.6223 58.4512 36.8755 50.1955 36.8755 40.0111C36.8755 29.8302 28.6223 21.5747 18.4413 21.5747C18.4413 21.5747 18.5305 14.7251 24.0951 4.86679C24.7132 2.89148 23.6112 0.787949 21.6348 0.173386C20.2324 -0.26775 18.7567 0.161041 17.8039 1.15919C5.0087 15.1539 6.86646e-05 31.6248 6.86646e-05 40.0111C6.86646e-05 50.1957 8.25326 58.4512 18.4413 58.4512Z"
                  fill="#2D8B8B"
                />
              </svg>

              {/* CSS Grid overlap guarantees height fits the tallest quote without clipping */}
              <div className="mt-4 lg:mt-[1.4vw] grid grid-cols-1 grid-rows-1">
                {STORIES.map((s, idx) => (
                  <div
                    key={s.name}
                    ref={(el) => {
                      if (el) textRefs.current[idx] = el;
                    }}
                    className="col-start-1 row-start-1"
                    style={{
                      opacity: idx === 0 ? 1 : 0,
                      visibility: idx === 0 ? "visible" : "hidden",
                    }}
                  >
                    <p className="text-base sm:text-lg lg:text-24 leading-[1.5] text-black dark:text-slate-200">
                      {s.quote}
                    </p>
                    <p className="mt-5 lg:mt-[1.6vw] text-lg sm:text-xl lg:text-[1.55vw] text-[#2D8B8B] dark:text-[#34D399] font-bold">
                      {s.name}
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base lg:text-22 text-black/70 dark:text-slate-400">
                      {s.meta}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right controls & avatar strip */}
        <div className="flex w-full flex-col items-start lg:items-end gap-5 lg:gap-[2vw]">
          <div className="flex w-full items-center justify-between lg:justify-end lg:pr-[7vw]">
            <div className="flex items-center gap-3">
              <ArrowButton direction="prev" onClick={() => goTo(current - 1)} />
              <ArrowButton direction="next" onClick={() => goTo(current + 1)} />
            </div>

            {/* Compact mobile/tablet dots */}
            <div className="flex items-center gap-2 lg:hidden">
              {STORIES.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  aria-label={`View story from ${s.name}`}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === current
                      ? "w-7 bg-[#2D8B8B] dark:bg-emerald-400"
                      : "w-2.5 bg-gray-300 dark:bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Avatar Strip Carousel */}
          <div
            ref={stripWrapperRef}
            className="hidden lg:block w-full overflow-hidden opacity-0"
          >
            <div className="w-full">
              <div
                ref={stripRef}
                className="flex w-full select-none cursor-grab active:cursor-grabbing will-change-transform"
                style={{
                  transform: `translateX(-${current * 14.6}vw)`,
                  transition: "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
                }}
              >
                {[...STORIES, ...STORIES].map((s, idx) => {
                  const storyIndex = idx % D;
                  const isCurrent = storyIndex === current;
                  return (
                    <div
                      key={idx}
                      onClick={() => goTo(storyIndex)}
                      className="shrink-0 cursor-pointer"
                    >
                      <div className="pr-[1.6vw]">
                        <div
                          aria-hidden="true"
                          className={`relative block aspect-square w-[13vw] overflow-hidden rounded-[1vw] transition-opacity duration-500 ${
                            isCurrent ? "opacity-0" : "opacity-100 hover:opacity-80"
                          }`}
                        >
                          <img
                            alt={s.name}
                            draggable={false}
                            loading="lazy"
                            decoding="async"
                            className="object-cover size-full"
                            style={{ color: "transparent" }}
                            src={s.image}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
