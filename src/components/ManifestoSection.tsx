"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const SPECIALIZATIONS = [
  "Event Production",
  "Creative Brand Campaigns",
  "Digital & Social Media",
  "Hospitality & Lifestyle",
  "Private Celebrations",
  "Commercial Studios",
];

export default function ManifestoSection() {
  const parallaxWindowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxWindowRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const parallaxScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.14, 1.08, 1.14]
  );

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

        {/* Centered About Block (Elevated Paraphrase of Wix About) */}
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

        {/* Full-Width Scroll-Linked Parallax Window */}
        <div
          ref={parallaxWindowRef}
          className="relative mt-20 h-[260px] w-full overflow-hidden rounded-[2rem] border border-pine-600/15 bg-pine-950 shadow-[0_28px_70px_rgba(41,82,74,0.18)] sm:mt-24 sm:h-[380px] lg:h-[440px]"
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
      </div>
    </section>
  );
}
