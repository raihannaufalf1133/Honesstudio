"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface WhatWeDoPillar {
  number: string;
  title: string;
  subtitle: string;
  shape: "square" | "circle" | "triangle";
  description: string;
  capabilities: string[];
}

const SPECIALIZATIONS = [
  "Event Production",
  "Creative Brand Campaigns",
  "Digital & Social Media",
  "Hospitality & Lifestyle",
  "Private Celebrations",
  "Commercial Studios",
];

const WHAT_WE_DO_PILLARS: WhatWeDoPillar[] = [
  {
    number: "01",
    title: "Pre-Production",
    subtitle: "Strategy, Direction & Blueprint",
    shape: "square",
    description:
      "Every impactful production begins with thorough planning. From creative concepting, scriptwriting, and visual storyboarding to location scouting, talent casting, and precision scheduling, we collaborate closely with your team to turn ambitious ideas into a clear, actionable blueprint.",
    capabilities: [
      "Concept & Scriptwriting",
      "Storyboarding",
      "Location Scouting & Casting",
      "Production Scheduling",
    ],
  },
  {
    number: "02",
    title: "Production",
    subtitle: "Cinema Capture & Live Execution",
    shape: "circle",
    description:
      "On set and on location, we document live events, brand activations, and commercial narratives with composure and precision. Leveraging cinema-grade cameras, refined lighting design, and crisp audio engineering, we capture authentic visuals and sound at their finest.",
    capabilities: [
      "Live Event Documentation",
      "Commercial Filming",
      "Editorial Photography",
      "High-Fidelity Audio",
    ],
  },
  {
    number: "03",
    title: "Post-Production",
    subtitle: "Editorial Polish & Visual Finishing",
    shape: "triangle",
    description:
      "Where captured moments evolve into compelling stories. Through rhythmic editorial cutting, signature color grading, immersive sound design, and refined visual effects, we deliver polished masters tailored to captivate your audience across every platform.",
    capabilities: [
      "Editorial Cutting",
      "Color Grading",
      "Sound Design & Mixing",
      "Visual Effects & Delivery",
    ],
  },
];

