"use client";

import React, { useEffect, useRef } from "react";
import HoverText from "./ui/HoverText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface StepData {
  title: string;
  description: string;
}

const STEPS: StepData[] = [
  {
    title: "QR & 6-Digit Pairing",
    description:
      "Guardian generates a linking code on the web portal. Select a Child, Women's Safety, or Senior Care profile and scan to start 45-second telemetry.",
  },
  {
    title: "Baseline Routine & Habit Learning",
    description:
      "The AI engine learns daily screen habits, regular commute routes, and elderly activity routines over 7 rolling days.",
  },
  {
    title: "Active Multi-Age Protection",
    description:
      "Safe commute corridors, senior wandering geo-fences, inactivity checks, and smart content filters run silently without draining battery.",
  },
  {
    title: "Instant SOS & Calm Peace of Mind",
    description:
      "One-tap SOS broadcasts live GPS & SMS in under 45 seconds, children earn habit rewards, and caregivers receive calm, triaged alerts.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    [headingRef.current, paragraphRef.current, buttonRef.current].forEach((el) => {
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

    const steps = stepRefs.current.filter(Boolean);
    if (!steps.length || !sectionRef.current) return;

    const lines: SVGLineElement[] = [];
    const dots: SVGCircleElement[] = [];
    const blocks: HTMLElement[] = [];

    steps.forEach((step) => {
      const svg = step.querySelector("svg");
      if (svg) {
        const lineElements = svg.querySelectorAll("line");
        if (lineElements[1]) lines.push(lineElements[1]);
        const circle = svg.querySelector("circle");
        if (circle) dots.push(circle);
      }
      const block = step.querySelector<HTMLElement>(".step-block");
      if (block) blocks.push(block);
    });

    const accent = "#2D8B8B";

    if (isReduced) {
      lines.forEach((l) => gsap.set(l, { strokeDasharray: "none", strokeDashoffset: 0 }));
      dots.forEach((d) => gsap.set(d, { fill: accent, attr: { cy: 130 } }));
      blocks.forEach((b) => {
        gsap.set(b, { opacity: 1 });
        const t = b.querySelector(".step-title");
        if (t) gsap.set(t, { color: accent });
      });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "10% 55%",
        end: "90% 70%",
        scrub: 0.4,
      },
    });

    lines.forEach((line, i) => {
      const dot = dots[i];
      gsap.set(line, { strokeDasharray: 130, strokeDashoffset: 130 });
      if (i === 0 && dot) tl.to(dot, { fill: accent, duration: 0.1 });
      tl.to(line, { strokeDashoffset: 0, ease: "none" });
      if (dot) tl.fromTo(dot, { attr: { cy: 0 } }, { attr: { cy: 130 }, ease: "none" }, "<");
      if (i > 0 && dot) tl.to(dot, { fill: accent, duration: 0.1 }, "<0.1");
    });

    blocks.forEach((b) => {
      const title = b.querySelector(".step-title");
      const cfg = { trigger: b, start: "top 65%", end: "top 45%", scrub: 0.2 };
      gsap.fromTo(b, { opacity: 0.3 }, { opacity: 1, ease: "power2.out", scrollTrigger: cfg });
      if (title) gsap.fromTo(title, { color: "currentColor" }, { color: accent, ease: "none", scrollTrigger: cfg });
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="kyntra-container relative w-full bg-white dark:bg-[#070F0F] text-black dark:text-white transition-colors duration-500"
    >
      <div className="mx-auto flex max-w-400 flex-col gap-5 lg:gap-[2vw] text-center">
        <h2
          ref={headingRef}
          className="font-heading leading-[1.15] font-normal tracking-[-0.02em] text-black dark:text-white opacity-0"
        >
          How Scudo Works
        </h2>

        <p
          ref={paragraphRef}
          className="text-24 mx-auto tracking-wide max-w-3xl leading-[1.6] text-black/80 dark:text-slate-300 opacity-0"
        >
          Scudo makes protection for children, women, and elderly family members proactive and seamless in four simple steps—from rapid pairing to intelligent alerts.
        </p>
      </div>

      <div className="relative mx-auto mt-10 lg:mt-[4vw] flex w-full max-w-3xl flex-col items-center">
        {STEPS.map((step, idx) => (
          <div
            key={step.title}
            ref={(el) => {
              if (el) stepRefs.current[idx] = el;
            }}
            className="flex mb-4 lg:mb-[1.5vw] w-full flex-col items-center"
          >
            <svg width="20" height="130" className="overflow-visible h-24 sm:h-[130px]">
              <line x1="10" y1="0" x2="10" y2="130" stroke="#D1D5DB" className="dark:stroke-white/20" strokeWidth="1.5" />
              <line x1="10" y1="0" x2="10" y2="130" stroke="#2D8B8B" strokeWidth="1.5" />
              <circle cx="10" cy="0" r="6" fill="#f8f8f8" className="dark:fill-[#070F0F]" stroke="#2D8B8B" strokeWidth="1.5" />
            </svg>

            <div className="step-block mt-5 mb-3 space-y-2.5 text-center px-2">
              <h3 className="step-title font-heading text-2xl sm:text-3xl lg:text-[1.75vw] font-normal text-black dark:text-white">
                {step.title}
              </h3>
              <p className="text-22 max-w-xl mx-auto text-[#333333] dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div ref={buttonRef} className="mt-10 lg:mt-[3vw] flex justify-center opacity-0">
        <HoverText
          text="Explore Ecosystem"
          href="#features"
          showArrow
          className="font-body text-base lg:text-22 tracking-tight text-white"
          arrowClassName="text-white"
          containerClassName="rounded-full px-8 py-3.5 lg:px-[2.5vw] lg:py-[1vw] text-white bg-[#2D8B8B]"
        />
      </div>
    </section>
  );
}
