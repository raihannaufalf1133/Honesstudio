"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import {
  PORTFOLIO_WORKS,
  PortfolioWork,
  ServiceCategory,
} from "@/data/studioData";

const CATEGORIES: ServiceCategory[] = [
  "All",
  "Photography",
  "Videography",
  "Event Documentation",
  "Social Media",
];

interface CarouselShowcaseProps {
  onSelectWork: (work: PortfolioWork) => void;
}

export default function CarouselShowcase({
  onSelectWork,
}: CarouselShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("All");
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const filteredWorks = useMemo(() => {
    if (selectedCategory === "All") return PORTFOLIO_WORKS;
    return PORTFOLIO_WORKS.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const total = filteredWorks.length;
  const safeIndex = activeIdx % Math.max(total, 1);
  const activeWork = filteredWorks[safeIndex] ?? PORTFOLIO_WORKS[0];

  const handleCategoryChange = (cat: ServiceCategory) => {
    setSelectedCategory(cat);
    setActiveIdx(0);
  };

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Smooth auto-play when active and not hovered
  useEffect(() => {
    if (!isAutoPlaying || isHovered || total <= 1) return;
    const timer = window.setInterval(handleNext, 5200);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, total, handleNext]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55) {
      handleNext();
    } else if (info.offset.x > 55) {
      handlePrev();
    }
  };

  const getRelativeOffset = (idx: number) => {
    if (total === 1) return 0;
    let diff = idx - safeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="carousel"
      className="relative overflow-hidden bg-pine-50 py-24 text-pine-950 sm:py-36"
      aria-label="Interactive Portfolio Carousel Showcase"
    >
      {/* Subtle tonal orb */}
      <div
        className="pointer-events-none absolute top-12 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-pine-200/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Top Heading + Category Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="font-inter-italic text-sm text-pine-600">04 —</span>
              <span className="font-inter-var text-xs font-semibold tracking-[0.24em] text-pine-600 uppercase">
                Interactive Carousel Showcase
              </span>
            </div>
            <h2 className="font-inter-var text-3xl leading-[1.08] font-light tracking-[-0.03em] text-pine-950 sm:text-5xl">
              Curated{" "}
              <span className="font-sloop text-[1.32em] leading-[0.75] text-pine-600">
                visual
              </span>{" "}
              <span className="font-inter-italic font-light text-pine-700">
                stories
              </span>{" "}
              in motion.
            </h2>
          </div>

          {/* Animated Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-pine-600/15 bg-pine-25/85 p-1.5 backdrop-blur-md">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative rounded-xl px-4 py-2 font-inter-var text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-pine-25"
                      : "text-pine-800 hover:text-pine-600"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeCarouselFilter"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-pine-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Spring Carousel Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrev();
          }}
          tabIndex={0}
          className="relative mx-auto focus:outline-none"
        >
          <div
            className="relative flex h-[380px] items-center justify-center sm:h-[470px] lg:h-[520px]"
            style={{ perspective: "1400px" }}
          >
            {filteredWorks.map((work, idx) => {
              const offset = getRelativeOffset(idx);
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 1;

              if (!isVisible) return null;

              const xShift =
                offset === 0 ? "0%" : offset < 0 ? "-54%" : "54%";
              const scale = isCenter ? 1 : 0.82;
              const opacity = isCenter ? 1 : 0.45;
              const rotateY = offset === 0 ? 0 : offset < 0 ? 14 : -14;

              return (
                <motion.div
                  key={`${selectedCategory}-${work.id}`}
                  drag={isCenter && total > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={isCenter ? handleDragEnd : undefined}
                  animate={{
                    x: xShift,
                    scale,
                    opacity,
                    rotateY,
                    zIndex: isCenter ? 30 : 15,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 28,
                    mass: 0.9,
                  }}
                  onClick={() => {
                    if (isCenter) {
                      onSelectWork(work);
                    } else if (offset < 0) {
                      handlePrev();
                    } else {
                      handleNext();
                    }
                  }}
                  className={`absolute w-[90%] max-w-[760px] overflow-hidden rounded-[2rem] border bg-pine-950 shadow-[0_32px_90px_rgba(18,38,34,0.28)] ${
                    isCenter
                      ? "cursor-grab border-pine-600/35 active:cursor-grabbing"
                      : "cursor-pointer border-pine-600/15"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.title}
                      draggable={false}
                      className="h-full w-full object-cover select-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine-950/90 via-pine-950/25 to-pine-950/15" />

                    {/* Top Bar inside Slide */}
                    <div className="absolute top-5 right-5 left-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-pine-100/25 bg-pine-950/60 px-3.5 py-1.5 font-inter-var text-[10px] font-semibold tracking-[0.18em] text-pine-50 uppercase backdrop-blur-md">
                        <Sparkles className="h-3 w-3 text-pine-300" />
                        {work.category}
                      </span>

                      {isCenter && (
                        <span className="rounded-full border border-warm-ivory/30 bg-pine-600/80 px-3.5 py-1.5 font-inter-italic text-xs text-warm-ivory backdrop-blur-md">
                          Drag or Click to Inspect
                        </span>
                      )}
                    </div>

                    {/* Bottom Overlay inside Slide */}
                    <div className="absolute right-6 bottom-6 left-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <p className="font-sloop text-4xl leading-none text-warm-ivory sm:text-5xl">
                          {work.scriptWord}
                        </p>
                        <h3 className="mt-1 font-inter-var text-xl font-medium tracking-tight text-pine-25 sm:text-2xl">
                          {work.title}
                        </h3>
                        <p className="mt-1 font-inter-italic text-xs text-pine-200 sm:text-sm">
                          {work.client} · {work.location} · {work.year}
                        </p>
                      </div>

                      {isCenter && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectWork(work);
                          }}
                          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-pine-25 px-4 py-2.5 font-inter-var text-[11px] font-semibold tracking-[0.14em] text-pine-950 uppercase transition-colors hover:bg-warm-ivory sm:self-end"
                        >
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Synchronized Editorial Caption + Controls Bar */}
          <div className="mt-8 grid grid-cols-1 items-center gap-6 rounded-3xl border border-pine-600/15 bg-pine-25 p-6 shadow-sm md:grid-cols-12">
            {/* Active Description */}
            <div className="md:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWork.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="font-inter-var text-sm leading-relaxed text-pine-900">
                    {activeWork.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeWork.scope.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-pine-600/15 bg-pine-50 px-3 py-1 font-inter-italic text-xs text-pine-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Playback & Navigation Controls */}
            <div className="flex flex-col items-start justify-between gap-4 md:col-span-5 md:items-end">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-pine-600/20 bg-pine-50 px-4 font-inter-var text-xs font-medium text-pine-800 transition-colors hover:border-pine-600 hover:bg-pine-100"
                  aria-label={isAutoPlaying ? "Pause autoplay" : "Start autoplay"}
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Auto</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Paused</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={total <= 1}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pine-600/25 bg-pine-25 text-pine-900 transition-all hover:bg-pine-600 hover:text-pine-25 disabled:opacity-40"
                  aria-label="Previous slide"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={total <= 1}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pine-600 text-pine-25 transition-all hover:bg-pine-700 disabled:opacity-40"
                  aria-label="Next slide"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Interactive Slide Dots */}
              <div className="flex items-center gap-2">
                {filteredWorks.map((item, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Go to ${item.title}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? "w-9 bg-pine-600"
                          : "w-2 bg-pine-300/70 hover:bg-pine-500"
                      }`}
                    />
                  );
                })}
                <span className="ml-2 font-inter-italic text-xs text-pine-600">
                  0{safeIndex + 1} / 0{total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
