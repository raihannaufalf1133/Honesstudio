"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles, X } from "lucide-react";
import { PortfolioWork } from "@/data/studioData";

interface ProjectModalProps {
  work: PortfolioWork | null;
  onClose: () => void;
}

export default function ProjectModal({ work, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!work) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [work, onClose]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/15 bg-[#080b0a] text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-pine-100/25 bg-pine-950/75 text-pine-50 backdrop-blur-md transition-colors hover:bg-pine-600"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <img
                src={work.image}
                alt={work.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b0a] via-black/25 to-transparent" />
              <div className="absolute bottom-5 left-6 sm:left-8">
                <span className="font-sloop text-5xl leading-none text-warm-ivory">
                  {work.scriptWord}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-pine-600 px-3.5 py-1 font-inter-var text-[11px] font-semibold tracking-[0.16em] text-pine-25 uppercase">
                    {work.displayCategory ?? work.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-inter-italic text-xs text-pine-200">
                    <MapPin className="h-3.5 w-3.5 text-pine-300" />
                    {work.location} · {work.year}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-inter-italic text-xs text-warm-ivory">
                  <Sparkles className="h-3.5 w-3.5 text-pine-300" />
                  {work.metrics}
                </span>
              </div>

              <h3 className="mt-4 font-inter-var text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
                {work.title}
              </h3>
              <p className="mt-1 font-inter-italic text-sm text-pine-300">
                Client: {work.client}
              </p>

              <p className="mt-5 font-inter-var text-sm leading-relaxed text-pine-100/90 sm:text-base">
                {work.summary}
              </p>

              <div className="mt-7 border-t-2 border-pine-300/15 pt-6">
                <p className="font-inter-var text-[11px] font-semibold tracking-[0.2em] text-pine-300 uppercase">
                  Production Scope
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {work.scope.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-pine-300/20 bg-pine-950/60 px-4 py-1.5 font-inter-var text-xs text-pine-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-pine-300/25 px-5 py-2.5 font-inter-var text-xs font-medium text-pine-100 transition-colors hover:bg-pine-800"
                >
                  Close Preview
                </button>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-pine-25 px-6 py-2.5 font-inter-var text-xs font-semibold tracking-[0.14em] text-pine-950 uppercase transition-colors hover:bg-warm-ivory"
                >
                  Book Similar Production
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
