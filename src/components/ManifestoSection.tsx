"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_WORKS, PortfolioWork } from "@/data/studioData";

const SPECIALIZATIONS = [
  "Event Production",
  "Creative Brand Campaigns",
  "Digital & Social Media",
  "Hospitality & Lifestyle",
  "Private Celebrations",
  "Commercial Studios",
];

interface ManifestoSectionProps {
  onSelectWork: (work: PortfolioWork) => void;
}

export default function ManifestoSection({
  onSelectWork,
}: ManifestoSectionProps) {
  const stickyBlockRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(1400);

  // Automatic track width calculation via ResizeObserver
  useEffect(() => {
    const updateDimensions = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = viewportRef.current.clientWidth;
      setMaxTranslate(Math.max(0, trackWidth - viewportWidth + 64));
    };

    updateDimensions();
    const ro = new ResizeObserver(updateDimensions);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", updateDimensions);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  // Scroll-to-horizontal motion locked across the entire About Us viewport
  const { scrollYProgress } = useScroll({
    target: stickyBlockRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-black text-white"
    >
      {/* Desktop (lg+): Full-Size About Eyebrow + Headline + Description + Full-Size Horizontal Filmstrip Locked Together */}
      <div
        id="scroll-gallery"
        ref={stickyBlockRef}
        aria-label="About Honesstudio and Scrollable Horizontal Portfolio Reel"
        className="relative hidden h-[300vh] lg:block"
      >
        <div className="sticky top-0 flex min-h-screen flex-col justify-between pt-28 pb-5">
          {/* Subtle #29524A ambient glow */}
          <div
            className="pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-pine-600/15 blur-3xl"
            aria-hidden="true"
          />

          {/* Top Eyebrow Header */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-10">
            <div className="flex items-center justify-between gap-4 border-b-2 border-white/12 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-inter-var text-xs font-semibold tracking-[0.22em] text-pine-200 uppercase">
                  About Honesstudio
                </span>
              </div>
              <span className="font-inter-italic text-xs text-white/55 sm:text-sm">
                Jakarta-Based Visual &amp; Media Production House
              </span>
            </div>
          </div>

          {/* Full-Size Headline, Description & Specializations (Equidistant Between Eyebrow & Cards) */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-10 text-center">
            <h2 className="font-inter-var text-3xl leading-[1.06] font-light tracking-[-0.035em] text-white sm:text-4xl lg:whitespace-nowrap lg:text-[clamp(2.25rem,3.5vw,3.5rem)]">
              A Contemporary{" "}
              <span className="font-sloop inline-block px-1 text-[1.3em] leading-[0.74] text-warm-ivory">
                Creative
              </span>{" "}
              <span className="font-inter-italic font-light text-pine-300">
                Production House
              </span>
            </h2>

            <p className="mx-auto mt-3.5 max-w-4xl font-inter-var text-base leading-[1.68] font-normal text-white/75 sm:text-lg">
              <strong className="font-semibold text-white">Honesstudio</strong>{" "}
              is a Jakarta-based broadcasting and visual media production house
              dedicated to crafting cinema-grade videography and refined
              photography. We partner with event production teams, creative
              brand campaigns, digital agencies, hospitality venues, private
              celebrations, and commercial studios—delivering bespoke visual
              work built to surpass expectations and leave a lasting impression.
            </p>

            {/* Original Full-Size Specialization Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {SPECIALIZATIONS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-pine-500/35 bg-pine-950/75 px-4 py-1.5 font-inter-italic text-xs text-pine-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Middle: Original Full-Size Horizontal Filmstrip Track (Original Vertical Position) */}
          <div
            ref={viewportRef}
            className="relative z-10 w-full overflow-hidden pl-10 xl:pl-20"
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max items-stretch gap-8 pr-20"
            >
              {PORTFOLIO_WORKS.map((work, i) => (
                <article
                  key={work.id}
                  onClick={() => onSelectWork(work)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectWork(work);
                    }
                  }}
                  className="group relative flex w-[430px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.03] transition-all duration-500 hover:border-pine-400/50 hover:bg-white/[0.06] xl:w-[500px]"
                >
                  {/* Original Full-Size Visual Frame */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-black">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                    {/* Top Meta Badges */}
                    <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                      <span className="rounded-full border border-pine-100/25 bg-pine-950/60 px-3 py-1 font-inter-var text-[10px] font-medium tracking-[0.18em] text-pine-100 uppercase backdrop-blur-md">
                        {work.category}
                      </span>
                      <span className="font-inter-italic text-xs text-pine-100/90">
                        {work.year}
                      </span>
                    </div>

                    {/* Floating Sloop Script Word */}
                    <div className="absolute bottom-3 left-5">
                      <span className="font-sloop text-4xl leading-none text-warm-ivory drop-shadow-md">
                        {work.scriptWord}
                      </span>
                    </div>
                  </div>

                  {/* Original Full-Size Card Editorial Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-inter-italic text-xs text-pine-300">
                          {work.index} — {work.client}
                        </span>
                        <span className="font-inter-var text-[11px] text-pine-300/80">
                          {work.location}
                        </span>
                      </div>
                      <h3 className="mt-2 font-inter-var text-xl font-medium tracking-tight text-pine-25 transition-colors group-hover:text-warm-ivory">
                        {work.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-inter-var text-sm leading-relaxed text-pine-200/80">
                        {work.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t-2 border-pine-300/15 pt-3.5">
                      <span className="font-inter-italic text-xs text-pine-200">
                        {work.metrics}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-inter-var text-xs font-medium tracking-[0.14em] text-warm-ivory uppercase">
                        View Case
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  <span className="sr-only">Project {i + 1}</span>
                </article>
              ))}
            </motion.div>
          </div>

          {/* Bottom Filmstrip Progress Track */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center gap-6 px-10">
            <span className="font-inter-var text-[11px] tracking-[0.2em] text-pine-300 uppercase">
              Filmstrip Progress
            </span>
            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/12">
              <motion.div
                style={{ scaleX: progressScaleX }}
                className="h-full origin-left bg-gradient-to-r from-pine-400 via-pine-200 to-warm-ivory"
              />
            </div>
            <span className="font-inter-italic text-xs text-pine-200">
              Click any frame for details
            </span>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet (< lg): Clean Stacked About Intro + Horizontal Touch Snap Strip */}
      <div className="block py-20 lg:hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-white/12 pb-5">
            <div className="flex items-center gap-3">
              <span className="font-inter-var text-xs font-semibold tracking-[0.22em] text-pine-200 uppercase">
                About Honesstudio
              </span>
            </div>
            <span className="font-inter-italic text-xs text-white/55">
              Jakarta-Based Visual &amp; Media Production House
            </span>
          </div>

          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-inter-var text-4xl leading-[1.08] font-light tracking-[-0.035em] text-white sm:text-5xl">
              A Contemporary{" "}
              <span className="font-sloop inline-block px-1 text-[1.34em] leading-[0.76] text-warm-ivory">
                Creative
              </span>{" "}
              <span className="font-inter-italic font-light text-pine-300">
                Production House
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl font-inter-var text-base leading-[1.85] font-normal text-white/75 sm:text-lg">
              <strong className="font-semibold text-white">Honesstudio</strong>{" "}
              is a Jakarta-based broadcasting and visual media production house
              dedicated to crafting cinema-grade videography and refined
              photography. We partner with event production teams, creative
              brand campaigns, digital agencies, hospitality venues, private
              celebrations, and commercial studios—delivering bespoke visual
              work built to surpass expectations and leave a lasting impression.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {SPECIALIZATIONS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-pine-500/35 bg-pine-950/75 px-4 py-1.5 font-inter-italic text-xs text-pine-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:px-10">
          {PORTFOLIO_WORKS.map((work) => (
            <article
              key={work.id}
              onClick={() => onSelectWork(work)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectWork(work);
                }
              }}
              className="w-[84vw] max-w-[380px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-3xl border border-white/12 bg-white/[0.03]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-pine-950/65 px-3 py-1 font-inter-var text-[10px] tracking-[0.16em] text-pine-100 uppercase backdrop-blur-md">
                  {work.category}
                </span>
                <span className="font-sloop absolute bottom-2 left-4 text-3xl text-warm-ivory">
                  {work.scriptWord}
                </span>
              </div>
              <div className="p-5">
                <p className="font-inter-italic text-xs text-pine-300">
                  {work.index} — {work.client}
                </p>
                <h3 className="mt-1.5 font-inter-var text-lg font-medium text-pine-25">
                  {work.title}
                </h3>
                <p className="mt-2 line-clamp-2 font-inter-var text-xs leading-relaxed text-pine-200/80">
                  {work.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
