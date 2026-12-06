"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmarterCard {
  id: number;
  title: string;
  description: string;
  icon: string;
  bg: string;
  border?: string;
  textColor?: string;
}

const SMARTER_CARDS: SmarterCard[] = [
  {
    id: 1,
    title: "Multi-Age\nTelemetry",
    description:
      "Scudo mobile devices stream GPS coordinates, commute routes, activity signals, and screen patterns every 45–60s via a low-power background service.",
    icon: "/assets/media/device-int.2av8zoo8l_0t9.svg",
    bg: "#2D8B8B",
  },
  {
    id: 2,
    title: "Behavioral &\nRisk Scoring",
    description:
      "Quantifies child digital addiction (0–100), women's commute route safety, and elderly daily activity levels into clear, real-time wellness scores.",
    icon: "/assets/media/energy.3mpiysm5ns4jp.svg",
    bg: "#0d0d0d",
    border: "1px solid rgba(255,255,255,0.25)",
    textColor: "#2D8B8B",
  },
  {
    id: 3,
    title: "Isolation Forest\nAnomaly ML",
    description:
      "Trained on a 7-day rolling baseline per family member. Flags screen spikes, unexpected late-night route deviations, or senior inactivity (>2σ) without false alarms.",
    icon: "/assets/media/system.1ljjyh27kp9zx.svg",
    bg: "#2D8B8B",
  },
  {
    id: 4,
    title: "Smart Alert\nClassification",
    description:
      "Events are triaged into Informational (dashboard log), Warning (guardian push banner), and Critical (instant SOS siren + Twilio SMS), eliminating alert fatigue.",
    icon: "/assets/media/priority.25ha3b0f2gwif.svg",
    bg: "#0d0d0d",
    border: "1px solid rgba(255,255,255,0.25)",
    textColor: "#2D8B8B",
  },
  {
    id: 5,
    title: "Gemini AI\nCare Digests",
    description:
      "LLM synthesis translates thousands of telemetry signals into clear, compassionate weekly safety and care summaries for parents, women, and elderly caregivers.",
    icon: "/assets/media/cloud.3sharn5600nmt.svg",
    bg: "#2D8B8B",
  },
];

