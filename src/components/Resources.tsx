"use client";

import React, { useEffect, useRef, useState } from "react";
import ArrowButton from "./ui/ArrowButton";
import HoverText from "./ui/HoverText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Article {
  title: string;
  date: string;
  image: string;
}

const ARTICLES: Article[] = [
  {
    title: "Isolation Forest ML for Multi-Age Behavioral & Safety Anomalies",
    date: "October 2026",
    image: "/assets/media/blog1.41sziov0xtki9.webp",
  },
  {
    title: "Designing Safe Commute Corridors & <45s SOS for Women's Safety",
    date: "September 2026",
    image: "/assets/media/blog2.2-u2d703v7nxx.webp",
  },
  {
    title: "Proactive Inactivity & Wandering Alerts in Old Age Care",
    date: "August 2026",
    image: "/assets/media/blog3.1p2xpkxbs5ocg.webp",
  },
  {
    title: "Non-Punitive Digital Wellness & Positive Habit Streaks for Youth",
    date: "July 2026",
    image: "/assets/media/blog4.0c3673g_6n_kt.webp",
  },
  {
    title: "Tackling Alert Fatigue with 3-Tier Event Classification",
    date: "June 2026",
    image: "/assets/media/blog5.18gxpcz4g_jlw.webp",
  },
];

export default function Resources() {
  const [scrollIndex, setScrollIndex] = useState(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const allArticlesRef = useRef<HTMLDivElement>(null);
  const arrowsRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const maxIndex = ARTICLES.length - 1;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    [headingRef.current, paragraphRef.current, allArticlesRef.current, arrowsRef.current].forEach(
      (el) => {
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
      }
    );

    const rail = railRef.current;
    if (rail) {
      if (isReduced || window.innerWidth <= 1025) {
        gsap.set(rail, { xPercent: 0, opacity: 1 });
      } else {
        gsap.fromTo(
          rail,
          { xPercent: 25, opacity: 0 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: { trigger: rail, start: "top 85%", once: true },
          }
        );
      }
    }
  }, []);

  const scrollToCard = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(maxIndex, targetIndex));
    setScrollIndex(clamped);
    const scroller = scrollerRef.current;
    const card = cardRefs.current[clamped];
    if (scroller && card) {
      scroller.scrollTo({
        left: card.offsetLeft - scroller.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => scrollToCard(scrollIndex - 1);
  const handleNext = () => scrollToCard(scrollIndex + 1);

  return (
    <section
      id="resources"
      className="relative w-full overflow-hidden bg-white dark:bg-[#070F0F] py-16 md:py-[7%] text-black dark:text-white transition-colors duration-500"
    >
      <div className="px-5 sm:px-8 lg:px-[5%]">
        <h2
          ref={headingRef}
          className="font-heading w-full lg:w-[55vw] leading-[1.1] font-normal tracking-[-0.02em] text-black dark:text-white opacity-0"
        >
          Research, Papers &amp; Engineering Insights
        </h2>

        <p
          ref={paragraphRef}
          className="text-24 mt-4 lg:mt-[1.6vw] max-w-full lg:max-w-[38vw] leading-[1.6] text-black/80 dark:text-slate-300 opacity-0"
        >
          Scientific and architectural publications authored for the Scudo all-age safety ecosystem.
        </p>
      </div>

      <div className="mt-8 lg:mt-[4vw] flex flex-col lg:flex-row items-stretch gap-6 lg:gap-[3vw] lg:pl-[5%]">
        {/* Left Column Controls */}
        <div className="flex w-full lg:w-[24%] lg:pb-[2vw] shrink-0 flex-row lg:flex-col items-center lg:items-start justify-between px-5 sm:px-8 lg:px-0">
          <div ref={allArticlesRef} className="w-fit opacity-0">
            <HoverText
              text="All Research"
              href="#resources"
              className="text-base lg:text-22 tracking-tight text-white"
              containerClassName="w-fit rounded-full bg-[#2D8B8B] px-6 py-3 lg:px-[1.8vw] lg:py-[0.7vw] text-white"
            />
          </div>

          <div ref={arrowsRef} className="w-fit opacity-0">
            <div className="flex items-center gap-3">
              <ArrowButton
                direction="prev"
                onClick={handlePrev}
                disabled={scrollIndex === 0}
              />
              <ArrowButton
                direction="next"
                onClick={handleNext}
                disabled={scrollIndex >= maxIndex}
              />
            </div>
          </div>
        </div>

        {/* Right Carousel Track */}
        <div ref={railRef} className="relative min-w-0 flex-1">
          <div
            ref={scrollerRef}
            className="w-full overflow-x-auto snap-x snap-mandatory scroll-smooth"
          >
            <div className="flex w-max select-none px-5 sm:px-8 lg:px-0 lg:pr-[5%] gap-4 sm:gap-6 lg:gap-[1.5vw]">
              {ARTICLES.map((article, idx) => (
                <div
                  key={article.title}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="shrink-0 snap-start"
                >
                  <article className="group relative h-[380px] sm:h-[420px] lg:h-[34vw] w-[80vw] sm:w-[46vw] lg:w-[30vw] max-w-[440px] shrink-0 overflow-hidden rounded-2xl lg:rounded-[1.4vw] cursor-pointer">
                    <img
                      alt={article.title}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="object-cover size-full rounded-lg overflow-hidden transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ color: "transparent" }}
                      src={article.image}
                    />

                    {/* Bottom overlay panel */}
                    <div className="absolute inset-x-0 bottom-0 rounded-t-lg bg-black/55 px-5 py-5 sm:px-6 sm:py-6 lg:px-[1.8vw] lg:py-[1.6vw] backdrop-blur-md transition-all duration-500 transform translate-y-0 lg:translate-y-[32%] lg:group-hover:translate-y-0">
                      <h3 className="w-[95%] text-lg sm:text-xl lg:text-30 leading-[1.25] font-normal text-white">
                        {article.title}
                      </h3>

                      <p className="text-xs sm:text-sm lg:text-18 mt-2 lg:mt-[0.8vw] text-white/75">
                        {article.date}
                      </p>

                      <div className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                        <HoverText
                          text="Read Article"
                          href="#resources"
                          showLine
                          className="text-sm sm:text-base lg:text-22 tracking-tight text-white"
                          containerClassName="mt-3 lg:mt-[1.2vw] text-white"
                        />
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
