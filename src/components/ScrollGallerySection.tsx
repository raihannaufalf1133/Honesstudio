"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { PORTFOLIO_WORKS, PortfolioWork } from "@/data/studioData";

interface ScrollGallerySectionProps {
  onSelectWork: (work: PortfolioWork) => void;
}

export default function ScrollGallerySection({
  onSelectWork,
}: ScrollGallerySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(1400);
  const [activeFrame, setActiveFrame] = useState(1);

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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      PORTFOLIO_WORKS.length,
      Math.max(1, Math.round(latest * (PORTFOLIO_WORKS.length - 1)) + 1)
    );
    setActiveFrame(idx);
  });

  return (
    <section
      id="scroll-gallery"
      className="relative bg-pine-950 text-pine-25"
      aria-label="Scrollable Horizontal Portfolio Reel"
    >
      {/* Desktop: Pinned Scroll-Linked Horizontal Animation */}
      <div ref={sectionRef} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pt-22 pb-7">
          {/* Top Header */}
          <div className="mx-auto flex w-full max-w-7xl items-end justify-between px-10">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="font-inter-italic text-sm text-pine-300">03 —</span>
                <span className="font-inter-var text-xs font-semibold tracking-[0.24em] text-pine-200 uppercase">
                  Scrollable Visual Reel
                </span>
              </div>
              <h2 className="font-inter-var text-4xl leading-none font-light tracking-[-0.03em] xl:text-5xl">
                Scroll through{" "}
                <span className="font-sloop text-[1.3em] leading-[0.75] text-warm-ivory">
                  selected
                </span>{" "}
                <span className="font-inter-italic font-light text-pine-200">
                  productions.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2 rounded-full border border-pine-300/20 bg-pine-900/70 px-4 py-2 text-xs text-pine-200">
                <MoveHorizontal className="h-3.5 w-3.5 text-pine-300" />
                <span className="font-inter-italic">Scroll down to glide frames</span>
              </div>
              <div className="font-inter-var text-sm tracking-[0.2em] text-pine-100">
                <span className="font-semibold text-warm-ivory">
                  0{activeFrame}
                </span>{" "}
                <span className="text-pine-400">/ 0{PORTFOLIO_WORKS.length}</span>
              </div>
            </div>
          </div>

          {/* Horizontal Moving Filmstrip */}
          <div ref={viewportRef} className="relative w-full overflow-hidden pl-10 xl:pl-20">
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
                  className="group relative flex w-[430px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-pine-300/15 bg-pine-900/80 transition-all duration-500 hover:border-pine-200/40 hover:bg-pine-900 xl:w-[500px]"
                >
                  {/* Visual Frame */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-pine-800">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-pine-950/15 to-transparent" />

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

                  {/* Card Editorial Body */}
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

                    <div className="mt-5 flex items-center justify-between border-t border-pine-300/15 pt-4">
                      <span className="font-inter-italic text-xs text-pine-200">
                        {work.metrics}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-inter-var text-xs font-medium tracking-[0.14em] text-warm-ivory uppercase">
                        View Case
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  {/* Subtle sequence indicator */}
                  <span className="sr-only">Project {i + 1}</span>
                </article>
              ))}
            </motion.div>
          </div>

          {/* Bottom Progress Track */}
          <div className="mx-auto flex w-full max-w-7xl items-center gap-6 px-10 pb-2">
            <span className="font-inter-var text-[11px] tracking-[0.2em] text-pine-300 uppercase">
              Filmstrip Progress
            </span>
            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-pine-800">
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

      {/* Mobile / Tablet: Smooth Horizontal Touch Snap Strip */}
      <div className="block py-20 lg:hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-8">
            <div className="mb-2 flex items-center gap-3">
              <span className="font-inter-italic text-sm text-pine-300">03 —</span>
              <span className="font-inter-var text-xs font-semibold tracking-[0.22em] text-pine-200 uppercase">
                Scrollable Visual Reel
              </span>
            </div>
            <h2 className="font-inter-var text-3xl leading-tight font-light tracking-[-0.03em] sm:text-4xl">
              Swipe through{" "}
              <span className="font-sloop text-[1.25em] text-warm-ivory">
                selected
              </span>{" "}
              <span className="font-inter-italic font-light text-pine-200">
                productions.
              </span>
            </h2>
          </div>
        </div>

        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 sm:px-10">
          {PORTFOLIO_WORKS.map((work) => (
            <article
              key={work.id}
              onClick={() => onSelectWork(work)}
              className="w-[84vw] max-w-[380px] shrink-0 snap-center overflow-hidden rounded-3xl border border-pine-300/15 bg-pine-900"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-950/75 via-transparent to-transparent" />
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
