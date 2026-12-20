"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { STUDIO_METRICS, STUDIO_TESTIMONIALS } from "@/data/studioData";

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = STUDIO_TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + STUDIO_TESTIMONIALS.length) % STUDIO_TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % STUDIO_TESTIMONIALS.length);

  return (
    <section className="relative overflow-hidden border-t-2 border-white/10 bg-black py-24 text-white sm:py-32">
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-pine-600/16 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Metrics Strip */}
        <div className="mb-20 grid grid-cols-2 gap-6 border-b-2 border-white/12 pb-16 lg:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="rounded-3xl border border-white/12 bg-white/[0.03] p-6 backdrop-blur-sm"
            >
              <p className="font-inter-var text-4xl font-light tracking-tight text-warm-ivory sm:text-5xl">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-2 font-inter-var text-sm font-medium text-pine-50">
                {metric.label}
              </p>
              <p className="mt-1 font-inter-italic text-xs text-pine-300">
                {metric.note}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Client Stories Carousel */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between py-1 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-inter-var text-xs font-semibold tracking-[0.22em] text-pine-200 uppercase sm:text-sm">
                  Client Perspectives
                </span>
              </div>
              <h2 className="font-inter-var text-3xl leading-[1.06] font-bold tracking-[-0.03em] text-white uppercase sm:text-4xl lg:text-[2.65rem] xl:text-5xl">
                Partnerships built on honest collaboration.
              </h2>
              <p className="mt-4 max-w-md font-inter-var text-sm leading-relaxed text-white/65 sm:text-base">
                Real reflections from brands and partners who trusted
                Honesstudio to bring their visual stories to life.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 pt-2 lg:mt-10">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black text-white transition-colors hover:border-pine-400 hover:bg-pine-600"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pine-300/25 bg-pine-600 text-pine-25 transition-colors hover:bg-pine-500"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 font-inter-italic text-xs text-pine-300">
                0{index + 1} / 0{STUDIO_TESTIMONIALS.length}
              </span>
            </div>
          </div>

          <div className="flex lg:col-span-7">
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br from-pine-950/75 via-black to-black p-7 sm:p-10">
              <Quote
                className="absolute top-7 right-7 h-10 w-10 text-pine-500/35 sm:h-12 sm:w-12"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <p className="font-sloop text-4xl leading-none text-warm-ivory">
                      {current.scriptHighlight}
                    </p>
                    <blockquote className="mt-4 font-inter-italic text-lg leading-relaxed font-light text-pine-50 sm:text-xl lg:text-[1.35rem]">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-pine-300/15 pt-6">
                    <div>
                      <p className="font-inter-var text-base font-semibold text-pine-25">
                        {current.author}
                      </p>
                      <p className="font-inter-var text-xs text-pine-300">
                        {current.role}, {current.brand}
                      </p>
                    </div>
                    <span className="rounded-full border border-pine-300/25 bg-pine-600/45 px-4 py-1.5 font-inter-var text-[11px] tracking-[0.14em] text-pine-100 uppercase">
                      {current.projectType}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
