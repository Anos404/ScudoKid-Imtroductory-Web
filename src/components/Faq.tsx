"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface FaqItem {
  id: string;
  question: string;
  answers: string[];
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How is Scudo built for overall safety instead of child safety alone?",
    answers: [
      "Scudo evolved from child digital protection into a complete multi-generational safety ecosystem serving children, women, and elderly (old age) family members inside one unified mobile app and Guardian Web Portal.",
      "Families can configure Child Safety profiles (digital wellness, addiction scoring, safe web filtering, and habit rewards), Women's Safety profiles (safe commute corridors, late-night route anomaly alerts, and one-tap silent or audible SOS), and Old Age Care profiles (inactivity anomaly detection, wandering geo-fences, and one-tap caregiver calling).",
    ],
  },
  {
    id: "faq-2",
    question: "How does Scudo protect women during daily commutes and solo travel?",
    answers: [
      "Women can enable Safe Commute Corridors on interactive maps and arm one-tap silent or audible SOS triggers. If a commute is delayed or a user steps off-route, Scudo notifies trusted contacts with live GPS coordinates.",
      "In an emergency, tapping SOS broadcasts live location, activates an optional deterrent siren, opens encrypted WebRTC audio/video support, and sends fallback Twilio SMS alerts within 45 seconds.",
    ],
  },
  {
    id: "faq-3",
    question: "What features does Scudo offer for old age and elderly safety?",
    answers: [
      "For senior loved ones, Scudo's Isolation Forest ML monitors normal daily phone activity and routines over a 7-day rolling baseline. Prolonged inactivity or unusual lack of movement automatically flags caregivers without intrusive cameras.",
      "Caregivers can also set gentle home/neighborhood wandering geo-fences and provide seniors with an accessible, large-button one-tap SOS and family calling interface.",
    ],
  },
  {
    id: "faq-4",
    question: "How does Scudo solve parental & caregiver alert fatigue?",
    answers: [
      "Scudo implements a smart 3-tier event classification: Informational events (routine check-ins or habit milestones) are logged silently to the dashboard; Warning events (commute delays or geofence exits) trigger a push banner; and Critical events (SOS triggers or prolonged senior inactivity) activate instant Twilio SMS and siren alerts.",
    ],
  },
  {
    id: "faq-5",
    question: "What technology stack powers the Scudo ecosystem?",
    answers: [
      "Scudo is built as a 3-tier distributed client-server ecosystem: Next.js/React with Tailwind CSS for the Guardian Web Portal, Android (Kotlin / React Native) with Firebase SDK for the mobile app, Node.js/Express with TypeORM and PostgreSQL/Redis for the backend, and Python (TensorFlow, Scikit-learn, Gemini/Gemma) for the AI engine.",
    ],
  },
];

export default function Faq() {
  const [openId, setOpenId] = useState<string>("faq-1");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const regionRefs = useRef<Record<string, HTMLDivElement | null>>({});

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
  }, []);

  const toggleItem = (id: string) => {
    const isCurrentlyOpen = openId === id;
    const newId = isCurrentlyOpen ? "" : id;
    setOpenId(newId);

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = isReduced ? 0 : 0.45;

    if (openId && regionRefs.current[openId]) {
      const region = regionRefs.current[openId]!;
      gsap.killTweensOf(region);
      gsap.to(region, {
        height: 0,
        duration: dur,
        ease: "power2.out",
        onComplete: () => {
          region.style.overflow = "hidden";
        },
      });
    }

    if (!isCurrentlyOpen && regionRefs.current[id]) {
      const region = regionRefs.current[id]!;
      gsap.killTweensOf(region);
      region.style.height = "auto";
      region.style.overflow = "hidden";
      const h = region.scrollHeight;
      region.style.height = "0px";

      gsap.to(region, {
        height: h,
        duration: dur,
        ease: "power2.out",
        onComplete: () => {
          region.style.height = "auto";
          region.style.overflow = "visible";
        },
      });
    }
  };

  return (
    <section id="faq" className="kyntra-container relative w-full bg-white dark:bg-[#070F0F] text-black dark:text-white transition-colors duration-500">
      <div className="mx-auto max-w-400">
        <h2
          ref={headingRef}
          className="font-heading mb-8 md:mb-12 leading-[1.15] font-normal tracking-[-0.02em] text-black dark:text-white opacity-0"
        >
          Frequently Asked Questions
        </h2>

        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen ? "true" : "false"}
              aria-controls={`faq-a-${index + 1}`}
              id={`faq-q-${index + 1}`}
              onClick={() => toggleItem(item.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleItem(item.id);
                }
              }}
              className="cursor-pointer group relative rounded-2xl lg:rounded-lg transition-[padding,color] duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] aria-expanded:py-2 sm:aria-expanded:py-3"
            >
              {/* Expanding Teal Background Pill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
              >
                <div
                  className={`absolute inset-0 origin-top bg-[#2D8B8B] transition-transform duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-reduce:transition-none ${
                    isOpen ? "scale-y-100" : "scale-y-0"
                  }`}
                />
              </div>

              {/* Separator line */}
              <div
                data-line-draw="true"
                className={`absolute inset-x-2 sm:inset-x-4 bottom-0 z-[2] h-px bg-black/20 dark:bg-white/15 transition-opacity duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />

              {/* Question Row */}
              <div
                className={`flex w-full items-center justify-between gap-4 sm:gap-6 relative z-[2] font-heading font-normal transition-colors duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] px-4 sm:px-6 py-4 sm:py-5 lg:py-[1.5vw] text-lg sm:text-xl lg:text-[1.6vw] text-left ${
                  isOpen ? "text-white" : "text-black dark:text-white"
                }`}
              >
                <div className="flex-1">
                  <div>{item.question}</div>
                </div>

                <div className="shrink-0">
                  <div
                    data-open={isOpen ? "" : undefined}
                    className={`flex size-9 sm:size-10 lg:size-[2.4vw] lg:min-w-[36px] lg:min-h-[36px] items-center justify-center rounded-full transition-colors duration-500 ${
                      isOpen
                        ? "bg-white text-[#2D8B8B]"
                        : "bg-[#2D8B8B] text-white"
                    }`}
                  >
                    <span
                      className="relative flex h-full w-full items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="absolute h-[1.5px] w-[40%] bg-current" />
                      <span
                        className={`absolute h-[1.5px] w-[40%] bg-current transition-transform duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-reduce:transition-none ${
                          isOpen ? "rotate-0" : "rotate-90"
                        }`}
                      />
                    </span>
                  </div>
                </div>
              </div>

              {/* Accordion Content Panel */}
              <div
                ref={(el) => {
                  regionRefs.current[item.id] = el;
                }}
                id={`faq-a-${index + 1}`}
                role="region"
                aria-labelledby={`faq-q-${index + 1}`}
                style={{
                  height: isOpen ? "auto" : "0px",
                  overflow: isOpen ? "visible" : "hidden",
                }}
                className="relative z-[2]"
              >
                <div className="w-full lg:w-[75%] px-4 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base lg:text-22 leading-[1.6] font-normal text-white/95 space-y-3">
                  {item.answers.map((ans, aIdx) => (
                    <p key={aIdx}>{ans}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
