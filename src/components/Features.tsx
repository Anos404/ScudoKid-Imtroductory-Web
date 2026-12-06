"use client";

import React, { useEffect, useRef } from "react";
import HoverText from "./ui/HoverText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface FeatureCardItem {
  icon: string;
  label: string;
}

interface FeatureCardData {
  id: number;
  title: string;
  description: string;
  items: FeatureCardItem[];
}

const CARDS: FeatureCardData[] = [
  {
    id: 1,
    title: "AI Behavior & Anomaly Engine",
    description:
      "Continuous behavioral telemetry evaluation for children, women, and seniors—producing Low, Medium, and High risk classifications with 7-day and 30-day predictive trends.",
    items: [
      { icon: "/assets/media/system.1ljjyh27kp9zx.svg", label: "Isolation Forest ML" },
      { icon: "/assets/media/energy.3mpiysm5ns4jp.svg", label: "0–100 Wellness & Risk" },
      { icon: "/assets/media/property.0y95hmeo9n5f-.svg", label: "Deviation Alerts (>2σ)" },
      { icon: "/assets/media/home.1e0bnzohlcyhs.svg", label: "Natural Language AI" },
    ],
  },
  {
    id: 2,
    title: "Women's Safety & Rapid SOS",
    description:
      "Built for safe daily commutes and solo travel. One-tap silent or audible SOS broadcasts high-precision GPS, live audio/video check-in, and Twilio SMS to trusted guardians in under 45 seconds.",
    items: [
      { icon: "/assets/media/priority.25ha3b0f2gwif.svg", label: "< 45s SOS + Twilio SMS" },
      { icon: "/assets/media/safety.3hh0dlt0zo116.svg", label: "Safe Commute Corridors" },
      { icon: "/assets/media/dev-api.124sc8_i0wupz.svg", label: "WebRTC Video & Voice" },
      { icon: "/assets/media/personnel-ass.3ngq7ekvlqbv9.svg", label: "Trusted Circle Alerts" },
    ],
  },
  {
    id: 3,
    title: "Old Age & Senior Care",
    description:
      "Proactive elder protection that respects independence. Detects prolonged device inactivity or sudden routine shifts, guards against wandering outside safe zones, and offers one-tap caregiver dialing.",
    items: [
      { icon: "/assets/media/service-schedule.43kag2h2c_iwe.svg", label: "Inactivity & Fall Signals" },
      { icon: "/assets/media/property.0y95hmeo9n5f-.svg", label: "Wandering Geo-Fences" },
      { icon: "/assets/media/service-history.3n7_yamh0i5pn.svg", label: "Daily Routine Check-Ins" },
      { icon: "/assets/media/professionals.26noz0r-sqeot.svg", label: "Caregiver Escalation" },
    ],
  },
  {
    id: 4,
    title: "Real-Time Geo-Fencing",
    description:
      "Guardians draw interactive safe zones and commute corridors on Google Maps. Haversine GPS validation checks live coordinates and fires instant breach alerts within 45 seconds.",
    items: [
      { icon: "/assets/media/property.0y95hmeo9n5f-.svg", label: "Live GPS Telemetry" },
      { icon: "/assets/media/safety.3hh0dlt0zo116.svg", label: "School, Work & Home Zones" },
      { icon: "/assets/media/priority.25ha3b0f2gwif.svg", label: "< 45s Breach Alerts" },
      { icon: "/assets/media/service-history.3n7_yamh0i5pn.svg", label: "Encrypted Route History" },
    ],
  },
  {
    id: 5,
    title: "Child Wellness & Positive Habits",
    description:
      "Category-based web & app filtering paired with transparent notices and positive reinforcement—unlocking reward mini-games when children meet healthy screen and sleep targets.",
    items: [
      { icon: "/assets/media/energy.3mpiysm5ns4jp.svg", label: "Healthy Habit Streaks" },
      { icon: "/assets/media/cloud.3sharn5600nmt.svg", label: "Flappy Bird & Tic-Tac-Toe" },
      { icon: "/assets/media/safety.3hh0dlt0zo116.svg", label: "Smart Content Filtering" },
      { icon: "/assets/media/book-service.1n8g1qif9waan.svg", label: "Guardian Approval Flow" },
    ],
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      [headingRef.current, paragraphRef.current].forEach((el) => {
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

      const pinWrapper = pinWrapperRef.current;
      const cards = cardRefs.current.filter(Boolean);
      if (!pinWrapper || !cards.length || isReduced) return;

      const mm = gsap.matchMedia();

      // Pinned deck only on tablet/desktop (>= 768px) so mobile stays cleanly scrollable
      mm.add("(min-width: 768px)", () => {
        const getTabOffset = () => (window.innerWidth <= 1025 ? 20 : 26);

        gsap.set(cards[0], { yPercent: 0, y: 0, scale: 1, opacity: 1 });

        cards.slice(1).forEach((card) => {
          gsap.set(card, {
            yPercent: 100,
            y: 0,
            scale: 1,
            opacity: 0,
          });
        });

        const tl = gsap.timeline();

        cards.slice(1).forEach((card, idx) => {
          const step = idx;
          const targetStackY = (step + 1) * getTabOffset();

          tl.fromTo(
            card,
            { yPercent: 100, y: 0, opacity: 0 },
            {
              yPercent: 0,
              y: targetStackY,
              opacity: 1,
              ease: "power1.out",
              duration: 1,
            },
            step
          );

          for (let prev = 0; prev <= step; prev++) {
            tl.to(
              cards[prev],
              {
                scale: 1 - (step + 1 - prev) * 0.018,
                ease: "none",
                duration: 1,
              },
              step
            );
          }
        });

        ScrollTrigger.create({
          trigger: pinWrapper,
          start: "top 85px",
          end: () => `+=${(cards.length - 1) * 520}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.3,
          animation: tl,
          invalidateOnRefresh: true,
        });

        const refreshTimeout = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 150);

        return () => clearTimeout(refreshTimeout);
      });

      // Clean mobile entrance without pinning
      mm.add("(max-width: 767px)", () => {
        cards.forEach((card) => {
          gsap.set(card, { clearProps: "transform,opacity" });
          gsap.fromTo(
            card,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="kyntra-container w-full bg-white dark:bg-[#070F0F] text-black dark:text-white !pb-8 md:!pb-0 !mb-0 transition-colors duration-500"
    >
      <div className="mx-auto pb-0 max-w-400">
        <div className="max-w-full lg:max-w-[50vw]">
          <h2
            ref={headingRef}
            className="font-heading leading-[1.12] font-normal tracking-[-0.02em] text-black dark:text-white opacity-0"
          >
            Comprehensive Multi-Generational Safety Architecture
          </h2>

          <p
            ref={paragraphRef}
            className="text-24 mt-4 lg:mt-[1.6vw] pb-6 md:pb-4 max-w-full lg:max-w-[38vw] tracking-wide leading-normal text-black/80 dark:text-slate-300 opacity-0"
          >
            From children&apos;s digital wellness to women&apos;s personal security and elderly care monitoring, Scudo adapts its AI telemetry to protect every member of your family.
          </p>
        </div>
      </div>

      {/* Pinned Stacking Cards Deck (Desktop/Tablet) & Clean Vertical Stack (Mobile) */}
      <div
        ref={pinWrapperRef}
        className="relative z-10 w-full mt-4 md:mt-8 pb-6 md:pb-12 motion-reduce:pb-0 bg-white dark:bg-[#070F0F] transition-colors duration-500"
      >
        <div className="relative mx-auto flex flex-col gap-5 md:block md:h-[520px] lg:h-[500px] w-full max-w-400 motion-reduce:h-fit">
          {CARDS.map((card, idx) => (
            <div
              key={card.id}
              ref={(el) => {
                if (el) cardRefs.current[idx] = el;
              }}
              style={{
                zIndex: idx + 1,
                borderRadius: "28px",
                transformOrigin: "top center",
                willChange: "transform, opacity",
              }}
              className="relative md:absolute md:inset-x-0 md:top-0 flex h-auto md:min-h-[410px] lg:min-h-[395px] flex-col overflow-hidden border p-6 sm:p-8 lg:px-[2.4vw] lg:py-[2vw] motion-reduce:static motion-reduce:mb-6 motion-reduce:h-fit bg-white dark:bg-[#0D1818] text-black dark:text-white border-black/15 dark:border-emerald-500/25 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.12)] dark:shadow-[0_15px_35px_-10px_rgba(0,0,0,0.6)] transition-colors duration-500"
            >
              <h3 className="text-44 font-normal font-heading tracking-[-0.01em] mb-3 md:mb-0 text-[#2D8B8B] dark:text-[#34D399]">
                {card.title}
              </h3>

              <div className="my-3 lg:my-[1.2vw] hidden md:block h-px w-full bg-black/15 dark:bg-white/10" />

              <div className="flex flex-col md:flex-row pt-1 md:pt-2 items-start justify-between gap-6 lg:gap-[3vw]">
                {/* Grid of 4 items */}
                <div className="grid w-full md:w-[50%] grid-cols-1 sm:grid-cols-2 gap-y-2 sm:gap-y-4 order-2 md:order-1">
                  {card.items.map((item, itemIdx) => {
                    const isEven = itemIdx % 2 === 0;
                    const isTop = itemIdx < 2;
                    return (
                      <div
                        key={item.label}
                        className={`flex items-center w-full gap-3.5 py-2.5 sm:py-1 border-black/15 dark:border-white/10 ${
                          isEven
                            ? "sm:border-r sm:pr-4"
                            : "sm:pl-4"
                        } ${itemIdx > 0 ? "border-t sm:border-t-0" : ""} ${
                          !isTop ? "sm:pt-2" : ""
                        }`}
                      >
                        <span className="flex size-10 sm:size-11 shrink-0 items-center justify-center rounded-lg bg-[#2D8B8B] dark:bg-[#164E4D]">
                          <img
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            width={40}
                            height={40}
                            decoding="async"
                            className="size-5 sm:size-6 object-contain"
                            style={{ color: "transparent" }}
                            src={item.icon}
                          />
                        </span>
                        <span className="text-base lg:text-22 text-black dark:text-slate-100 leading-snug">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Right description & Discover More button */}
                <div className="flex w-full md:w-[44%] flex-col items-start gap-5 order-1 md:order-2">
                  <p className="text-base lg:text-22 leading-relaxed text-black/80 dark:text-slate-300">
                    {card.description}
                  </p>

                  <HoverText
                    text="Discover More"
                    href="#how-it-works"
                    showArrow
                    className="text-sm lg:text-base text-white"
                    arrowClassName="text-white"
                    containerClassName="rounded-full px-6 py-3 bg-[#2D8B8B] hover:bg-[#206E6E] text-white"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
