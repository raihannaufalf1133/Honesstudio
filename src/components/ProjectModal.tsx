"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Image as ImageIcon,
  MapPin,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { PortfolioMediaItem, PortfolioWork } from "@/data/studioData";
import MediaWatermark from "@/components/MediaWatermark";

interface ProjectModalProps {
  work: PortfolioWork | null;
  onClose: () => void;
}

export default function ProjectModal({ work, onClose }: ProjectModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [slideOrientation, setSlideOrientation] = useState<
    "landscape" | "portrait"
  >("landscape");
  const ambientVideoRef = useRef<HTMLVideoElement | null>(null);
  const activeImgRef = useRef<HTMLImageElement | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const mediaItems: PortfolioMediaItem[] = useMemo(() => {
    if (!work) return [];
    if (work.media && work.media.length > 0) return work.media;
    return [{ type: "image", src: work.image, alt: work.title }];
  }, [work]);

  const totalSlides = mediaItems.length;
  const hasCarousel = totalSlides > 1;
  const activeSlide = mediaItems[slideIdx] ?? mediaItems[0];

  // Always start on slide 0 (video first when available) whenever a new card opens
  useEffect(() => {
    setSlideIdx(0);
    setDirection(1);
    setSlideOrientation("landscape");
    thumbRefs.current = [];
  }, [work?.id]);

  // Sync orientation immediately if the image/video is already cached in the browser
  useEffect(() => {
    if (!work || !activeSlide) return;
    if (activeSlide.type === "image") {
      const img = activeImgRef.current;
      if (img && img.complete && img.naturalWidth > 0) {
        setSlideOrientation(
          img.naturalHeight > img.naturalWidth ? "portrait" : "landscape"
        );
      }
    } else if (activeSlide.type === "video") {
      const vid = activeVideoRef.current;
      if (vid && vid.videoWidth > 0) {
        setSlideOrientation(
          vid.videoHeight > vid.videoWidth ? "portrait" : "landscape"
        );
      }
    }
  }, [work, activeSlide]);

  // Smoothly scroll the thumbnail strip horizontally to keep the active slide centered
  useEffect(() => {
    if (!work || !hasCarousel) return;
    const strip = thumbStripRef.current;
    const activeThumb = thumbRefs.current[slideIdx];
    if (!strip || !activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft -
      strip.clientWidth / 2 +
      activeThumb.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [slideIdx, work, hasCarousel]);

  const goNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(1);
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(-1);
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!work) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [work, onClose, goNext, goPrev]);

  const handleImageDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45) goNext();
    else if (info.offset.x > 45) goPrev();
  };

  return (
    <AnimatePresence>
      {work && activeSlide && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-2 backdrop-blur-md sm:p-8"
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
            className="relative max-h-[92vh] w-full max-w-4xl overflow-x-hidden overflow-y-auto rounded-3xl border border-white/15 bg-[#080b0a] text-white shadow-2xl sm:rounded-[2rem]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-3 right-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-colors hover:border-pine-400 hover:bg-pine-600 sm:top-5 sm:right-5 sm:h-10 sm:w-10"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Media Viewport (Video-First Carousel or Single Cover) */}
            <div
              onContextMenu={(e) => e.preventDefault()}
              className={`relative w-full overflow-hidden transition-[height] duration-300 ease-out select-none ${
                hasCarousel
                  ? slideOrientation === "portrait"
                    ? "h-[min(64vh,480px)] bg-black/40 sm:h-[460px] lg:h-[520px]"
                    : "aspect-[3/2] bg-black/40 sm:aspect-auto sm:h-[460px] lg:h-[520px]"
                  : "aspect-[16/9] bg-black"
              }`}
            >
              {/* Semi-Transparent Blurred Ambient Backdrop (Replaces Black Side/Top Bars) */}
              {hasCarousel && (
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={`ambient-${activeSlide.type}-${activeSlide.src}-${slideIdx}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      {activeSlide.type === "video" ? (
                        <video
                          ref={ambientVideoRef}
                          src={activeSlide.src}
                          poster={activeSlide.poster ?? work.image}
                          muted
                          autoPlay
                          loop
                          playsInline
                          aria-hidden="true"
                          tabIndex={-1}
                          className="h-full w-full scale-125 object-cover opacity-75 blur-2xl saturate-125"
                        />
                      ) : (
                        <img
                          src={activeSlide.src}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="h-full w-full scale-125 object-cover opacity-75 blur-2xl saturate-125"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                  {/* Frosted translucent veil so edges look soft, glassy & full-bleed */}
                  <div className="absolute inset-0 bg-black/25 backdrop-blur-md" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
                </div>
              )}

              {/* Top-Left Media Type & Slide Counter Pill */}
              {hasCarousel && (
                <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2 sm:top-5 sm:left-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-inter-var text-[10px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md">
                    {activeSlide.type === "video" ? (
                      <>
                        <Film className="h-3 w-3 text-pine-300" />
                        <span>Video</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-3 w-3 text-pine-300" />
                        <span>Photo</span>
                      </>
                    )}
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 font-inter-italic text-[11px] text-pine-200 backdrop-blur-md">
                    {String(slideIdx + 1).padStart(2, "0")} /{" "}
                    {String(totalSlides).padStart(2, "0")}
                  </span>
                </div>
              )}

              {/* Active Slide */}
              <AnimatePresence mode="wait" initial={false}>
                {activeSlide.type === "video" ? (
                  <motion.div
                    key={`video-${activeSlide.src}`}
                    initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 z-10 flex items-center justify-center"
                  >
                    <video
                      ref={activeVideoRef}
                      src={activeSlide.src}
                      poster={activeSlide.poster}
                      controls
                      controlsList="nodownload noplaybackrate"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                      autoPlay
                      muted
                      loop
                      playsInline
                      onLoadedMetadata={(e) => {
                        const { videoWidth, videoHeight } = e.currentTarget;
                        if (videoWidth > 0 && videoHeight > 0) {
                          setSlideOrientation(
                            videoHeight > videoWidth ? "portrait" : "landscape"
                          );
                        }
                      }}
                      onPlay={(e) => {
                        const ambient = ambientVideoRef.current;
                        if (!ambient) return;
                        ambient.currentTime = e.currentTarget.currentTime;
                        ambient.play().catch(() => {});
                      }}
                      onPause={() => {
                        ambientVideoRef.current?.pause();
                      }}
                      onSeeked={(e) => {
                        const ambient = ambientVideoRef.current;
                        if (!ambient) return;
                        ambient.currentTime = e.currentTarget.currentTime;
                      }}
                      onRateChange={(e) => {
                        const ambient = ambientVideoRef.current;
                        if (!ambient) return;
                        ambient.playbackRate = e.currentTarget.playbackRate;
                      }}
                      onTimeUpdate={(e) => {
                        const ambient = ambientVideoRef.current;
                        if (!ambient || ambient.paused) return;
                        if (
                          Math.abs(
                            ambient.currentTime - e.currentTarget.currentTime
                          ) > 0.4
                        ) {
                          ambient.currentTime = e.currentTarget.currentTime;
                        }
                      }}
                      className="max-h-full max-w-full object-contain shadow-[0_12px_48px_rgba(0,0,0,0.65)]"
                    />
                    <MediaWatermark src={activeSlide.src} />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`image-${activeSlide.src}-${slideIdx}`}
                    drag={hasCarousel ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={hasCarousel ? handleImageDragEnd : undefined}
                    initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 z-10 flex items-center justify-center ${
                      hasCarousel
                        ? "cursor-grab active:cursor-grabbing"
                        : "bg-black"
                    }`}
                  >
                    <img
                      ref={activeImgRef}
                      src={activeSlide.src}
                      alt={activeSlide.alt ?? work.title}
                      draggable={false}
                      onLoad={(e) => {
                        const { naturalWidth, naturalHeight } = e.currentTarget;
                        if (naturalWidth > 0 && naturalHeight > 0) {
                          setSlideOrientation(
                            naturalHeight > naturalWidth
                              ? "portrait"
                              : "landscape"
                          );
                        }
                      }}
                      className={
                        hasCarousel
                          ? "h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)] select-none"
                          : "h-full w-full object-cover select-none"
                      }
                    />
                    <MediaWatermark src={activeSlide.src} />
                    {!hasCarousel && (
                      <>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b0a] via-black/25 to-transparent" />
                        <div className="pointer-events-none absolute bottom-5 left-6 sm:left-8">
                          <span className="font-sloop text-5xl leading-none text-warm-ivory">
                            {work.scriptWord}
                          </span>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Interactive Thumbnail Slider Strip (Video + Photos) with Flanking Arrows */}
            {hasCarousel && (
              <div
                onContextMenu={(e) => e.preventDefault()}
                className="overflow-hidden border-b-2 border-white/10 bg-black/60 px-3 py-3.5 sm:px-5"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous media"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-all hover:border-pine-400 hover:bg-pine-600 sm:h-11 sm:w-11"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <div
                    ref={thumbStripRef}
                    className="no-scrollbar relative flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-0.5 sm:gap-2.5"
                  >
                    {mediaItems.map((item, idx) => {
                      const isActive = idx === slideIdx;
                      const thumbSrc =
                        item.type === "video"
                          ? item.poster ?? work.image
                          : item.src;
                      return (
                        <button
                          key={`${item.src}-${idx}`}
                          ref={(el) => {
                            thumbRefs.current[idx] = el;
                          }}
                          type="button"
                          onClick={() => {
                            setDirection(idx >= slideIdx ? 1 : -1);
                            setSlideIdx(idx);
                          }}
                          aria-label={
                            item.type === "video"
                              ? "Watch video"
                              : `View photo ${idx}`
                          }
                          className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all sm:h-16 sm:w-24 ${
                            isActive
                              ? "border-pine-400 opacity-100 shadow-[0_0_16px_rgba(41,82,74,0.6)]"
                              : "border-white/15 opacity-55 hover:border-white/40 hover:opacity-90"
                          }`}
                        >
                          <img
                            src={thumbSrc}
                            alt={item.alt ?? `Slide ${idx + 1}`}
                            className="h-full w-full object-cover"
                          />
                          {item.type === "video" && (
                            <span className="absolute inset-0 flex items-center justify-center bg-black/45">
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pine-600 text-white shadow">
                                <Play className="ml-0.5 h-3 w-3 fill-current" />
                              </span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next media"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-all hover:border-pine-400 hover:bg-pine-600 sm:h-11 sm:w-11"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Case Study Details */}
            <div className="p-6 sm:p-9">
              {hasCarousel && (
                <p className="font-sloop mb-2 text-4xl leading-none text-warm-ivory sm:text-5xl">
                  {work.scriptWord}
                </p>
              )}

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
