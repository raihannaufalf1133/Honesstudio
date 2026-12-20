"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROCESS_STAGES, ProcessStage } from "@/data/studioData";

function StageShapeAccent({
  shape,
  alignRight,
}: {
  shape: ProcessStage["shape"];
  alignRight: boolean;
}) {
  const positionClass = alignRight
    ? "top-5 right-5 md:right-auto md:left-5"
    : "top-5 right-5";
  const sizeClass = "h-11 w-11 sm:h-14 sm:w-14 md:h-20 md:w-20";

  if (shape === "square") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={`pointer-events-none absolute ${positionClass} ${sizeClass} text-pine-400/50 transition-all duration-500 group-hover:scale-105 group-hover:-rotate-3 group-hover:text-pine-300/80`}
        aria-hidden="true"
      >
        <rect
          x="12"
          y="12"
          width="96"
          height="96"
          rx="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
      </svg>
    );
  }

  if (shape === "circle") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={`pointer-events-none absolute ${positionClass} ${sizeClass} text-pine-400/50 transition-all duration-500 group-hover:scale-105 group-hover:text-pine-300/80`}
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      className={`pointer-events-none absolute ${positionClass} ${sizeClass} text-pine-400/50 transition-all duration-500 group-hover:translate-x-1 group-hover:scale-105 group-hover:text-pine-300/80`}
      aria-hidden="true"
    >
      <path
        d="M24 16C24 11 29.5 7.9 33.8 10.5L104.2 54.5C108.3 57 108.3 63 104.2 65.5L33.8 109.5C29.5 112.1 24 109 24 104V16Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProcessSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.72", "end 0.65"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t-2 border-white/10 bg-black py-24 text-white sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Header (Center-Aligned) */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="mb-3.5 flex items-center justify-center gap-3">
            <span className="font-inter-var text-sm font-semibold tracking-[0.24em] text-pine-200 uppercase">
              What We Do · Production Workflow
            </span>
          </div>
          <h2 className="font-inter-var text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl">
            From pre-production to post-production.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl font-inter-var text-base leading-relaxed text-white/70 sm:text-lg">
            Seamless end-to-end visual production tailored to bring every
            client&apos;s vision to life—across conceptual planning, live and
            commercial capture, and editorial finishing.
          </p>
        </div>

        {/* Scroll-Linked Vertical Timeline (Top-to-Bottom Motion) */}
        <div ref={timelineRef} className="relative">
          {/* Background Static Rail */}
          <div
            className="absolute top-2 bottom-2 left-5 w-[2px] bg-white/12 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* Scroll-Animated Active Pine Progress Beam */}
          <motion.div
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-5 w-[2px] origin-top bg-gradient-to-b from-pine-500 via-pine-300 to-warm-ivory md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12 md:space-y-20">
            {PROCESS_STAGES.map((stage, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 items-center gap-8 pl-14 md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  {/* Center Node */}
                  <div
                    className="absolute top-8 left-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-black bg-pine-600 font-inter-var text-xs font-semibold text-white shadow-[0_0_24px_rgba(41,82,74,0.65)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    {stage.step}
                  </div>

                  {/* Card Side */}
                  <div
                    className={`${
                      isEven
                        ? "md:pr-12 md:text-right"
                        : "md:col-start-2 md:pl-12"
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.03] p-7 backdrop-blur-sm transition-all duration-300 hover:border-pine-400/50 hover:bg-white/[0.05] sm:p-9">
                      {/* Subtle Geometric Shape Watermark */}
                      <StageShapeAccent shape={stage.shape} alignRight={isEven} />

                      <div className="relative z-10">
                        <div
                          className={
                            isEven
                              ? "pr-14 sm:pr-16 md:pr-0 md:pl-24"
                              : "pr-14 sm:pr-16 md:pr-24"
                          }
                        >
                          <span className="font-sloop text-4xl leading-none text-warm-ivory">
                            {stage.scriptWord}
                          </span>
                          <h3 className="mt-1 font-inter-var text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
                            {stage.title}
                          </h3>
                          <p className="mt-1 font-inter-italic text-sm text-pine-300">
                            {stage.subtitle}
                          </p>
                        </div>
                        <p className="mt-4 font-inter-var text-sm leading-relaxed text-white/75 sm:text-base">
                          {stage.description}
                        </p>

                        <div
                          className={`mt-6 flex flex-wrap gap-2 ${
                            isEven ? "md:justify-end" : "justify-start"
                          }`}
                        >
                          {stage.outputs.map((output) => (
                            <span
                              key={output}
                              className="rounded-full border border-pine-500/30 bg-pine-950/75 px-3.5 py-1.5 font-inter-var text-xs font-medium text-pine-100"
                            >
                              {output}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
