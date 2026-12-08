"use client";

import React, { useEffect, useRef } from "react";
import StoreButton from "./ui/StoreButton";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const storeGoogleRef = useRef<HTMLDivElement>(null);
  const storeAppleRef = useRef<HTMLDivElement>(null);
  const ratingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (gradientRef.current) {
      gsap.to(gradientRef.current, {
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
      });
    }

    if (mockupRef.current) {
      gsap.fromTo(
        mockupRef.current,
        { yPercent: isReduced ? 0 : 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: isReduced ? 0.4 : 1.3,
          ease: isReduced ? "linear" : "power3.out",
        }
      );
    }

    if (innerRef.current && sectionRef.current && !isReduced) {
      gsap.to(innerRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.2,
        },
      });
    }

    const textEls = [
      { el: pillsRef.current, delay: 0.3, y: 20 },
      { el: headingRef.current, delay: 0.4, y: 30 },
      { el: paragraphRef.current, delay: 0.55, y: 25 },
      { el: storeGoogleRef.current, delay: 0.7, y: 20 },
      { el: storeAppleRef.current, delay: 0.8, y: 20 },
      { el: ratingRef.current, delay: 0.9, y: 15 },
    ];

    textEls.forEach(({ el, delay, y }) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: isReduced ? 0 : y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
        }
      );
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="kyntra-hero relative min-h-screen w-full bg-white dark:bg-[#070F0F] overflow-hidden transition-colors duration-500"
    >
      {/* Background gradient & giant logo watermark */}
      <div className="pointer-events-none absolute inset-0">
        <div
          ref={gradientRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[115vh] max-[1025px]:h-[108vh] opacity-0"
          style={{ willChange: "opacity" }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#000000_0%,#000000_18%,#081C1B_32%,#0F3836_46%,#164E4D_60%,#206E6E_72%,#2D8B8B_84%,#E2F3F1_94%,#ffffff_100%)] dark:bg-[linear-gradient(180deg,#000000_0%,#000000_20%,#051515_36%,#0A2929_52%,#0F3E3D_68%,#144D4C_82%,#070F0F_100%)]" />
        </div>
        <img
          alt="Scudo"
          fetchPriority="high"
          loading="eager"
          width={1752}
          height={349}
          decoding="async"
          className="absolute left-1/2 top-[22vh] max-[1025px]:top-[11vh] w-[92vw] max-w-400 -translate-x-1/2 select-none"
          style={{ color: "transparent" }}
          src="/assets/media/scudo-hero-watermark.svg"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-400 flex-col-reverse lg:flex-row items-center justify-end lg:justify-center gap-10 lg:gap-[6vw] xl:gap-[8vw] px-5 sm:px-8 lg:px-[5vw] pb-12 lg:pb-[8vh] pt-28 sm:pt-32 lg:pt-[28vh]">
        {/* Left phone mockup */}
        <div className="flex w-full lg:w-[34%] shrink-0 justify-center">
          <div
            ref={mockupRef}
            className="lg:ml-8 xl:ml-16 h-auto w-[68vw] sm:w-[46vw] lg:w-[24vw] max-w-[330px] will-change-transform"
          >
            <div ref={innerRef} className="will-change-transform">
              <img
                alt="Scudo unified safety app protecting children, women, and elderly loved ones"
                fetchPriority="high"
                loading="eager"
                width={884}
                height={1779}
                decoding="async"
                className="h-auto w-full object-contain drop-shadow-2xl"
                style={{ color: "transparent" }}
                src="/assets/media/scudo-hero-phone.svg"
              />
            </div>
          </div>
        </div>

        {/* Right content */}
        <div className="flex w-full lg:w-[58%] flex-col gap-5 sm:gap-6 lg:gap-[2.2vw] lg:pt-[14vh] text-left">
          {/* Generation Pills */}
          <div ref={pillsRef} className="flex flex-wrap items-center gap-2 opacity-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-200">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Child Safety
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-200">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Women&apos;s Safety
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-200">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Old Age &amp; Senior Care
            </span>
          </div>

          <h1
            ref={headingRef}
            className="font-heading text-white opacity-0"
          >
            AI Protection for
            <br />
            Every Loved One
          </h1>

          <p
            ref={paragraphRef}
            className="w-full max-w-xl lg:max-w-[36vw] text-22 leading-[1.65] tracking-wide text-white/90 dark:text-slate-200 opacity-0"
          >
            Scudo is an all-in-one personal and family safety ecosystem built for children, women, and elderly care—combining a real-time Android Mobile App, proactive AI anomaly &amp; SOS alerts, and a unified Guardian Web Portal.
          </p>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <div ref={storeGoogleRef} className="w-full sm:w-auto opacity-0">
                <StoreButton
                  store="apk"
                  variant="primary"
                  href="#download-apk"
                  className="w-full sm:w-auto justify-center sm:justify-start"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                />
              </div>

              <div ref={storeAppleRef} className="w-full sm:w-auto opacity-0">
                <StoreButton
                  store="web"
                  variant="light"
                  href="https://guardian-portal-lovat.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center sm:justify-start"
                />
              </div>
            </div>

            <div
              ref={ratingRef}
              className="flex flex-wrap items-center gap-2 text-20 text-white/90 dark:text-slate-300 opacity-0"
            >
              <span className="text-[#10B981] font-semibold">4.9 ★</span>
              <span className="text-20 text-white/90 dark:text-slate-300">
                AI-Driven Overall Safety ·{" "}
                <span className="font-semibold text-white">Children · Women · Elderly</span> · 2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
