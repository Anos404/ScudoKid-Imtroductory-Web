"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Cta() {
  const btnWrapRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    [headingRef.current, btnWrapRef.current, subtextRef.current].forEach((el) => {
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
  }, []);

  return (
    <section
      id="cta"
      className="relative flex min-h-[65vh] w-full flex-col items-center justify-center bg-[#F7FAF9] dark:bg-[#081212] px-5 sm:px-8 lg:px-[5%] py-16 md:py-20 text-center border-t border-[#DCE6E4] dark:border-emerald-950/40 transition-colors duration-500"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-md border border-[#DCE6E4] flex items-center justify-center overflow-hidden">
            <img
              src="/assets/media/scudo-logo.png"
              alt="Scudo Logo"
              width={64}
              height={64}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E2F3F1] dark:bg-emerald-950/60 border border-[#2D8B8B]/30 dark:border-emerald-500/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1A4F4F] dark:text-emerald-300">
            Get Started with Scudo
          </span>
        </div>

        <h2
          ref={headingRef}
          className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight opacity-0"
        >
          Protect Every Loved One with Proactive AI Safety
        </h2>

        <p
          ref={subtextRef}
          className="mx-auto max-w-2xl text-base sm:text-lg text-gray-600 dark:text-slate-300 leading-relaxed opacity-0"
        >
          Download the Scudo Android Mobile App APK or explore the Guardian Web Portal to safeguard children, women, and elderly family members in one unified ecosystem.
        </p>

        <div
          ref={btnWrapRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 opacity-0"
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#2D8B8B] hover:bg-[#206E6E] px-8 py-4 text-base font-bold text-white shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download Scudo APK (34 MB)</span>
          </button>

          <a
            href="https://guardian-portal-lovat.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white dark:bg-[#0E1A1A] hover:bg-gray-100 dark:hover:bg-[#132424] border border-gray-300 dark:border-white/15 px-8 py-4 text-base font-bold text-gray-800 dark:text-white shadow-sm transition-all"
          >
            <svg className="size-5 shrink-0 text-[#2D8B8B] dark:text-[#34D399]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
            <span>Explore Guardian Portal</span>
          </a>
        </div>

        <div className="pt-2 text-xs text-gray-500 dark:text-slate-400">
          <span>Compatible with Android 9.0+ • Next.js Guardian Web Dashboard • Child, Women &amp; Elderly Safety</span>
        </div>
      </div>
    </section>
  );
}
