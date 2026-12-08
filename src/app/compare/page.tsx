"use client";

import React, { useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const DETAILED_MATRIX = [
  {
    capability: "All-Age Protection (Children, Women & Seniors)",
    description: "One unified platform with dedicated modes for child digital wellness, women's safe commutes & SOS, and elderly inactivity & wandering care.",
    scudo: "Included (All-Age Ecosystem)",
    familyLink: "Not available (Child only)",
    qustodio: "Not available (Child only)",
    bark: "Not available (Child only)",
    category: "All-Age Safety",
  },
  {
    capability: "AI Behavioral Risk & Anomaly Detection",
    description: "Isolation Forest unsupervised ML trained on a 7-day rolling baseline to flag screen spikes, commute route deviations, or elderly inactivity (>2σ).",
    scudo: "Included (Isolation Forest ML)",
    familyLink: "Not available",
    qustodio: "Not available",
    bark: "Partial (Keyword scans only)",
    category: "AI & Intelligence",
  },
  {
    capability: "Digital Addiction Quantification",
    description: "Quantified index (0–100) combining night usage ratio, session frequencies, app switch velocity, and sleep disruption.",
    scudo: "Included (0–100 Index)",
    familyLink: "Not available",
    qustodio: "Not available",
    bark: "Not available",
    category: "AI & Intelligence",
  },
  {
    capability: "Women's Safe Commute & < 45s Emergency SOS",
    description: "Interactive safe corridors, late-night route monitoring, and one-tap silent or audible SOS broadcasting live GPS + Twilio SMS within 45 seconds.",
    scudo: "Included (< 45s SOS + SMS)",
    familyLink: "Not available (Location lookup only)",
    qustodio: "Partial (Basic geo-fences)",
    bark: "Not available (Check-ins only)",
    category: "Women & SOS",
  },
  {
    capability: "Old Age Inactivity & Wandering Geo-Fences",
    description: "Monitors daily routine activity without intrusive cameras, alerting caregivers on prolonged inactivity or unexpected exits from safe home zones.",
    scudo: "Included (Senior Care AI)",
    familyLink: "Not available",
    qustodio: "Not available",
    bark: "Not available",
    category: "Elderly Care",
  },
  {
    capability: "AI Positive Reinforcement System",
    description: "Unlocks reward mini-games (Flappy Bird, Tic-Tac-Toe) and bonus screen time when children maintain healthy digital habits and sleep routines.",
    scudo: "Included (Mini-games & Habit streaks)",
    familyLink: "Not available (Punitive locks only)",
    qustodio: "Not available (Lockouts only)",
    bark: "Not available (Email alerts only)",
    category: "Child Wellness",
  },
  {
    capability: "In-App Encrypted Video & Voice Calls",
    description: "Integrated family hub with WebRTC audio/video calls, Socket.io trusted circle messaging, and instant SOS dispatch.",
    scudo: "Included (WebRTC & Socket.io)",
    familyLink: "Not available (Requires Google Meet)",
    qustodio: "Not available",
    bark: "Not available",
    category: "Communication",
  },
  {
    capability: "Unified 3-Platform Architecture",
    description: "Guardian Web Portal (Next.js), Scudo Mobile App (Android APK), and Admin Panel unified on one backend and database.",
    scudo: "Included (100% Unified Backend)",
    familyLink: "Partial (Mobile-first, sparse web)",
    qustodio: "Included (Multi-app ecosystem)",
    bark: "Partial (Browser extensions & app)",
    category: "Architecture",
  },
  {
    capability: "Affordable for Developing Regions",
    description: "Designed for multi-generation families in developing regions with low-bandwidth telemetry and accessible pricing.",
    scudo: "Included (UN SDGs 3, 4, 10, 16)",
    familyLink: "Partial (Free but high bandwidth)",
    qustodio: "No ($55–$140/yr USD)",
    bark: "No ($14/month USD)",
    category: "Accessibility",
  },
];

export default function ComparePage() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = [
    "All",
    "All-Age Safety",
    "AI & Intelligence",
    "Women & SOS",
    "Elderly Care",
    "Child Wellness",
    "Communication",
    "Architecture",
    "Accessibility",
  ];

  const filteredData = activeTab === "All"
    ? DETAILED_MATRIX
    : DETAILED_MATRIX.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-[#F7FAF9] dark:bg-[#070F0F] text-[#16212E] dark:text-slate-100 font-body transition-colors duration-500">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#070F0F]/90 backdrop-blur-md border-b border-[#DCE6E4] dark:border-emerald-500/20 px-4 sm:px-6 py-3.5 transition-colors duration-500">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-white p-1 shadow-sm border border-[#DCE6E4] flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
              <img
                src="/assets/media/scudo-logo.png"
                alt="Scudo Logo"
                width={42}
                height={42}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold text-gray-900 dark:text-white leading-tight">
                Scudo
              </span>
              <span className="text-[10px] text-[#2D8B8B] dark:text-emerald-400 font-semibold uppercase tracking-wider">
                Competitive Analysis
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle variant="header" />
            <Link
              href="/"
              className="text-sm font-semibold text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors hidden sm:block"
            >
              ← Back to Overview
            </Link>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#2D8B8B] hover:bg-[#206E6E] px-3.5 sm:px-4 py-2 text-xs font-bold text-white shadow-sm transition-all active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download APK
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs text-gray-500 dark:text-slate-400 font-medium">
          <Link href="/" className="hover:text-[#2D8B8B] dark:hover:text-[#34D399]">Home</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white font-semibold">Competitive Analysis</span>
        </nav>

        {/* Hero Section */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1A4F4F] via-[#206E6E] to-[#2D8B8B] p-6 sm:p-8 md:p-12 text-white shadow-lift relative overflow-hidden mb-8 md:mb-12">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-emerald-200 border border-white/20">
              Comparative Analysis &amp; Benchmark Study
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-4 leading-tight">
              Scudo vs. Legacy Safety &amp; Monitoring Tools
            </h1>
            <p className="mt-4 text-sm sm:text-base text-emerald-100 leading-relaxed font-normal">
              A comprehensive technical comparison evaluating Scudo against Google Family Link, Qustodio, and Bark across all-age protection (children, women, and seniors), AI behavioral telemetry, SOS response, and accessibility.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:gap-4 text-xs font-medium text-emerald-100/90">
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-400" /> Child, Women &amp; Elderly Safety</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-400" /> Isolation Forest Anomaly ML</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-400" /> &lt; 45s Emergency SOS</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-400" /> UN SDGs 3, 4, 10, 16</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                activeTab === cat
                  ? "bg-[#2D8B8B] text-white shadow-sm"
                  : "bg-white dark:bg-[#0D1818] text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-[#142626] border border-gray-200 dark:border-emerald-500/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Mobile Card Breakdown (< md) */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {filteredData.map((row) => (
            <div
              key={row.capability}
              className="rounded-2xl bg-white dark:bg-[#0C1515] border border-[#DCE6E4] dark:border-emerald-500/20 p-5 shadow-sm space-y-3"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 dark:bg-emerald-950/60 text-gray-600 dark:text-emerald-300 mb-1.5">
                  {row.category}
                </span>
                <p className="font-bold text-gray-900 dark:text-white text-sm">{row.capability}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 leading-snug">{row.description}</p>
              </div>
              <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-white/10 text-xs">
                <div className="flex items-center justify-between gap-2 rounded-xl bg-emerald-100/70 dark:bg-emerald-950/70 px-3 py-2 text-emerald-800 dark:text-emerald-300 font-bold">
                  <span>Scudo</span>
                  <span className="text-right">{row.scudo}</span>
                </div>
                <div className="flex items-center justify-between gap-2 px-2 py-1">
                  <span className="text-gray-500">Family Link</span>
                  <span className="text-right text-gray-700 dark:text-slate-300">{row.familyLink}</span>
                </div>
                <div className="flex items-center justify-between gap-2 px-2 py-1">
                  <span className="text-gray-500">Qustodio</span>
                  <span className="text-right text-gray-700 dark:text-slate-300">{row.qustodio}</span>
                </div>
                <div className="flex items-center justify-between gap-2 px-2 py-1">
                  <span className="text-gray-500">Bark</span>
                  <span className="text-right text-gray-700 dark:text-slate-300">{row.bark}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Comparison Table (md+) */}
        <div className="hidden md:block overflow-x-auto rounded-3xl bg-white dark:bg-[#0C1515] border border-[#DCE6E4] dark:border-emerald-500/20 shadow-card">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-[#DCE6E4] dark:border-emerald-500/20 bg-gray-50/80 dark:bg-[#081010]/90">
                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 w-[35%]">
                  Feature / Capability
                </th>
                <th className="py-4 px-4 text-center bg-[#E2F3F1]/70 dark:bg-[#0E2827]/90 border-x border-[#2D8B8B]/20 dark:border-emerald-500/30 w-[23%]">
                  <div className="font-heading text-base font-bold text-[#1A4F4F] dark:text-emerald-300">
                    Scudo ✓
                  </div>
                  <span className="text-[10px] text-[#206E6E] dark:text-emerald-400 font-medium block">
                    All-Age AI Ecosystem
                  </span>
                </th>
                <th className="py-4 px-4 text-center text-xs font-semibold text-gray-600 dark:text-slate-300 w-[14%]">
                  Google Family Link
                </th>
                <th className="py-4 px-4 text-center text-xs font-semibold text-gray-600 dark:text-slate-300 w-[14%]">
                  Qustodio
                </th>
                <th className="py-4 px-4 text-center text-xs font-semibold text-gray-600 dark:text-slate-300 w-[14%]">
                  Bark
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE6E4] dark:divide-white/10 text-xs">
              {filteredData.map((row, idx) => (
                <tr
                  key={row.capability}
                  className={`hover:bg-gray-50/60 dark:hover:bg-white/[0.03] transition-colors ${
                    idx % 2 === 0 ? "bg-white dark:bg-[#0C1515]" : "bg-gray-50/30 dark:bg-[#081010]/40"
                  }`}
                >
                  <td className="py-4 px-6 align-top">
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 dark:bg-emerald-950/60 text-gray-600 dark:text-emerald-300 border border-transparent dark:border-emerald-500/25 mb-1">
                      {row.category}
                    </span>
                    <p className="font-bold text-gray-900 dark:text-white text-sm">{row.capability}</p>
                    <p className="text-gray-500 dark:text-slate-400 mt-1 leading-snug">{row.description}</p>
                  </td>

                  <td className="py-4 px-4 text-center align-middle bg-[#E2F3F1]/40 dark:bg-[#0E2827]/50 border-x border-[#2D8B8B]/20 dark:border-emerald-500/30 font-semibold text-[#1A4F4F]">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100/70 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-transparent dark:border-emerald-500/30 font-bold">
                      <svg className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{row.scudo}</span>
                    </div>
                  </td>

                  <td className="py-4 px-4 text-center align-middle text-gray-600 dark:text-slate-400">
                    <span className={row.familyLink.includes("Not") ? "text-rose-500 dark:text-rose-400 font-medium" : "text-gray-700 dark:text-slate-300"}>
                      {row.familyLink}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-center align-middle text-gray-600 dark:text-slate-400">
                    <span className={row.qustodio.includes("Not") || row.qustodio.includes("No") ? "text-rose-500 dark:text-rose-400 font-medium" : "text-gray-700 dark:text-slate-300"}>
                      {row.qustodio}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-center align-middle text-gray-600 dark:text-slate-400">
                    <span className={row.bark.includes("Not") || row.bark.includes("No") ? "text-rose-500 dark:text-rose-400 font-medium" : "text-gray-700 dark:text-slate-300"}>
                      {row.bark}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 5 Structural Flaws Solved by Scudo */}
        <section className="mt-14 md:mt-16">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
            The 5 Major Gaps in Existing Safety Apps (and How Scudo Solves Them)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            <div className="rounded-2xl bg-white dark:bg-[#0D1818] p-6 border border-gray-200 dark:border-emerald-500/20 shadow-sm transition-colors duration-500">
              <span className="text-xs font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider block mb-1">Gap 1</span>
              <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Siloed Single-Audience Tools</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-2 leading-relaxed">
                Families currently juggle separate apps for child screen rules, women&apos;s personal SOS, and elderly care tracking. Scudo consolidates all three generations into one Guardian Web Portal and Scudo Mobile App.
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0D1818] p-6 border border-gray-200 dark:border-emerald-500/20 shadow-sm transition-colors duration-500">
              <span className="text-xs font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider block mb-1">Gap 2</span>
              <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Alert Fatigue &amp; False Positives</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-2 leading-relaxed">
                Existing apps flood guardians with every minor action until alerts are ignored. Scudo uses 3-tier smart classification: Informational (logged silently), Warning (push banner), and Critical (SOS siren + Twilio SMS).
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0D1818] p-6 border border-gray-200 dark:border-emerald-500/20 shadow-sm transition-colors duration-500">
              <span className="text-xs font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider block mb-1">Gap 3</span>
              <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Zero Addiction &amp; Wellness Quantification</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-2 leading-relaxed">
                Legacy tools count minutes without evaluating behavioral health. Scudo computes a mathematical 0–100 score analyzing night usage ratio, session frequencies, app switch velocity, and daily routine balance.
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0D1818] p-6 border border-gray-200 dark:border-emerald-500/20 shadow-sm transition-colors duration-500">
              <span className="text-xs font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider block mb-1">Gap 4</span>
              <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Blind to Safety &amp; Inactivity Anomalies</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-2 leading-relaxed">
                Late-night commute detours, sudden screen spikes, or prolonged elderly inactivity often go unnoticed until too late. Scudo&apos;s Isolation Forest ML flags deviations greater than 2 standard deviations automatically.
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0D1818] p-6 border border-gray-200 dark:border-emerald-500/20 shadow-sm md:col-span-2 transition-colors duration-500">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">Gap 5 &amp; The Scudo Difference</span>
              <h3 className="font-heading font-bold text-base text-gray-900 dark:text-white">Respectful Care &amp; Positive Reinforcement Across All Ages</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-2 leading-relaxed">
                Cold lockouts damage trust. Scudo adapts to each loved one: unlocking reward mini-games (Flappy Bird &amp; Tic-Tac-Toe) when children maintain healthy habits, giving women discreet commute &amp; SOS confidence, and offering seniors non-intrusive activity care.
              </p>
            </div>
          </div>
        </section>

        {/* Download & Portal Banner */}
        <section className="mt-14 md:mt-16 rounded-3xl bg-white dark:bg-[#0C1515] border border-[#2D8B8B]/30 dark:border-emerald-500/30 p-6 sm:p-8 md:p-10 shadow-lift flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors duration-500">
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              Ready to Protect Every Generation Intelligently?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 mt-1.5 max-w-xl">
              Get the official Scudo Mobile App APK or explore the Guardian Web Portal to protect children, women, and elderly loved ones in one ecosystem.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#2D8B8B] hover:bg-[#206E6E] px-6 py-3 text-sm font-bold text-white shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Scudo APK
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/15 px-6 py-3 text-sm font-semibold text-gray-800 dark:text-white transition-colors"
            >
              Back to Overview
            </Link>
            <a
              href="https://guardian-portal-lovat.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2D8B8B] hover:bg-[#206E6E] px-6 py-3 text-sm font-bold text-white shadow-md transition-all active:scale-95"
            >
              Guardian Portal
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