function GeometricBackdrop({ shape }: { shape: WhatWeDoPillar["shape"] }) {
  if (shape === "square") {
    return (
      <svg
        viewBox="0 0 180 180"
        className="h-32 w-32 text-pine-100 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 sm:h-36 sm:w-36"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="12"
          width="156"
          height="156"
          rx="20"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (shape === "circle") {
    return (
      <svg
        viewBox="0 0 180 180"
        className="h-32 w-32 text-pine-100 transition-transform duration-500 group-hover:scale-105 sm:h-36 sm:w-36"
        aria-hidden="true"
      >
        <circle cx="90" cy="90" r="78" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 180"
      className="h-32 w-32 text-pine-100 transition-transform duration-500 group-hover:translate-x-1 group-hover:scale-105 sm:h-36 sm:w-36"
      aria-hidden="true"
    >
      <path
        d="M36 22C36 14.5 44.2 9.9 50.6 13.8L158.2 79.8C164.3 83.5 164.3 92.5 158.2 96.2L50.6 162.2C44.2 166.1 36 161.5 36 154V22Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ManifestoSection() {
  const parallaxWindowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxWindowRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const parallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.08, 1.14]);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-pine-25 py-24 text-pine-950 sm:py-36"
    >
      {/* Subtle architectural tonal glow */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-pine-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Eyebrow Header */}
        <div className="mb-16 flex flex-wrap items-center justify-between gap-4 border-b border-pine-600/15 pb-6">
          <div className="flex items-center gap-3">
            <span className="font-inter-italic text-sm text-pine-600">01 —</span>
            <span className="font-inter-var text-xs font-semibold tracking-[0.22em] text-pine-600 uppercase">
              About Honesstudio
            </span>
          </div>
          <span className="font-inter-italic text-xs text-pine-500 sm:text-sm">
            Jakarta-Based Visual &amp; Media Production House
          </span>
        </div>

        {/* Part 1: Centered About Block (Elevated Paraphrase of Wix About) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="font-inter-var text-4xl leading-[1.08] font-light tracking-[-0.035em] text-pine-950 sm:text-5xl lg:text-6xl">
            A Contemporary{" "}
            <span className="font-sloop inline-block px-1 text-[1.34em] leading-[0.76] text-pine-600">
              Creative
            </span>{" "}
            <span className="font-inter-italic font-light text-pine-600">
              Production House
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl font-inter-var text-base leading-[1.85] font-normal text-pine-800/90 sm:text-lg">
            <strong className="font-semibold text-pine-950">Honesstudio</strong>{" "}
            is a Jakarta-based broadcasting and visual media production house
            dedicated to crafting cinema-grade videography and refined
            photography. We partner with event production teams, creative brand
            campaigns, digital agencies, hospitality venues, private
            celebrations, and commercial studios—delivering bespoke visual work
            built to surpass expectations and leave a lasting impression.
          </p>

          {/* Specialization Strip */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            {SPECIALIZATIONS.map((item) => (
              <span
                key={item}
                className="rounded-full border border-pine-600/15 bg-white/85 px-4 py-1.5 font-inter-italic text-xs text-pine-700 shadow-2xs"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Part 2: Full-Width Scroll-Linked Parallax Window (Between About & What We Do) */}
        <div
          ref={parallaxWindowRef}
          className="relative my-20 h-[260px] w-full overflow-hidden rounded-[2rem] border border-pine-600/15 bg-pine-950 shadow-[0_28px_70px_rgba(41,82,74,0.18)] sm:my-28 sm:h-[380px] lg:h-[440px]"
        >
          <motion.img
            style={{ y: parallaxY, scale: parallaxScale }}
            src="/images/about-parallax.jpg"
            alt="Honesstudio cinematic hospitality and event production on set"
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-pine-950/65 via-pine-600/15 to-pine-950/20" />

          <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-end justify-between gap-4 text-pine-25 sm:right-8 sm:bottom-7 sm:left-8">
            <div>
              <span className="font-sloop text-3xl leading-none text-warm-ivory sm:text-4xl">
                Behind Every Frame
              </span>
              <p className="mt-1 font-inter-italic text-xs text-pine-100/90 sm:text-sm">
                Capturing moments at their finest — Jakarta &amp; beyond
              </p>
            </div>
            <span className="rounded-full border border-pine-100/30 bg-pine-950/55 px-3.5 py-1.5 font-inter-var text-[10px] tracking-[0.2em] text-pine-100 uppercase backdrop-blur-md">
              Visual Craftsmanship
            </span>
          </div>
        </div>

        {/* Part 3: What We Do — 3-Column Horizontal Showcase (Square · Circle · Triangle) */}
        <div className="pt-2">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <p className="font-inter-var text-[11px] font-semibold tracking-[0.24em] text-pine-600 uppercase">
              End-to-End Production Capabilities
            </p>
            <h3 className="mt-2 font-inter-var text-3xl leading-[1.08] font-light tracking-[-0.03em] text-pine-950 sm:text-5xl">
              What{" "}
              <span className="font-sloop inline-block px-1 text-[1.32em] leading-[0.76] text-pine-600">
                We Do
              </span>
            </h3>
            <p className="mt-3 font-inter-italic text-sm text-pine-600 sm:text-base">
              Seamless creative execution across every stage of visual production.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10 lg:gap-14">
            {WHAT_WE_DO_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col pt-10"
              >
                {/* Signature Geometric Shape Layered Behind Heading (Square -> Circle -> Play Triangle) */}
                <div className="pointer-events-none absolute -top-2 -left-4 z-0 select-none">
                  <GeometricBackdrop shape={pillar.shape} />
                </div>

                {/* Foreground Left-Aligned Content */}
                <div className="relative z-10 pl-3">
                  <span className="font-inter-italic text-xs font-medium text-pine-500">
                    {pillar.number} — {pillar.subtitle}
                  </span>
                  <h4 className="mt-2 font-inter-var text-2xl font-semibold tracking-tight text-pine-600 sm:text-[1.75rem]">
                    {pillar.title}
                  </h4>

                  <p className="mt-5 font-inter-var text-sm leading-[1.8] text-pine-900/85 sm:text-[0.95rem]">
                    {pillar.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-pine-600/12 pt-5">
                    {pillar.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-pine-600/15 bg-pine-50/90 px-3 py-1 font-inter-var text-[11px] font-medium text-pine-700"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