export default function Smarter() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      [headingRef.current, paragraphRef.current].forEach((el) => {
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
      });

      const track = trackRef.current;
      const pinWrapper = pinWrapperRef.current;
      if (!track || !pinWrapper || isReduced) return;

      const mm = gsap.matchMedia();

      // Desktop pinned horizontal scroll
      mm.add("(min-width: 1024px)", () => {
        gsap.set(track, { x: 0, xPercent: 0 });

        const getScrollDistance = () => {
          const paddingRight = window.innerWidth * 0.06;
          return Math.max(0, track.scrollWidth - window.innerWidth + paddingRight);
        };

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
        });

        ScrollTrigger.create({
          trigger: pinWrapper,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight * 1.4, getScrollDistance() + 250)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.3,
          animation: tween,
          invalidateOnRefresh: true,
        });

        const refreshTimeout = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 150);

        return () => clearTimeout(refreshTimeout);
      });

      // Reset transform on mobile/tablet so native touch horizontal scroll works cleanly
      mm.add("(max-width: 1023px)", () => {
        gsap.set(track, { clearProps: "transform" });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const tex = card.querySelector<HTMLElement>(".smarter-card-texture");
    if (!tex) return;
    const r = card.getBoundingClientRect();
    tex.style.setProperty("--tx", `${e.clientX - r.left}px`);
    tex.style.setProperty("--ty", `${e.clientY - r.top}px`);
  };

  const handleCardMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const tex = card.querySelector<HTMLElement>(".smarter-card-texture");
    if (!tex) return;
    const r = card.getBoundingClientRect();
    tex.style.setProperty("--tx", `${e.clientX - r.left}px`);
    tex.style.setProperty("--ty", `${e.clientY - r.top}px`);
    gsap.to(tex, { opacity: 0.9, duration: 0.45, ease: "power2.out", overwrite: "auto" });
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const tex = card.querySelector<HTMLElement>(".smarter-card-texture");
    if (!tex) return;
    gsap.to(tex, { opacity: 0, duration: 0.45, ease: "power2.out", overwrite: "auto" });
  };

  return (
    <section
      id="smarter"
      ref={sectionRef}
      className="relative z-10 w-full bg-white dark:bg-[#070F0F] transition-colors duration-500"
    >
      <div
        ref={pinWrapperRef}
        className="flex min-h-fit lg:h-screen w-full flex-col justify-start py-12 lg:py-0 lg:pt-[7vh] gap-6 lg:gap-[2.5vw] lg:overflow-hidden motion-reduce:h-fit motion-reduce:overflow-visible"
      >
        <div className="mx-auto flex w-full max-w-400 shrink-0 flex-col gap-4 lg:gap-[1.5vw] px-5 sm:px-8 lg:px-[5%]">
          <h2
            ref={headingRef}
            className="font-heading w-full lg:w-[65%] leading-[1.1] font-normal tracking-[-0.02em] whitespace-pre-line text-black dark:text-white opacity-0"
          >
            Every Signal Makes the Scudo AI Engine Smarter
          </h2>

          <div className="flex items-center justify-between gap-6">
            <p
              ref={paragraphRef}
              className="text-24 max-w-full lg:max-w-[46vw] leading-normal text-black/80 dark:text-slate-300 opacity-0"
            >
              Raw telemetry transforms into proactive safety for children, women, and elderly family members through interconnected machine learning and rule-based analytical pipelines.
            </p>
          </div>
        </div>

        {/* Horizontal scroll track (Pinned on Desktop, Touch-Swipe Snap on Mobile/Tablet) */}
        <div className="w-full overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0">
          <div
            ref={trackRef}
            className="flex w-max shrink-0 gap-4 sm:gap-6 lg:gap-[1.9vw] px-5 sm:px-8 lg:px-[5%] will-change-transform"
          >
            {SMARTER_CARDS.map((card) => (
              <div
                key={card.id}
                onMouseMove={handleCardMouseMove}
                onMouseEnter={handleCardMouseEnter}
                onMouseLeave={handleCardMouseLeave}
                style={{
                  backgroundColor: card.bg,
                  border: card.border || "none",
                  color: card.textColor || "#ffffff",
                }}
                className="snap-start relative flex min-h-[340px] sm:min-h-[380px] lg:aspect-440/477 w-[80vw] sm:w-[46vw] lg:w-[27vw] max-w-[420px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl lg:rounded-xl p-6 sm:p-7 lg:p-[2vw] select-none will-change-transform cursor-pointer"
              >
                <img
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  width={1024}
                  height={1536}
                  decoding="async"
                  className="smarter-card-texture pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-screen will-change-[opacity,mask-position]"
                  style={{
                    color: "transparent",
                    maskImage:
                      "radial-gradient(circle 170px at var(--tx, 0px) var(--ty, 0px), #000 55%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(circle 170px at var(--tx, 0px) var(--ty, 0px), #000 55%, transparent 100%)",
                  }}
                  src="/assets/media/card-texture.2ehejv0p_86-0.webp"
                />

                <div className="relative z-10 flex shrink-0 items-start mb-6 lg:mb-0 lg:h-[38%]">
                  <img
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    width={70}
                    height={70}
                    decoding="async"
                    className="size-12 lg:h-[3vw] lg:w-[3vw] object-contain"
                    style={{ color: "transparent" }}
                    src={card.icon}
                  />
                </div>

                <div className="relative z-10 flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-[1.4vw]">
                  <h3 className="font-heading text-2xl sm:text-3xl lg:text-44 leading-[1.15] font-normal tracking-tight whitespace-pre-line text-white">
                    {card.title}
                  </h3>

                  <p className="max-w-[96%] text-sm sm:text-base lg:text-22 tracking-wide leading-[1.45] font-normal text-white/95">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
