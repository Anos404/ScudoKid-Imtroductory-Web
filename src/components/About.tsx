"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SAFETY_PILLARS = [
  {
    badge: "Children",
    title: "Child Safety & Digital Wellness",
    description:
      "AI-powered 0–100 digital addiction scoring, smart web & app filtering, school-zone geo-fencing, and non-punitive habit streaks that unlock reward mini-games.",
    highlights: ["0–100 Addiction Score", "Safe Web Filtering", "Habit Reward Games"],
    icon: (
      <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    badge: "Women",
    title: "Women's Safety & Safe Commute",
    description:
      "Instant one-tap silent or audible SOS siren broadcasting live GPS + Twilio SMS within 45 seconds, safe commute corridor tracking, and late-night route anomaly alerts.",
    highlights: ["< 45s Live SOS & SMS", "Safe Commute Corridors", "Trusted Circle Alerts"],
    icon: (
      <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 2" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    ),
  },
  {
    badge: "Old Age",
    title: "Elderly & Senior Care",
    description:
      "Isolation Forest ML flags prolonged inactivity or sudden routine changes, wandering perimeter geo-fencing alerts caregivers, and simplified one-tap emergency calling keeps seniors safe.",
    highlights: ["Inactivity Anomaly ML", "Wandering Geo-Fences", "One-Tap Caregiver Call"],
    icon: (
      <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLImageElement>(null);
  const phone1Ref = useRef<HTMLDivElement>(null);
  const phone2Ref = useRef<HTMLDivElement>(null);
  const phone3Ref = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    [headingRef.current, paragraphRef.current, pillarsRef.current].forEach((el) => {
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

    const phones = [phone1Ref.current, phone2Ref.current, phone3Ref.current].filter(Boolean);
    if (!phones.length) return;

    if (isReduced) {
      gsap.set(phones, { opacity: 1 });
      if (glowRef.current) gsap.set(glowRef.current, { opacity: 1 });
      return;
    }

    gsap.set(phones, { opacity: 1 });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1026px)", () => {
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            once: true,
          },
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
        });
      }

      if (phone1Ref.current && phone2Ref.current && phone3Ref.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: "#ecosystem",
              start: "30% bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          })
          .fromTo([phone2Ref.current, phone3Ref.current], { y: -72 }, { y: 72 }, 0)
          .fromTo(phone1Ref.current, { y: 72 }, { y: -72 }, 0);
      }
    });

    mm.add("(max-width: 1025px)", () => {
      phones.forEach((p) => {
        gsap.from(p, {
          scrollTrigger: { trigger: p, start: "top 85%", once: true },
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="kyntra-container relative w-full overflow-hidden bg-white dark:bg-[#070F0F] text-black dark:text-white transition-colors duration-500"
    >
      <div className="mx-auto flex max-w-400 py-4 lg:py-[4vh] flex-col lg:flex-row items-start justify-between gap-6 lg:gap-[6vw]">
        <h2
          ref={headingRef}
          className="font-heading w-full lg:w-[42vw] leading-[1.15] font-normal tracking-[-0.02em] text-black dark:text-white opacity-0"
        >
          Three Unified Platforms. Overall Safety for Every Generation.
        </h2>

        <p
          ref={paragraphRef}
          className="text-24 w-full lg:w-[36vw] leading-[1.6] tracking-wide text-black/80 dark:text-slate-300 text-left lg:text-right opacity-0"
        >
          Scudo goes beyond child monitoring alone—synchronizing the Guardian Web Portal, Scudo Mobile App, and Admin Panel to protect children, women, and elderly loved ones with proactive AI telemetry and rapid SOS care.
        </p>
      </div>

      {/* 3-Pillar All-Age Safety Showcase */}
      <div
        ref={pillarsRef}
        className="mx-auto mt-10 lg:mt-14 grid max-w-400 grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 opacity-0"
      >
        {SAFETY_PILLARS.map((pillar) => (
          <div
            key={pillar.badge}
            className="group relative flex flex-col justify-between rounded-3xl border border-[#DCE6E4] dark:border-emerald-500/20 bg-[#F7FAF9] dark:bg-[#0D1818] p-6 sm:p-7 transition-all duration-300 hover:border-[#2D8B8B]/50 dark:hover:border-emerald-400/40 hover:shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2F3F1] dark:bg-emerald-950/70 border border-[#2D8B8B]/25 dark:border-emerald-500/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1A4F4F] dark:text-emerald-300">
                  {pillar.badge}
                </span>
                <div className="flex size-11 items-center justify-center rounded-2xl bg-[#2D8B8B] dark:bg-[#164E4D] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                  {pillar.icon}
                </div>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white tracking-tight">
                {pillar.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-black/75 dark:text-slate-300">
                {pillar.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-2">
              {pillar.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-full bg-white dark:bg-[#081010] border border-black/10 dark:border-white/10 px-2.5 py-1 text-xs font-medium text-[#1A4F4F] dark:text-emerald-200"
                >
                  <span className="size-1.5 rounded-full bg-[#2D8B8B] dark:bg-emerald-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 3 Phone Mockups */}
      <div className="relative mx-auto mt-14 lg:mt-[8vw] flex max-w-400 flex-col md:flex-row items-center md:items-start justify-center gap-10 md:gap-[3vw]">
        <img
          ref={glowRef}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1920}
          height={576}
          decoding="async"
          className="pointer-events-none absolute top-[70%] left-1/2 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 opacity-0 select-none max-[1025px]:hidden"
          style={{ color: "transparent" }}
          src="/assets/media/about-line.3x1s0i4oqhsdh.svg"
        />

        <div ref={phone1Ref} className="relative w-[78%] max-w-[310px] md:w-[27vw] lg:w-[22vw] md:max-w-[330px] opacity-0">
          <img
            alt="Scudo Guardian Web Portal & Family Center"
            loading="lazy"
            width={457}
            height={948}
            decoding="async"
            className="h-auto w-full object-contain drop-shadow-xl"
            style={{ color: "transparent" }}
            src="/assets/media/scudo-about-01.svg"
          />
        </div>

        <div ref={phone2Ref} className="z-10 w-[78%] max-w-[310px] md:w-[27vw] lg:w-[22vw] md:max-w-[330px] opacity-0">
          <img
            alt="Scudo Unified Mobile App for Children, Women & Elderly"
            loading="lazy"
            width={457}
            height={948}
            decoding="async"
            className="h-auto w-full object-contain drop-shadow-2xl"
            style={{ color: "transparent" }}
            src="/assets/media/scudo-about-02.svg"
          />
        </div>

        <div ref={phone3Ref} className="relative w-[78%] max-w-[310px] md:w-[27vw] lg:w-[22vw] md:max-w-[330px] opacity-0">
          <img
            alt="Scudo AI Behavior & Anomaly Engine with Isolation Forest ML"
            loading="lazy"
            width={457}
            height={948}
            decoding="async"
            className="h-auto w-full object-contain drop-shadow-xl"
            style={{ color: "transparent" }}
            src="/assets/media/scudo-about-03.svg"
          />
        </div>
      </div>
    </section>
  );
}
