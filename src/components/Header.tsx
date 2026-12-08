"use client";

import React, { useEffect, useRef, useState } from "react";
import HoverText from "./ui/HoverText";
import ThemeToggle from "./ThemeToggle";
import gsap from "gsap";

export default function Header() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const [scrolledDown, setScrolledDown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const drawerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLAnchorElement[]>([]);
  const lastYRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeaderVisible(true);
    }, 1000);

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 150);
      if (y > lastYRef.current && y > 100) {
        setScrolledDown(true);
      } else if (y < lastYRef.current) {
        setScrolledDown(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const rows = rowsRef.current.filter(Boolean);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.set(drawer, { autoAlpha: 1 });
      if (isReduced) {
        gsap.set(drawer, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
        gsap.set(rows, { opacity: 1, y: 0 });
      } else {
        const tl = gsap.timeline();
        tl.fromTo(
          drawer,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power3.inOut" }
        ).fromTo(
          rows,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            stagger: 0.05,
            clearProps: "opacity,transform",
          },
          0.18
        );
      }
    } else {
      document.body.style.overflow = "";
      if (isReduced) {
        gsap.set(drawer, { autoAlpha: 0 });
      } else {
        const tl = gsap.timeline();
        tl.to(rows, {
          opacity: 0,
          y: 12,
          duration: 0.2,
          ease: "power2.in",
          stagger: { each: 0.02, from: "end" },
        })
          .to(
            drawer,
            { clipPath: "inset(0% 0% 100% 0%)", duration: 0.38, ease: "power3.inOut" },
            0.06
          )
          .set(drawer, { autoAlpha: 0 });
      }
    }
  }, [menuOpen]);

  const scrollToHash = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/")) {
      setMenuOpen(false);
      return;
    }
    e.preventDefault();
    setMenuOpen(false);
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  let headerClass =
    "fixed inset-x-0 top-0 z-50 px-5 sm:px-8 lg:px-[3vw] py-3.5 lg:py-[1vw] transition-all duration-700 ease-out ";
  if (!headerVisible) {
    headerClass += "-translate-y-full";
  } else if (scrolledDown && !menuOpen) {
    headerClass += "-translate-y-full max-[1025px]:translate-y-0";
  } else {
    headerClass += "translate-y-0";
  }
  if (scrolled) {
    headerClass += " bg-black/50 backdrop-blur-lg border-b border-white/10";
  }

  const navLinks = [
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Features", href: "#features" },
    { label: "AI Engine", href: "#smarter" },
    { label: "Comparison", href: "/compare" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Impact", href: "#stories" },
    { label: "FAQs", href: "#faq" },
  ];

  return (
    <>
      <header className={headerClass}>
        <div className="flex items-center justify-between gap-4">
          <a
            className="relative z-[60] flex items-center group shrink-0"
            aria-label="Scudo home"
            href="/"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-xl bg-white/95 p-1 shadow-md overflow-hidden transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                <img
                  alt="Scudo Logo"
                  fetchPriority="high"
                  loading="eager"
                  width={48}
                  height={48}
                  decoding="async"
                  className="w-full h-full object-contain"
                  src="/assets/media/scudo-logo.png"
                />
              </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl lg:text-[1.45vw] font-bold tracking-tight text-white leading-tight">
                Scudo
              </span>
              <span className="text-[10px] sm:text-[11px] lg:text-[0.62vw] uppercase tracking-wider text-[#A7F3D0] font-medium leading-none">
                All-Age Safety &amp; APK
              </span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-[2vw]">
          {navLinks.map((link) => (
            <HoverText
              key={link.label}
              text={link.label}
              href={link.href}
              onClick={(e) => scrollToHash(e, link.href)}
              showLine
              className="font-body text-sm xl:text-20"
              containerClassName="mt-1 text-white/90 hover:text-white"
            />
          ))}
        </nav>

        {/* Desktop Dual CTA + Theme Toggle */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <ThemeToggle variant="header" />

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="flex h-9 items-center gap-2 rounded-full bg-[#2D8B8B] hover:bg-[#206E6E] px-4 text-sm font-bold text-white shadow-md transition-all active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download APK</span>
          </button>

          <HoverText
            text="Guardian Portal"
            href="https://guardian-portal-lovat.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            showArrow
            className="font-body text-sm tracking-tight text-black dark:text-white"
            arrowClassName="text-black dark:text-white"
            containerClassName="h-9 rounded-full bg-white dark:bg-[#102020] dark:border dark:border-emerald-500/30 px-4 text-black dark:text-white"
          />
        </div>

        {/* Mobile/Tablet Controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle variant="header" />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen ? "true" : "false"}
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-[60] flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/15"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-[10%] h-[1.5px] w-full bg-white transition-all duration-300 ${
                  menuOpen ? "top-[50%] -translate-y-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[50%] -translate-y-1/2 h-[1.5px] w-full bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[90%] h-[1.5px] w-full bg-white transition-all duration-300 ${
                  menuOpen ? "top-[50%] -translate-y-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer (sibling outside <header> so transform/backdrop-blur never clips fixed positioning) */}
      <div
        ref={drawerRef}
        style={{
          clipPath: "inset(0% 0% 100% 0%)",
          visibility: "hidden",
          opacity: 0,
        }}
        className="fixed inset-0 z-40 lg:hidden h-dvh w-full bg-[#050C0C] px-6 sm:px-10 pb-8 pt-24 overflow-y-auto"
      >
        <nav className="flex min-h-full flex-col justify-between gap-8">
          <div className="flex flex-col gap-3 sm:gap-4">
            {navLinks.map((link, idx) => (
              <HoverText
                key={link.label}
                ref={(el) => {
                  if (el) rowsRef.current[idx] = el as unknown as HTMLAnchorElement;
                }}
                text={link.label}
                href={link.href}
                onClick={(e) => scrollToHash(e, link.href)}
                showLine
                className="font-heading text-2xl sm:text-3xl font-semibold leading-tight text-white"
                containerClassName="mt-1 text-white"
                data-mobile-menu-row="true"
              />
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-white/15">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
              }}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2D8B8B] text-base font-bold text-white shadow-lg active:scale-95 cursor-pointer"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Scudo APK (34 MB)
            </button>

            <HoverText
              ref={(el) => {
                if (el) rowsRef.current[navLinks.length] = el as unknown as HTMLAnchorElement;
              }}
              text="Launch Guardian Portal"
              href="https://guardian-portal-lovat.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              showArrow
              className="font-body text-base font-semibold text-black"
              arrowClassName="text-black"
              containerClassName="h-12 w-full justify-center rounded-full bg-white px-6 text-black"
              data-mobile-menu-row="true"
            />
          </div>
        </nav>
      </div>
    </>
  );
}
