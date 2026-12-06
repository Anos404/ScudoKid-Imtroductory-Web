"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CounterItem {
  value: string;
  label: string;
}

const STATS_DATA: CounterItem[] = [
  { value: "3", label: "Generations Protected (Child · Women · Senior)" },
  { value: "45s", label: "SOS Emergency Response" },
  { value: "100", label: "AI Risk & Wellness Scale" },
  { value: "4", label: "UN SDG Goals Addressed" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const counterContainerRefs = useRef<HTMLDivElement[]>([]);
  const labelRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (headingRef.current) {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: isReduced ? 0 : 24 },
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

    counterContainerRefs.current.forEach((counter) => {
      if (!counter) return;
      let idx = 0;

      Array.from(counter.children).forEach((child) => {
        if (child.tagName === "DIV" && child.classList.contains("overflow-hidden")) {
          const column = child.firstElementChild as HTMLElement;
          if (!column) return;
          const targetDigit = parseInt(column.getAttribute("data-target") || "0", 10);
          const currentIdx = idx;
          idx++;

          if (isReduced) {
            gsap.set(column, { y: `-${10 * targetDigit}%` });
            return;
          }

          gsap.to(column, {
            y: `-${10 * targetDigit}%`,
            duration: 1.5,
            delay: currentIdx * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: child,
              start: "top 85%",
            },
          });
        } else if (child.tagName === "SPAN") {
          idx += (child.textContent || "").length;
        }
      });
    });

    labelRefs.current.forEach((label, i) => {
      if (!label) return;
      gsap.fromTo(
        label,
        { opacity: 0, y: isReduced ? 0 : 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: label,
            start: "top 85%",
            once: true,
          },
        }
      );
    });
  }, []);

  const renderRollingNumber = (val: string, counterIdx: number) => {
    const chars = val.split("");
    return (
      <div
        ref={(el) => {
          if (el) counterContainerRefs.current[counterIdx] = el;
        }}
        className="flex items-end gap-[0.04em] font-medium text-4xl sm:text-5xl lg:text-[3.5vw] leading-none"
        style={{ fontWeight: 500, color: "#ffffff" }}
      >
        {chars.map((char, i) => {
          const isDigit = !isNaN(parseInt(char, 10));
          if (!isDigit) {
            return (
              <span key={i} className="leading-none" style={{ color: "#ffffff" }}>
                {char}
              </span>
            );
          }
          return (
            <div key={i} className="overflow-hidden inline-block relative h-[1em] w-[0.62em]">
              <div className="flex flex-col leading-none" data-target={char}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <span key={digit} className="leading-none" style={{ color: "#ffffff" }}>
                    {digit}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[75vh] lg:h-screen w-full overflow-hidden bg-black text-white flex items-center"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={2400}
          height={1600}
          decoding="async"
          className="h-full w-full scale-110 object-cover"
          style={{ color: "transparent" }}
          src="/assets/media/trust.1duiqfdptb6qh.webp"
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/55" />

      <div className="relative z-10 flex h-full w-full items-center justify-center px-5 sm:px-8 lg:px-[8vw] py-14 lg:py-8">
        <div className="relative w-full max-w-360 lg:h-[75vh] overflow-hidden rounded-3xl lg:rounded-[1.6vw]">
          <div className="overflow-hidden pointer-events-none absolute inset-0">
            <img
              alt="Scudo Ecosystem Protection & Trust"
              loading="lazy"
              width={1440}
              height={736}
              decoding="async"
              className="w-full h-full object-cover scale-110"
              style={{ color: "transparent" }}
              src="/assets/media/trust.1duiqfdptb6qh.webp"
            />
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/35" />

          <div className="relative flex h-full flex-col justify-between gap-12 sm:gap-16 p-7 sm:p-10 lg:p-[3.5vw]">
            <h2
              ref={headingRef}
              className="font-heading w-full lg:w-[60%] leading-[1.08] font-normal tracking-[-0.02em] opacity-0"
            >
              Engineered for Proven All-Age Safety Impact
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-[3vw]">
              {STATS_DATA.map((item, idx) => (
                <div key={item.label} className="flex flex-col">
                  <div className="flex h-11 sm:h-12 lg:h-[3.5vw] items-end leading-none">
                    {renderRollingNumber(item.value, idx)}
                  </div>

                  <div className="mt-3 lg:mt-[1.2vw] h-px w-full bg-white/50" />

                  <span
                    ref={(el) => {
                      if (el) labelRefs.current[idx] = el;
                    }}
                    className="mt-2.5 lg:mt-[0.9vw] text-base lg:text-22 tracking-wide text-white/90 opacity-0"
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
