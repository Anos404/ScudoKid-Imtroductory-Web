"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ComparisonRow {
  capability: string;
  category: "ai" | "safety" | "platform";
  scudo: { supported: boolean; detail: string };
  familyLink: { supported: boolean | "partial"; detail: string };
  qustodio: { supported: boolean | "partial"; detail: string };
  bark: { supported: boolean | "partial"; detail: string };
}

const COMPARISON_DATA: ComparisonRow[] = [
  {
    capability: "All-Age Safety (Child, Women & Elderly Care)",
    category: "safety",
    scudo: { supported: true, detail: "Unified profiles for children, women's safe commutes, and senior inactivity & wandering care." },
    familyLink: { supported: false, detail: "Child accounts only" },
    qustodio: { supported: false, detail: "Child accounts only" },
    bark: { supported: false, detail: "Child accounts only" },
  },
  {
    capability: "AI Behavioral Risk & Anomaly Engine (Isolation Forest)",
    category: "ai",
    scudo: { supported: true, detail: "7-day baseline ML detects screen spikes, commute deviations, and senior inactivity (>2σ)." },
    familyLink: { supported: false, detail: "Basic daily screen usage only" },
    qustodio: { supported: false, detail: "Static rule triggers only" },
    bark: { supported: "partial", detail: "Text keyword scans only" },
  },
  {
    capability: "Digital Addiction Quantification (0–100)",
    category: "ai",
    scudo: { supported: true, detail: "Weighted formula: night usage ratio, session length, and app-switching frequency." },
    familyLink: { supported: false, detail: "No addiction scoring" },
    qustodio: { supported: false, detail: "No addiction scoring" },
    bark: { supported: false, detail: "No addiction scoring" },
  },
  {
    capability: "Women's Safe Commute & < 45s Emergency SOS",
    category: "safety",
    scudo: { supported: true, detail: "One-tap silent/audible SOS + Haversine GPS geo-fencing with push & Twilio SMS alerts." },
    familyLink: { supported: false, detail: "Manual location check only" },
    qustodio: { supported: "partial", detail: "Basic geo-fence zones" },
    bark: { supported: false, detail: "Check-in request only" },
  },
  {
    capability: "Old Age Inactivity & Wandering Protection",
    category: "safety",
    scudo: { supported: true, detail: "Automated prolonged inactivity detection, safe perimeter alerts, and one-tap caregiver call." },
    familyLink: { supported: false, detail: "Not supported" },
    qustodio: { supported: false, detail: "Not supported" },
    bark: { supported: false, detail: "Not supported" },
  },
  {
    capability: "AI Positive Reward System & Mini-Games",
    category: "safety",
    scudo: { supported: true, detail: "Unlocks Flappy Bird & Tic-Tac-Toe when children meet healthy habit targets." },
    familyLink: { supported: false, detail: "Punishment / lockout only" },
    qustodio: { supported: false, detail: "Hard blocking only" },
    bark: { supported: false, detail: "Notification alerts only" },
  },
  {
    capability: "In-App Encrypted WebRTC Video & Voice Calls",
    category: "safety",
    scudo: { supported: true, detail: "End-to-end encrypted family chat, voice, and video calls inside one hub." },
    familyLink: { supported: false, detail: "Requires external Google Meet" },
    qustodio: { supported: false, detail: "No in-app calling" },
    bark: { supported: false, detail: "No calling platform" },
  },
  {
    capability: "Unified Web Portal + Android App",
    category: "platform",
    scudo: { supported: true, detail: "Seamless Next.js Guardian Portal + Android APK sharing one DB and AI engine." },
    familyLink: { supported: "partial", detail: "Mobile app only, limited web" },
    qustodio: { supported: true, detail: "Web and multi-OS apps" },
    bark: { supported: "partial", detail: "Fragmented extensions" },
  },
  {
    capability: "Optimized for Developing Regions (UN SDGs)",
    category: "platform",
    scudo: { supported: true, detail: "Lightweight telemetry, low data consumption, built for multi-generation families." },
    familyLink: { supported: false, detail: "Requires high-bandwidth ecosystem" },
    qustodio: { supported: false, detail: "Expensive monthly subscriptions" },
    bark: { supported: false, detail: "$14+/mo US-centric billing" },
  },
];

