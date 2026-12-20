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
  CLIENT_PARTNER_BADGES,
  FEATURED_CLIENT_LOGOS,
  PortfolioWork,
  SHOWCASE_CLIENT_WORKS,
  ServiceCategory,
} from "@/data/studioData";

const CATEGORIES: ServiceCategory[] = [
  "All",
  "Event Documentation",
  "Photography",
  "Videography",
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
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const filteredWorks = useMemo(() => {
    if (selectedCategory === "All") return SHOWCASE_CLIENT_WORKS;
    return SHOWCASE_CLIENT_WORKS.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const total = filteredWorks.length;
  const safeIndex = activeIdx % Math.max(total, 1);
  const activeWork = filteredWorks[safeIndex] ?? SHOWCASE_CLIENT_WORKS[0];

  const handleCategoryChange = (cat: ServiceCategory) => {
    setSelectedCategory(cat);
    setDirection(1);
    setActiveIdx(0);
  };

  const jumpToWorkById = (workId?: string) => {
    if (!workId) return;
    setSelectedCategory("All");
    const targetIdx = SHOWCASE_CLIENT_WORKS.findIndex((w) => w.id === workId);
    if (targetIdx >= 0) {
      setDirection(targetIdx >= safeIndex ? 1 : -1);
      setActiveIdx(targetIdx);
      setIsAutoPlaying(false);
    }
  };

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Smooth auto-play when active and not hovered
  useEffect(() => {
    if (!isAutoPlaying || isHovered || total <= 1) return;
    const timer = window.setInterval(handleNext, 5200);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, total, handleNext]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) {
      handleNext();
    } else if (info.offset.x > 50) {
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
      className="relative overflow-hidden border-t-2 border-white/10 bg-black py-20 text-white sm:py-32"
      aria-label="Client Showcase & Interactive Carousel"
    >
      {/* Subtle #29524A ambient glow */}
      <div
        className="pointer-events-none absolute top-12 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-pine-600/14 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        {/* Top Heading + Category Filter Pills */}
        <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-12 lg:flex-row lg:items-end lg:gap-8">
          <div>
            <div className="mb-2.5 flex items-center gap-3">
              <span className="font-inter-var text-xs font-semibold tracking-[0.24em] text-pine-200 uppercase">
                Client Showcase &amp; Recent Works
              </span>
            </div>
            <h2 className="font-inter-var text-3xl leading-[1.08] font-light tracking-[-0.03em] text-white sm:text-5xl">
              Brands &amp;{" "}
              <span className="font-sloop text-[1.32em] leading-[0.75] text-warm-ivory">
                client
              </span>{" "}
              <span className="font-inter-italic font-light text-pine-300">
                partnerships
              </span>{" "}
              in motion.
            </h2>
          </div>

          {/* Responsive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.04] p-1.5 backdrop-blur-md sm:gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative rounded-xl px-3 py-1.5 font-inter-var text-[11px] font-medium transition-colors sm:px-4 sm:py-2 sm:text-xs ${
                    isSelected
                      ? "text-white"
                      : "text-white/65 hover:text-white"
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

        {/* MOBILE (< md): Overlap-Free Stacked Swipeable Card Carousel */}
        <div className="block md:hidden">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-pine-400/35 bg-[#080b0a] shadow-[0_24px_64px_rgba(0,0,0,0.85)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={`${selectedCategory}-${activeWork.id}`}
                drag={total > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: direction > 0 ? 44 : -44 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -44 : 44 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Clean Image Frame (Only Category Badge + Script Word — Zero Overlap) */}
                <div
                  onClick={() => onSelectWork(activeWork)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectWork(activeWork);
                    }
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-black"
                >
                  <img
                    src={activeWork.image}
                    alt={activeWork.title}
                    draggable={false}
                    className="h-full w-full object-cover select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-inter-var text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md">
                      <Sparkles className="h-3 w-3 shrink-0 text-pine-300" />
                      {activeWork.category}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-inter-italic text-[11px] text-pine-200 backdrop-blur-md">
                      {String(safeIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4">
                    <p className="font-sloop text-4xl leading-none text-warm-ivory drop-shadow-md">
                      {activeWork.scriptWord}
                    </p>
                  </div>
                </div>

                {/* Dedicated Card Content Body Below Photo (Zero Collision) */}
                <div className="flex flex-col gap-4 p-5">
                  <div>
                    <p className="font-inter-italic text-xs text-pine-300">
                      {activeWork.client} · {activeWork.location}
                    </p>
                    <h3 className="mt-1 font-inter-var text-xl leading-snug font-medium tracking-tight text-white">
                      {activeWork.title}
                    </h3>
                    <p className="mt-2.5 font-inter-var text-sm leading-relaxed text-white/75">
                      {activeWork.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeWork.scope.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-pine-500/30 bg-pine-950/75 px-2.5 py-1 font-inter-italic text-[11px] text-pine-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t-2 border-white/10 pt-4">
                    <span className="font-inter-italic text-[11px] text-white/50">
                      Swipe left/right to browse
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectWork(activeWork)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 font-inter-var text-[11px] font-semibold tracking-[0.14em] text-black uppercase transition-colors hover:bg-warm-ivory"
                    >
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Mobile Controls Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-black px-3.5 font-inter-var text-xs font-medium text-white/85"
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
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={total <= 1}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black text-white disabled:opacity-40"
                aria-label="Previous slide"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={total <= 1}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pine-600 text-white disabled:opacity-40"
                aria-label="Next slide"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile Dots */}
            <div className="flex w-full items-center justify-center gap-1.5 pt-1">
              {filteredWorks.map((item, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx >= safeIndex ? 1 : -1);
                      setActiveIdx(idx);
                    }}
                    aria-label={`Go to ${item.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active ? "w-6 bg-pine-400" : "w-1.5 bg-white/25"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* DESKTOP / TABLET (md+): 3D Spring Carousel Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrev();
          }}
          tabIndex={0}
          className="relative mx-auto hidden focus:outline-none md:block"
        >
          <div
            className="relative flex h-[440px] items-center justify-center lg:h-[520px]"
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
              const opacity = isCenter ? 1 : 0.38;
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
                  className={`absolute w-[84%] max-w-[760px] overflow-hidden rounded-[2rem] border bg-black shadow-[0_32px_90px_rgba(0,0,0,0.85)] ${
                    isCenter
                      ? "cursor-grab border-pine-400/45 active:cursor-grabbing"
                      : "cursor-pointer border-white/12"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.title}
                      draggable={false}
                      className="h-full w-full object-cover select-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-black/15" />

                    {/* Top Bar inside Slide */}
                    <div className="absolute top-5 right-5 left-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3.5 py-1.5 font-inter-var text-[10px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-md">
                        <Sparkles className="h-3 w-3 text-pine-300" />
                        {work.category}
                      </span>

                      {isCenter && (
                        <span className="rounded-full border border-warm-ivory/30 bg-pine-600/85 px-3.5 py-1.5 font-inter-italic text-xs text-warm-ivory backdrop-blur-md">
                          Drag or Click to Inspect
                        </span>
                      )}
                    </div>

                    {/* Bottom Overlay inside Slide */}
                    <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-sloop text-4xl leading-none text-warm-ivory lg:text-5xl">
                          {work.scriptWord}
                        </p>
                        <h3 className="mt-1 font-inter-var text-xl font-medium tracking-tight text-white lg:text-2xl">
                          {work.title}
                        </h3>
                        <p className="mt-1 font-inter-italic text-xs text-pine-200 lg:text-sm">
                          {work.client} · {work.location}
                        </p>
                      </div>

                      {isCenter && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectWork(work);
                          }}
                          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 font-inter-var text-[11px] font-semibold tracking-[0.14em] text-black uppercase transition-colors hover:bg-warm-ivory"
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

          {/* Desktop Synchronized Editorial Caption + Controls Bar */}
          <div className="mt-8 grid grid-cols-1 items-center gap-6 rounded-3xl border border-white/12 bg-white/[0.03] p-6 md:grid-cols-12">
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
                  <p className="font-inter-var text-sm leading-relaxed text-white/80">
                    {activeWork.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeWork.scope.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-pine-500/30 bg-pine-950/70 px-3 py-1 font-inter-italic text-xs text-pine-200"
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
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-black px-4 font-inter-var text-xs font-medium text-white/85 transition-colors hover:border-pine-400 hover:bg-pine-950"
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black text-white transition-all hover:border-pine-400 hover:bg-pine-600 disabled:opacity-40"
                  aria-label="Previous slide"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={total <= 1}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pine-600 text-white transition-all hover:bg-pine-500 disabled:opacity-40"
                  aria-label="Next slide"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Interactive Slide Dots */}
              <div className="flex flex-wrap items-center gap-2">
                {filteredWorks.map((item, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setDirection(idx >= safeIndex ? 1 : -1);
                        setActiveIdx(idx);
                      }}
                      aria-label={`Go to ${item.title}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? "w-8 bg-pine-400"
                          : "w-2 bg-white/25 hover:bg-pine-300"
                      }`}
                    />
                  );
                })}
                <span className="ml-2 font-inter-italic text-xs text-pine-300">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Our Clients Logo Wall & Partner Directory */}
        <div className="mt-12 rounded-[1.75rem] border border-white/12 bg-white/[0.03] p-5 sm:mt-16 sm:rounded-[2rem] sm:p-10">
          <div className="flex flex-col justify-between gap-3 border-b-2 border-white/10 pb-5 sm:flex-row sm:items-end sm:gap-4 sm:pb-6">
            <div>
              <p className="font-inter-var text-[11px] font-semibold tracking-[0.22em] text-pine-300 uppercase">
                Our Clients
              </p>
              <h3 className="mt-1 font-inter-var text-2xl font-light tracking-tight text-white sm:text-3xl">
                Trusted by{" "}
                <span className="font-sloop text-[1.28em] leading-[0.8] text-warm-ivory">
                  remarkable
                </span>{" "}
                <span className="font-inter-italic font-light text-pine-300">
                  brands &amp; partners.
                </span>
              </h3>
            </div>
            <p className="font-inter-italic text-xs text-white/55 sm:text-sm">
              Select a partner below to jump directly to their showcase frame
            </p>
          </div>

          {/* 5 Official Client Logos Grid (Balanced Mobile & Desktop) */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {FEATURED_CLIENT_LOGOS.map((client, idx) => {
              const isLinkedActive =
                client.linkedWorkId && activeWork.id === client.linkedWorkId;
              const WrapperTag = client.linkedWorkId ? "button" : "div";

              return (
                <motion.div
                  key={client.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="last:col-span-2 sm:last:col-span-1"
                >
                  <WrapperTag
                    {...(client.linkedWorkId
                      ? {
                          type: "button" as const,
                          onClick: () => jumpToWorkById(client.linkedWorkId),
                        }
                      : {})}
                    className={`group flex h-full w-full flex-col items-center justify-between rounded-2xl border bg-black p-4 text-center transition-all duration-300 sm:p-5 ${
                      isLinkedActive
                        ? "border-pine-400 shadow-[0_12px_32px_rgba(41,82,74,0.35)]"
                        : "border-white/12 hover:-translate-y-1 hover:border-pine-400/50"
                    } ${client.linkedWorkId ? "cursor-pointer" : ""}`}
                  >
                    <div className="flex h-14 w-full items-center justify-center px-2 sm:h-20">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="max-h-12 max-w-full object-contain invert brightness-110 contrast-125 mix-blend-screen transition-transform duration-300 group-hover:scale-105 sm:max-h-16 sm:max-w-[130px]"
                      />
                    </div>
                    <div className="mt-3 w-full border-t-2 border-white/10 pt-2.5">
                      <p className="font-inter-var text-xs leading-snug font-semibold text-white">
                        {client.name}
                      </p>
                      <p className="mt-0.5 font-inter-italic text-[11px] text-white/55">
                        {client.sector}
                      </p>
                    </div>
                  </WrapperTag>
                </motion.div>
              );
            })}
          </div>

          {/* Additional Event & Portfolio Client Partners Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t-2 border-white/10 pt-5 sm:mt-7 sm:gap-2.5 sm:pt-6">
            <span className="mr-1 w-full font-inter-italic text-xs text-white/55 sm:w-auto">
              Recent Works &amp; Portfolio Partners:
            </span>
            {CLIENT_PARTNER_BADGES.map((partner) => {
              const isSelected =
                partner.linkedWorkId && activeWork.id === partner.linkedWorkId;
              return (
                <button
                  key={partner.name}
                  type="button"
                  onClick={() => jumpToWorkById(partner.linkedWorkId)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-inter-var text-[11px] font-medium transition-all sm:px-3.5 sm:text-xs ${
                    isSelected
                      ? "border-pine-400 bg-pine-600 text-white shadow-sm"
                      : "border-white/15 bg-black text-white/80 hover:border-pine-400 hover:bg-pine-950 hover:text-white"
                  }`}
                >
                  <span>{partner.name}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-65" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
