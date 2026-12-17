"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { STUDIO_SERVICES } from "@/data/studioData";

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = STUDIO_SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-pine-600 py-24 text-pine-25 sm:py-36"
    >
      {/* Ambient tonal depth layers */}
      <div
        className="pointer-events-none absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-pine-800/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-pine-500/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-pine-200/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="font-inter-italic text-sm text-pine-200">02 —</span>
              <span className="font-inter-var text-xs font-semibold tracking-[0.24em] text-pine-100 uppercase">
                Our Capabilities
              </span>
            </div>
            <h2 className="font-inter-var text-3xl leading-[1.08] font-light tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Four pillars of{" "}
              <span className="font-sloop text-[1.28em] leading-[0.8] text-warm-ivory">
                visual
              </span>{" "}
              <span className="font-inter-italic font-light text-pine-100">
                production.
              </span>
            </h2>
          </div>

          <p className="max-w-md font-inter-var text-sm leading-relaxed text-pine-100/85 sm:text-base">
            Flexible creative production tailored to each client—combining
            editorial artistry with purposeful digital distribution.
          </p>
        </div>

        {/* Interactive Split Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Service Rows */}
          <div className="divide-y divide-pine-200/20 lg:col-span-7">
            {STUDIO_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={`group cursor-pointer py-7 transition-all duration-300 focus:outline-none ${
                    isActive ? "pl-3 sm:pl-5" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-inter-italic text-sm text-pine-200">
                        {service.number}
                      </span>
                      <div>
                        <h3 className="flex flex-wrap items-baseline gap-x-3 font-inter-var text-2xl font-medium tracking-tight text-pine-25 sm:text-4xl">
                          <span>{service.title}</span>
                          <span className="font-sloop text-[1.15em] leading-none text-warm-ivory/95">
                            {service.scriptAccent}
                          </span>
                        </h3>
                        <p className="mt-1.5 font-inter-italic text-sm text-pine-100/80">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-warm-ivory bg-warm-ivory text-pine-950 rotate-45"
                          : "border-pine-200/30 text-pine-100 group-hover:border-pine-100"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Expandable Description & Deliverables */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 pl-0 sm:pl-10">
                          <p className="max-w-xl font-inter-var text-sm leading-relaxed text-pine-50/90 sm:text-base">
                            {service.description}
                          </p>
                          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-center gap-2 rounded-xl border border-pine-200/15 bg-pine-800/45 px-3.5 py-2.5 text-xs text-pine-50"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-pine-200" />
                                <span className="font-inter-var">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Sticky Cinema Frame Preview */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-pine-200/25 bg-pine-900 shadow-[0_32px_80px_rgba(8,20,17,0.45)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeService.image}
                    alt={`${activeService.title} by Honesstudio`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-950/85 via-pine-950/15 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Top Tag */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <span className="rounded-full border border-pine-100/30 bg-pine-950/55 px-3.5 py-1.5 font-inter-var text-[11px] tracking-[0.18em] text-pine-50 uppercase backdrop-blur-md">
                  {activeService.number} / 04
                </span>
                <span className="rounded-full border border-pine-100/20 bg-pine-600/75 px-3.5 py-1.5 font-inter-italic text-xs text-pine-50 backdrop-blur-md">
                  {activeService.aspectNote}
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute right-6 bottom-6 left-6">
                <p className="font-sloop text-4xl leading-none text-warm-ivory">
                  {activeService.scriptAccent}
                </p>
                <p className="mt-1 font-inter-var text-lg font-medium text-pine-25">
                  {activeService.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
