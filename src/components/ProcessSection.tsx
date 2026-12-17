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
    ? "top-5 left-5"
    : "top-5 right-5";

  if (shape === "square") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={`pointer-events-none absolute ${positionClass} h-20 w-20 text-pine-100/80 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3`}
        aria-hidden="true"
      >
        <rect x="10" y="10" width="100" height="100" rx="16" fill="currentColor" />
      </svg>
    );
  }

  if (shape === "circle") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={`pointer-events-none absolute ${positionClass} h-20 w-20 text-pine-100/80 transition-transform duration-500 group-hover:scale-105`}
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="50" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      className={`pointer-events-none absolute ${positionClass} h-20 w-20 text-pine-100/80 transition-transform duration-500 group-hover:translate-x-1 group-hover:scale-105`}
      aria-hidden="true"
    >
      <path
        d="M24 16C24 11 29.5 7.9 33.8 10.5L104.2 54.5C108.3 57 108.3 63 104.2 65.5L33.8 109.5C29.5 112.1 24 109 24 104V16Z"
        fill="currentColor"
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
      className="relative overflow-hidden bg-pine-25 py-24 text-pine-950 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-inter-italic text-sm text-pine-600">05 —</span>
            <span className="font-inter-var text-xs font-semibold tracking-[0.24em] text-pine-600 uppercase">
              What We Do · Production Workflow
            </span>
          </div>
          <h2 className="font-inter-var text-3xl leading-[1.08] font-light tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            From{" "}
            <span className="font-sloop text-[1.3em] leading-[0.75] text-pine-600">
              pre-production
            </span>{" "}
            to{" "}
            <span className="font-inter-italic font-light text-pine-600">
              post-production.
            </span>
          </h2>
          <p className="mt-5 font-inter-var text-base leading-relaxed text-pine-800/80">
            Seamless end-to-end visual production tailored to bring every
            client&apos;s vision to life—across conceptual planning, live and
            commercial capture, and editorial finishing.
          </p>
        </div>

        {/* Scroll-Linked Vertical Timeline (Top-to-Bottom Motion) */}
        <div ref={timelineRef} className="relative">
          {/* Background Static Rail */}
          <div
            className="absolute top-2 bottom-2 left-5 w-[2px] bg-pine-100 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* Scroll-Animated Active Pine Progress Beam */}
          <motion.div
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-5 w-[2px] origin-top bg-gradient-to-b from-pine-600 via-pine-500 to-pine-300 md:left-1/2 md:-translate-x-1/2"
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
                    className="absolute top-8 left-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-pine-25 bg-pine-600 font-inter-var text-xs font-semibold text-pine-25 shadow-md md:top-1/2 md:left-1/2 md:-translate-y-1/2"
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
                    <div className="group relative overflow-hidden rounded-[2rem] border border-pine-600/15 bg-white/85 p-7 shadow-[0_18px_50px_rgba(41,82,74,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-pine-600/35 hover:shadow-[0_24px_60px_rgba(41,82,74,0.14)] sm:p-9">
                      {/* Subtle Geometric Shape Watermark (Square -> Circle -> Play Triangle) */}
                      <StageShapeAccent shape={stage.shape} alignRight={isEven} />

                      <div className="relative z-10">
                        <span className="font-sloop text-4xl leading-none text-pine-600">
                          {stage.scriptWord}
                        </span>
                        <h3 className="mt-1 font-inter-var text-2xl font-semibold tracking-tight text-pine-950 sm:text-3xl">
                          {stage.title}
                        </h3>
                        <p className="mt-1 font-inter-italic text-sm text-pine-500">
                          {stage.subtitle}
                        </p>
                        <p className="mt-4 font-inter-var text-sm leading-relaxed text-pine-800/85 sm:text-base">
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
                              className="rounded-full border border-pine-600/15 bg-pine-50 px-3.5 py-1.5 font-inter-var text-xs font-medium text-pine-700"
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
