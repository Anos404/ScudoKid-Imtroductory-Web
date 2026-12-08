"use client";

import React, { useEffect, useRef } from "react";
import StoreButton from "./ui/StoreButton";
import HoverText from "./ui/HoverText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<HTMLDivElement[]>([]);

  const services = [
    { label: "Guardian Web Portal", href: "https://guardian-portal-lovat.vercel.app/login", isExternal: true },
    { label: "Scudo Mobile App (APK)", href: "#download-apk", isApk: true },
    { label: "Competitive Comparison", href: "/compare" },
    { label: "Women's Safety & SOS", href: "#features" },
    { label: "Old Age & Senior Care", href: "#features" },
  ];
  const connect = [
    { label: "Anomaly Detection ML", href: "#smarter" },
    { label: "Child Wellness & Habits", href: "#features" },
    { label: "UN SDG 3, 4, 10, 16", href: "#stories" },
    { label: "How Scudo Works", href: "#how-it-works" },
    { label: "AI Behavior Engine", href: "#smarter" },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const els = elementsRef.current.filter(Boolean);
    els.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: isReduced ? 0 : 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.1 + i * 0.04,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    });
  }, []);

  const handleBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative z-20 w-full text-white overflow-hidden bg-[linear-gradient(135deg,#091F1F_0%,#0F3333_35%,#164E4D_70%,#206E6E_100%)] dark:bg-[linear-gradient(135deg,#040D0D_0%,#071616_35%,#0A2221_70%,#0D2F2E_100%)] border-t border-transparent dark:border-emerald-500/15 transition-colors duration-500"
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pt-14 lg:pt-20 pb-10 flex flex-col justify-between">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 xl:gap-8 items-center">
          {/* Left Column: Brand, details, buttons */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-5">
            <div
              ref={(el) => {
                if (el) elementsRef.current[0] = el;
              }}
              className="flex items-center gap-3.5"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/95 p-1.5 shadow-md flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 hover:scale-105">
                <img
                  alt="Scudo Logo"
                  loading="lazy"
                  width={56}
                  height={56}
                  decoding="async"
                  className="w-full h-full object-contain"
                  src="/assets/media/scudo-logo.png"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Scudo
                </span>
                <span className="text-xs uppercase tracking-widest text-[#A7F3D0] font-semibold">
                  AI All-Age Safety Ecosystem
                </span>
              </div>
            </div>

            <p
              ref={(el) => {
                if (el) elementsRef.current[1] = el;
              }}
              className="text-sm sm:text-base leading-relaxed text-emerald-50/90 max-w-sm font-normal"
            >
              AI-Driven Overall Safety &amp; Monitoring Ecosystem for children, women, and elderly loved ones—combining proactive anomaly detection, rapid SOS, and compassionate care.
            </p>

            <div className="rounded-2xl bg-white/5 dark:bg-white/[0.04] border border-white/10 p-3.5 max-w-sm backdrop-blur-sm space-y-1">
              <p className="font-semibold text-xs sm:text-sm text-white">Next-Generation Overall Safety Platform</p>
              <p className="text-emerald-200/80 text-[11px] sm:text-xs leading-relaxed">
                Child Digital Wellness · Women&apos;s Safe Commute · Old Age Inactivity AI
              </p>
            </div>

            {/* Store Action Buttons */}
            <div
              ref={(el) => {
                if (el) elementsRef.current[2] = el;
              }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <StoreButton
                store="apk"
                variant="primary"
                href="#download-apk"
                onClick={(e) => {
                  e.preventDefault();
                }}
              />
              <StoreButton
                store="web"
                variant="light"
                href="https://guardian-portal-lovat.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </div>

          {/* Center Column: Phone Mockup with Scudo Splash Screen */}
          <div className="lg:col-span-3 flex justify-center items-center my-4 lg:my-0">
            <div className="relative w-[200px] sm:w-[235px] lg:w-[240px] xl:w-[270px] select-none transition-transform duration-500 hover:scale-[1.02]">
              <img
                alt="Scudo Unified Safety App Splash Screen on Mobile"
                loading="lazy"
                width={600}
                height={900}
                decoding="async"
                className="h-auto w-full object-contain pointer-events-none drop-shadow-[0_25px_35px_rgba(0,0,0,0.55)]"
                src="/assets/media/scudo-footer-phone.svg"
              />
            </div>
          </div>

          {/* Right Column: Navigation Lists */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 xl:gap-10 sm:justify-items-start lg:justify-items-end">
            <div className="flex flex-col space-y-4">
              <span className="text-sm font-bold tracking-wider uppercase text-emerald-300">
                Ecosystem
              </span>
              <div className="flex flex-col space-y-2.5">
                {services.map((item, idx) => (
                  <div
                    key={item.label}
                    ref={(el) => {
                      if (el) elementsRef.current[3 + idx] = el;
                    }}
                  >
                    <HoverText
                      text={item.label}
                      href={item.href}
                      target={item.isExternal ? "_blank" : undefined}
                      rel={item.isExternal ? "noopener noreferrer" : undefined}
                      onClick={(e) => {
                        if (item.isApk) {
                          e.preventDefault();
                        }
                      }}
                      showLine
                      className="font-body text-sm tracking-wide text-white/90 hover:text-white whitespace-nowrap"
                      containerClassName="text-white whitespace-nowrap"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col space-y-4">
              <span className="text-sm font-bold tracking-wider uppercase text-emerald-300">
                Safety &amp; AI
              </span>
              <div className="flex flex-col space-y-2.5">
                {connect.map((item, idx) => (
                  <div
                    key={item.label}
                    ref={(el) => {
                      if (el) elementsRef.current[8 + idx] = el;
                    }}
                  >
                    <HoverText
                      text={item.label}
                      href={item.href}
                      showLine
                      className="font-body text-sm tracking-wide text-white/90 hover:text-white whitespace-nowrap"
                      containerClassName="text-white whitespace-nowrap"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-emerald-100/70 text-center sm:text-left">
          <p>© 2026 Scudo All-Age Safety Ecosystem. All Rights Reserved.</p>

          <div>
            <HoverText
              text="Back To Top"
              href="#"
              onClick={handleBackToTop}
              showLine
              className="font-body text-xs sm:text-sm tracking-wide text-emerald-200 hover:text-white"
              containerClassName="text-white"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
