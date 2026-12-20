"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Aperture, Film, Sparkles } from "lucide-react";

const DISCIPLINES = [
  "Photography",
  "Videography",
  "Event Documentation",
  "Social Media Content",
];

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax transformations
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const reticleSpread = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const negReticleSpread = useTransform(reticleSpread, (v) => -v);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-black pt-28 pb-12 sm:pb-16"
    >
      {/* Parallax Cinema Studio Backdrop */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/hero-studio.jpg"
          alt="Honesstudio visual production stage bathed in deep pine-emerald cinema lighting"
          className="h-full w-full object-cover object-center opacity-70"
        />
        {/* Layered #29524A signature atmospheric wash fading into pitch black */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-pine-600/20 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-black/65" />
        <div className="film-grain absolute inset-0 opacity-60" />
      </motion.div>

      {/* Subtle Scroll-Reactive Camera Viewfinder Corner Guides */}
      <motion.div
        style={{ x: negReticleSpread, y: negReticleSpread }}
        className="pointer-events-none absolute top-24 left-6 z-10 hidden h-8 w-8 border-t border-l border-pine-200/35 lg:block"
        aria-hidden="true"
      />
      <motion.div
        style={{ x: reticleSpread, y: negReticleSpread }}
        className="pointer-events-none absolute top-24 right-6 z-10 hidden h-8 w-8 border-t border-r border-pine-200/35 lg:block"
        aria-hidden="true"
      />
      <motion.div
        style={{ x: negReticleSpread, y: reticleSpread }}
        className="pointer-events-none absolute bottom-10 left-6 z-10 hidden h-8 w-8 border-b border-l border-pine-200/35 lg:block"
        aria-hidden="true"
      />
      <motion.div
        style={{ x: reticleSpread, y: reticleSpread }}
        className="pointer-events-none absolute bottom-10 right-6 z-10 hidden h-8 w-8 border-b border-r border-pine-200/35 lg:block"
        aria-hidden="true"
      />

      {/* Main Editorial Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-12 px-6 sm:px-10"
      >
        {/* Top Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-pine-200/15 pb-5"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-pine-300 shadow-[0_0_12px_#77aba0]" />
            <span className="font-inter-var text-[11px] font-medium tracking-[0.24em] text-pine-100 uppercase">
              Independent Creative Agency
            </span>
          </div>
          <p className="font-inter-italic text-xs text-pine-200/90 sm:text-sm">
            Visual Production &amp; Digital Content Studio — Concept to Post-Production
          </p>
        </motion.div>

        {/* Hero Typography Composition: Inter Variable + Sloop Script + Inter Italic */}
        <div className="max-w-5xl space-y-6">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-inter-var text-4xl leading-[1.03] font-bold tracking-[-0.035em] text-white uppercase sm:text-6xl md:text-7xl lg:text-[5.25rem]"
            >
              Bringing{" "}
              <span className="font-sloop relative inline-block px-1.5 text-[1.32em] leading-[0.8] normal-case text-warm-ivory">
                meaningful
              </span>{" "}
              <span className="block sm:inline">visual</span>{" "}
              <span className="font-inter-var font-bold text-white">
                experiences
              </span>{" "}
              to life.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl font-inter-var text-base leading-relaxed font-normal text-pine-100/85 sm:text-lg"
          >
            <strong className="font-semibold text-pine-25">Honesstudio</strong>{" "}
            partners with brands and businesses to craft stories that strengthen
            identity and connect with audiences—across photography, videography,
            event documentation, and social media content production.
          </motion.p>
        </div>

        {/* Bottom Action Row + Discipline Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 border-t-2 border-pine-200/15 pt-7 lg:flex-row lg:items-end"
        >
          {/* Discipline Tags */}
          <div className="flex flex-wrap items-center gap-2.5">
            {DISCIPLINES.map((item, i) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-4 py-2 text-xs text-pine-100 backdrop-blur-md"
              >
                {i === 0 && <Aperture className="h-3.5 w-3.5 text-pine-300" />}
                {i === 1 && <Film className="h-3.5 w-3.5 text-pine-300" />}
                {i >= 2 && <Sparkles className="h-3.5 w-3.5 text-pine-300" />}
                <span className="font-inter-var tracking-wide">{item}</span>
              </span>
            ))}
          </div>

          {/* Primary Actions & Scroll Cue */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#scroll-gallery"
              className="group inline-flex items-center gap-3 rounded-full bg-pine-25 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-pine-950 uppercase transition-all duration-300 hover:bg-warm-ivory hover:shadow-[0_0_32px_rgba(243,239,230,0.28)]"
            >
              <span>Explore Works</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 rounded-full border border-pine-200/30 bg-pine-600/35 px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-pine-100 uppercase backdrop-blur-md transition-colors hover:border-pine-200/60 hover:bg-pine-600/60"
            >
              <span className="font-inter-italic normal-case tracking-normal text-sm">
                Scroll to discover
              </span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
