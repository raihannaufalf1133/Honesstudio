"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { STUDIO_SERVICES } from "@/data/studioData";

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t-2 border-white/10 bg-black py-24 text-white sm:py-36"
    >
      {/* Subtle #29524A tonal ambient glow on pitch black */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[620px] -translate-x-1/2 rounded-full bg-pine-600/16 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-pine-600/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10">
        {/* Centered Section Header */}
        <div className="mb-12 border-b-2 border-white/12 pb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="font-inter-var text-xs font-semibold tracking-[0.24em] text-pine-200 uppercase">
              Our Capabilities
            </span>
          </div>

          <h2 className="font-inter-var text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white uppercase sm:text-5xl lg:text-6xl">
            Four pillars of{" "}
            <span className="font-sloop text-[1.28em] leading-[0.8] normal-case text-warm-ivory">
              visual
            </span>{" "}
            <span className="font-inter-var font-bold text-white">
              production.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl font-inter-var text-sm leading-relaxed text-white/70 sm:text-base">
            Flexible creative production tailored to each client—combining
            editorial artistry with purposeful digital distribution.
          </p>
        </div>

        {/* Centered Interactive Service Rows (Preview Card Removed) */}
        <div className="divide-y-2 divide-white/12">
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
                  isActive ? "opacity-100" : "opacity-70 hover:opacity-100"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-inter-italic text-sm text-pine-200">
                      {service.number}
                    </span>
                    <div>
                      <h3 className="flex flex-wrap items-baseline gap-x-3 font-inter-var text-2xl font-bold tracking-tight text-white uppercase sm:text-4xl">
                        <span>{service.title}</span>
                        <span className="font-sloop text-[1.15em] leading-none normal-case text-warm-ivory/95">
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
                        ? "border-pine-400 bg-pine-600 text-white rotate-45"
                        : "border-white/20 text-white/75 group-hover:border-pine-300"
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
                      <div className="pt-5 pl-0 sm:pl-11">
                        <p className="max-w-2xl font-inter-var text-sm leading-relaxed text-pine-50/90 sm:text-base">
                          {service.description}
                        </p>
                        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2 rounded-xl border border-pine-500/30 bg-pine-950/75 px-3.5 py-2.5 text-xs text-pine-100"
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
      </div>
    </section>
  );
}