export default function Comparison() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (headingRef.current) {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: isReduced ? 0 : 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }
  }, []);

  const renderBadge = (val: boolean | "partial") => {
    if (val === true) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-bold shadow-sm">
          <svg className="size-3.5 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Included
        </span>
      );
    }
    if (val === "partial") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 text-xs font-semibold">
          <span className="size-1.5 rounded-full bg-amber-500" />
          Partial
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 border border-rose-100 dark:border-rose-900/30 text-xs font-medium">
        <svg className="size-3 text-rose-500 dark:text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
        None
      </span>
    );
  };

  return (
    <section id="comparison" className="w-full bg-[#F7FAF9] dark:bg-[#071111] py-16 md:py-20 px-5 sm:px-8 lg:px-[5%] border-y border-[#DCE6E4] dark:border-emerald-950/40 transition-colors duration-500">
      <div className="mx-auto max-w-400">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E2F3F1] dark:bg-emerald-950/60 border border-[#2D8B8B]/30 dark:border-emerald-500/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1A4F4F] dark:text-emerald-300">
              Competitive Analysis
            </span>
            <h2
              ref={headingRef}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4 leading-tight tracking-tight"
            >
              Why Scudo Outperforms Legacy Single-Focus Tools
            </h2>
            <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
              Legacy apps only lock down children&apos;s screens. Scudo delivers proactive AI protection across children, women, and elderly family members in one unified ecosystem.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-[#0E1A1A] hover:bg-gray-50 dark:hover:bg-[#132323] border border-gray-300 dark:border-white/15 px-5 py-2.5 text-sm font-semibold text-gray-800 dark:text-white shadow-sm transition-all"
            >
              Full Matrix Breakdown →
            </Link>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#2D8B8B] hover:bg-[#206E6E] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Download Scudo APK
            </button>
          </div>
        </div>

        {/* Mobile Card View (< md) */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {COMPARISON_DATA.map((row) => (
            <div
              key={row.capability}
              className="rounded-2xl bg-white dark:bg-[#0C1515] border border-[#DCE6E4] dark:border-emerald-500/20 p-5 shadow-sm space-y-3"
            >
              <div>
                <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">
                  {row.capability}
                </h3>
                <p className="text-xs text-gray-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {row.scudo.detail}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-gray-100 dark:border-white/10 text-xs">
                <div className="flex items-center justify-between rounded-xl bg-[#E2F3F1]/60 dark:bg-[#0E2827]/70 px-3 py-2 col-span-2">
                  <span className="font-bold text-[#1A4F4F] dark:text-emerald-300">Scudo</span>
                  {renderBadge(row.scudo.supported)}
                </div>
                <div className="flex items-center justify-between rounded-xl bg-gray-50 dark:bg-white/5 px-3 py-2">
                  <span className="text-gray-600 dark:text-slate-400">Family Link</span>
                  {renderBadge(row.familyLink.supported)}
                </div>
                <div className="flex items-center justify-between rounded-xl bg-gray-50 dark:bg-white/5 px-3 py-2">
                  <span className="text-gray-600 dark:text-slate-400">Qustodio</span>
                  {renderBadge(row.qustodio.supported)}
                </div>
                <div className="flex items-center justify-between rounded-xl bg-gray-50 dark:bg-white/5 px-3 py-2 col-span-2">
                  <span className="text-gray-600 dark:text-slate-400">Bark</span>
                  {renderBadge(row.bark.supported)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table Container (md+) */}
        <div
          ref={containerRef}
          className="hidden md:block overflow-x-auto rounded-3xl bg-white dark:bg-[#0C1515] border border-[#DCE6E4] dark:border-emerald-500/20 shadow-card"
        >
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-[#DCE6E4] dark:border-emerald-500/20 bg-gray-50/80 dark:bg-[#081010]/90">
                <th className="py-5 px-6 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 w-[38%]">
                  Safety &amp; AI Capability
                </th>
                <th className="py-5 px-4 text-center bg-[#E2F3F1]/70 dark:bg-[#0E2827]/90 border-x border-[#2D8B8B]/20 dark:border-emerald-500/30 w-[22%]">
                  <div className="flex items-center justify-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-heading text-base font-bold text-[#1A4F4F] dark:text-emerald-300">
                      Scudo
                    </span>
                  </div>
                  <span className="text-[10px] text-[#206E6E] dark:text-emerald-400 font-medium block mt-0.5">
                    All-Age AI Ecosystem
                  </span>
                </th>
                <th className="py-5 px-4 text-center text-xs font-semibold text-gray-600 dark:text-slate-300 w-[13%]">
                  Google Family Link
                </th>
                <th className="py-5 px-4 text-center text-xs font-semibold text-gray-600 dark:text-slate-300 w-[13%]">
                  Qustodio
                </th>
                <th className="py-5 px-4 text-center text-xs font-semibold text-gray-600 dark:text-slate-300 w-[14%]">
                  Bark
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE6E4] dark:divide-white/10">
              {COMPARISON_DATA.map((row, idx) => (
                <tr
                  key={row.capability}
                  className={`transition-colors hover:bg-gray-50/50 dark:hover:bg-white/5 ${
                    idx % 2 === 0 ? "bg-white dark:bg-[#0C1515]" : "bg-gray-50/30 dark:bg-[#081010]/40"
                  }`}
                >
                  <td className="py-4 px-6 align-top">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                      {row.capability}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 leading-snug">
                      {row.scudo.detail}
                    </p>
                  </td>

                  <td className="py-4 px-4 text-center align-middle bg-[#E2F3F1]/40 dark:bg-[#0E2827]/50 border-x border-[#2D8B8B]/20 dark:border-emerald-500/30">
                    {renderBadge(row.scudo.supported)}
                  </td>

                  <td className="py-4 px-4 text-center align-middle">
                    {renderBadge(row.familyLink.supported)}
                  </td>

                  <td className="py-4 px-4 text-center align-middle">
                    {renderBadge(row.qustodio.supported)}
                  </td>

                  <td className="py-4 px-4 text-center align-middle">
                    {renderBadge(row.bark.supported)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Pillar Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8 md:mt-10">
          <div className="rounded-2xl bg-white dark:bg-[#0C1515] p-6 border border-[#DCE6E4] dark:border-emerald-500/20 shadow-sm transition-colors duration-500">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#E2F3F1] dark:bg-[#122A2A] text-[#2D8B8B] dark:text-[#34D399] mb-4">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Democratized &amp; Accessible</h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              While commercial platforms charge upwards of $100/yr for child-only tools, Scudo brings complete family, women&apos;s, and senior safety to emerging communities (UN SDGs 3, 4, 10, 16).
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0C1515] p-6 border border-[#DCE6E4] dark:border-emerald-500/20 shadow-sm transition-colors duration-500">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#E2F3F1] dark:bg-[#122A2A] text-[#2D8B8B] dark:text-[#34D399] mb-4">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Zero Alert Fatigue</h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Smart 3-tier classification (Informational, Warning, Critical) keeps guardians focused on genuine emergencies—like SOS triggers, commute deviations, or senior inactivity.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0C1515] p-6 border border-[#DCE6E4] dark:border-emerald-500/20 shadow-sm transition-colors duration-500">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#E2F3F1] dark:bg-[#122A2A] text-[#2D8B8B] dark:text-[#34D399] mb-4">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Respectful, Multi-Age Design</h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Reward mini-games encourage healthy habits in children, discreet SOS empowers women in transit, and calm check-ins preserve dignity for elderly loved ones.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
