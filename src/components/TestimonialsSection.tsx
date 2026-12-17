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
    <section className="relative overflow-hidden bg-pine-900 py-24 text-pine-25 sm:py-32">
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-pine-600/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Metrics Strip */}
        <div className="mb-20 grid grid-cols-2 gap-6 border-b border-pine-300/15 pb-16 lg:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="rounded-3xl border border-pine-300/15 bg-pine-950/50 p-6 backdrop-blur-sm"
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-inter-italic text-sm text-pine-300">06 —</span>
              <span className="font-inter-var text-xs font-semibold tracking-[0.22em] text-pine-200 uppercase">
                Client Perspectives
              </span>
            </div>
            <h2 className="font-inter-var text-3xl leading-tight font-light tracking-[-0.03em] sm:text-4xl">
              Partnerships built on{" "}
              <span className="font-sloop text-[1.3em] text-warm-ivory">
                honest
              </span>{" "}
              <span className="font-inter-italic font-light text-pine-200">
                collaboration.
              </span>
            </h2>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pine-300/25 bg-pine-950/60 text-pine-100 transition-colors hover:border-warm-ivory/60 hover:bg-pine-600"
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

          <div className="lg:col-span-8">
            <div className="relative min-h-[290px] overflow-hidden rounded-[2rem] border border-pine-300/20 bg-gradient-to-br from-pine-800/75 via-pine-900 to-pine-950 p-8 sm:p-12">
              <Quote
                className="absolute top-8 right-8 h-12 w-12 text-pine-500/35"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-sloop text-4xl leading-none text-warm-ivory">
                    {current.scriptHighlight}
                  </p>
                  <blockquote className="mt-4 font-inter-italic text-xl leading-relaxed font-light text-pine-50 sm:text-2xl">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-pine-300/15 pt-6">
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
