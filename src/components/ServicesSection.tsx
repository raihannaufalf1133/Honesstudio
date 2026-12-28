"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  PanInfo,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Image as ImageIcon,
  Play,
  X,
} from "lucide-react";
import {
  STUDIO_SERVICES,
  ServiceDeliverable,
  ServiceDeliverableSample,
  ServiceItem,
} from "@/data/studioData";
import MediaWatermark from "@/components/MediaWatermark";

interface LightboxSlide {
  deliverableIdx: number;
  deliverableTitle: string;
  sample: ServiceDeliverableSample;
}

interface ActiveLightbox {
  service: ServiceItem;
  slides: LightboxSlide[];
  slideIdx: number;
}

interface HoveredDeliverable {
  serviceId: string;
  deliverable: ServiceDeliverable;
}

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState<HoveredDeliverable | null>(null);
  const [lightbox, setLightbox] = useState<ActiveLightbox | null>(null);
  const [lightboxDirection, setLightboxDirection] = useState(1);
  const [lightboxOrientation, setLightboxOrientation] = useState<
    "landscape" | "portrait"
  >("landscape");

  const lightboxImgRef = useRef<HTMLImageElement | null>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);
  const lightboxAmbientVideoRef = useRef<HTMLVideoElement | null>(null);
  const subStripRef = useRef<HTMLDivElement | null>(null);
  const subChipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Smooth spring-tracked cursor coordinates (zero re-renders on pointermove)
  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);
  const springX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.55 });
  const springY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.55 });

  const updatePointerPosition = (clientX: number, clientY: number) => {
    const previewW = 360;
    const previewH = 240;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;

    let targetX = clientX + 26;
    if (targetX + previewW > vw - 20) {
      targetX = clientX - previewW - 26;
    }
    targetX = Math.max(16, targetX);

    let targetY = clientY - previewH * 0.55;
    targetY = Math.max(20, Math.min(vh - previewH - 20, targetY));

    rawX.set(targetX);
    rawY.set(targetY);
  };

  // Clear floating preview on scroll so it never lingers detached
  useEffect(() => {
    if (!hovered) return;
    const onScroll = () => setHovered(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hovered]);

  const activeLightboxSlide = lightbox
    ? lightbox.slides[lightbox.slideIdx] ?? null
    : null;
  const activeLightboxSample = activeLightboxSlide
    ? activeLightboxSlide.sample
    : null;

  const openDeliverableLightbox = (service: ServiceItem, dIdx: number) => {
    const slides: LightboxSlide[] = service.deliverables.flatMap(
      (deliv, deliverableIdx) =>
        deliv.samples.map((sample) => ({
          deliverableIdx,
          deliverableTitle: deliv.title,
          sample,
        }))
    );
    if (slides.length === 0) return;
    const startIdx = Math.max(
      0,
      slides.findIndex((s) => s.deliverableIdx === dIdx)
    );
    setHovered(null);
    setLightboxDirection(1);
    setLightboxOrientation("landscape");
    subChipRefs.current = [];
    setLightbox({
      service,
      slides,
      slideIdx: startIdx,
    });
  };

  // Sync orientation immediately if cached
  useEffect(() => {
    if (!lightbox || !activeLightboxSample) return;
    const isVideo =
      activeLightboxSample.type === "video" &&
      !activeLightboxSample.src.includes("project-placeholder.svg");
    if (!isVideo) {
      const img = lightboxImgRef.current;
      if (img && img.complete && img.naturalWidth > 0) {
        setLightboxOrientation(
          img.naturalHeight > img.naturalWidth ? "portrait" : "landscape"
        );
      }
    } else {
      const vid = lightboxVideoRef.current;
      if (vid && vid.videoWidth > 0) {
        setLightboxOrientation(
          vid.videoHeight > vid.videoWidth ? "portrait" : "landscape"
        );
      }
    }
  }, [lightbox, activeLightboxSample]);

  // Keep the active sub-category chip centered horizontally inside the Lightbox bar
  useEffect(() => {
    if (!lightbox || !activeLightboxSlide) return;
    const strip = subStripRef.current;
    const chip = subChipRefs.current[activeLightboxSlide.deliverableIdx];
    if (!strip || !chip) return;
    const targetLeft =
      chip.offsetLeft - strip.clientWidth / 2 + chip.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [lightbox, activeLightboxSlide]);

  const goNextSample = useCallback(() => {
    setLightboxDirection(1);
    setLightbox((prev) => {
      if (!prev || prev.slideIdx >= prev.slides.length - 1) return prev;
      return {
        ...prev,
        slideIdx: prev.slideIdx + 1,
      };
    });
  }, []);

  const goPrevSample = useCallback(() => {
    setLightboxDirection(-1);
    setLightbox((prev) => {
      if (!prev || prev.slideIdx <= 0) return prev;
      return {
        ...prev,
        slideIdx: prev.slideIdx - 1,
      };
    });
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") goNextSample();
      if (e.key === "ArrowLeft") goPrevSample();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, goNextSample, goPrevSample]);

  const handleLightboxDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45) goNextSample();
    else if (info.offset.x > 45) goPrevSample();
  };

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
              Visual
            </span>{" "}
            <span className="font-inter-var font-bold text-white">
              production.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl font-inter-var text-sm leading-relaxed text-white/70 sm:text-base">
            Hands-on visual production shaped around your brief, from early
            concept planning to final delivery.
          </p>
        </div>

        {/* Minimalist Editorial Accordion */}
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
                onMouseEnter={() => {
                  if (idx !== activeIndex) {
                    setActiveIndex(idx);
                    setHovered(null);
                  }
                }}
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

                {/* Minimalist Expanded Content (No Heavy Box) */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5 pl-0 sm:pl-11">
                        <p className="max-w-2xl font-inter-var text-sm leading-relaxed text-pine-50/85 sm:text-base">
                          {service.description}
                        </p>

                        {/* Quiet Interaction Cue (Tells Mobile Users Rows Are Tappable Without Clutter) */}
                        <div className="mt-6 mb-1.5 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-pine-400" />
                          <span className="font-inter-italic text-[11px] tracking-[0.03em] text-pine-300/85 md:hidden">
                            Tap any focus area to view sample work
                          </span>
                          <span className="hidden font-inter-italic text-[11px] tracking-[0.03em] text-pine-300/80 md:inline">
                            Hover to preview · Click to open sample work
                          </span>
                        </div>

                        {/* Minimal Hairline Sub-Category Index */}
                        <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                          {service.deliverables.map((deliverable, dIdx) => {
                            const isSubHovered =
                              hovered?.serviceId === service.id &&
                              hovered.deliverable.title === deliverable.title;

                            return (
                              <button
                                key={deliverable.title}
                                type="button"
                                onPointerEnter={(e) => {
                                  if (e.pointerType !== "mouse") return;
                                  updatePointerPosition(e.clientX, e.clientY);
                                  setHovered({
                                    serviceId: service.id,
                                    deliverable,
                                  });
                                }}
                                onPointerMove={(e) => {
                                  if (e.pointerType !== "mouse") return;
                                  updatePointerPosition(e.clientX, e.clientY);
                                }}
                                onPointerLeave={(e) => {
                                  if (e.pointerType !== "mouse") return;
                                  setHovered((prev) =>
                                    prev?.deliverable.title === deliverable.title
                                      ? null
                                      : prev
                                  );
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openDeliverableLightbox(service, dIdx);
                                }}
                                className={`group/sub flex w-full items-center justify-between gap-3 border-b py-3.5 text-left transition-all duration-200 active:bg-white/[0.04] ${
                                  isSubHovered
                                    ? "border-pine-400 text-white"
                                    : "border-white/12 text-white/85 hover:border-pine-400/70 hover:text-white"
                                }`}
                              >
                                <span className="flex min-w-0 items-baseline gap-3">
                                  <span className="shrink-0 font-inter-italic text-[11px] text-pine-300/80">
                                    {String(dIdx + 1).padStart(2, "0")}
                                  </span>
                                  <span className="truncate font-inter-var text-sm font-normal tracking-[-0.01em]">
                                    {deliverable.title}
                                  </span>
                                </span>

                                {/* Mobile: Always-visible subtle tappable pill cue · Desktop: Clean arrow + hover Preview */}
                                <span className="flex shrink-0 items-center gap-1.5">
                                  <span className="inline-flex items-center gap-1 rounded-full border border-pine-400/35 bg-pine-950/60 px-2.5 py-0.5 font-inter-italic text-[10px] text-pine-200 md:hidden">
                                    <span>View</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </span>

                                  <span className="hidden items-center gap-1.5 text-pine-300/70 transition-colors group-hover/sub:text-warm-ivory md:inline-flex">
                                    <span className="font-inter-italic text-[11px] opacity-0 transition-opacity duration-200 group-hover/sub:opacity-100">
                                      Preview
                                    </span>
                                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:-translate-y-0.5" />
                                  </span>
                                </span>
                              </button>
                            );
                          })}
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

      {/* Desktop Cursor-Following Floating Visual Preview (Appears ONLY on Sub-Category Hover) */}
      <AnimatePresence>
        {hovered && hovered.deliverable.samples.length > 0 && (
          <motion.div
            key="cursor-preview-shell"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:block"
            aria-hidden="true"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${hovered.serviceId}-${hovered.deliverable.title}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="flex items-start"
              >
                {hovered.deliverable.samples.slice(0, 2).map((sample, sIdx) => {
                  const isPlaceholder = sample.src.includes(
                    "project-placeholder.svg"
                  );
                  const isVideo = sample.type === "video" && !isPlaceholder;
                  const isSingle = hovered.deliverable.samples.length === 1;

                  return (
                    <div
                      key={sIdx}
                      className={`relative overflow-hidden rounded-xl border border-white/18 bg-[#080b0a] shadow-[0_24px_54px_rgba(0,0,0,0.85)] ${
                        isSingle
                          ? "flex max-h-[250px] max-w-[250px] items-center justify-center"
                          : isPlaceholder
                            ? sIdx === 0
                              ? "z-10 h-[126px] w-[196px] -rotate-2"
                              : "-ml-6 mt-5 h-[126px] w-[196px] rotate-2"
                            : sIdx === 0
                              ? "z-10 h-[176px] w-[136px] -rotate-2"
                              : "-ml-4 mt-5 h-[176px] w-[136px] rotate-2"
                      }`}
                    >
                      {isVideo ? (
                        <>
                          <video
                            src={sample.src}
                            poster={sample.poster}
                            muted
                            loop
                            playsInline
                            autoPlay
                            className={
                              isSingle
                                ? "max-h-[250px] max-w-[250px] object-contain"
                                : "h-full w-full object-cover"
                            }
                          />
                          <span className="absolute right-2 bottom-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/75 text-white">
                            <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                          </span>
                        </>
                      ) : (
                        <img
                          src={sample.src}
                          alt=""
                          draggable={false}
                          className={
                            isSingle
                              ? "block max-h-[250px] max-w-[250px] h-auto w-auto object-contain select-none"
                              : "h-full w-full object-cover select-none"
                          }
                        />
                      )}
                      <MediaWatermark src={sample.src} compact />
                      {!isSingle && (
                        <span className="absolute top-2 left-2 rounded-full bg-black/65 px-2 py-0.5 font-inter-italic text-[10px] text-pine-100 backdrop-blur-sm">
                          {String(sIdx + 1).padStart(2, "0")}
                        </span>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimalist Full Viewer Lightbox (Slides Across Sub-Categories Within Same Pillar) */}
      <AnimatePresence>
        {lightbox && activeLightboxSlide && activeLightboxSample && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-2 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxSlide.deliverableTitle}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-3xl overflow-x-hidden overflow-y-auto rounded-3xl border border-white/15 bg-[#080b0a] text-white shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-colors hover:border-pine-400 hover:bg-pine-600 sm:top-4 sm:right-4 sm:h-10 sm:w-10"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Top-Left Media Counter */}
              <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2 sm:top-4 sm:left-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-inter-var text-[10px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md">
                  {activeLightboxSample.type === "video" &&
                  !activeLightboxSample.src.includes(
                    "project-placeholder.svg"
                  ) ? (
                    <>
                      <Film className="h-3 w-3 text-pine-300" />
                      <span>Video</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-3 w-3 text-pine-300" />
                      <span>
                        {activeLightboxSample.src.includes(
                          "project-placeholder.svg"
                        )
                          ? "Sample"
                          : "Photo"}
                      </span>
                    </>
                  )}
                </span>
                {lightbox.slides.length > 1 && (
                  <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 font-inter-italic text-[11px] text-pine-200 backdrop-blur-md">
                    {String(lightbox.slideIdx + 1).padStart(2, "0")} /{" "}
                    {String(lightbox.slides.length).padStart(2, "0")}
                  </span>
                )}
              </div>

              {/* Orientation-Adaptive Media Frame with Semi-Transparent Blurred Backdrop */}
              <div
                onContextMenu={(e) => e.preventDefault()}
                className={`relative w-full overflow-hidden bg-black/40 transition-[height] duration-300 ease-out select-none ${
                  lightboxOrientation === "portrait"
                    ? "h-[min(62vh,460px)] sm:h-[460px]"
                    : "aspect-[16/9] sm:aspect-auto sm:h-[460px]"
                }`}
              >
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={`lb-ambient-${activeLightboxSample.src}-${lightbox.slideIdx}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      {activeLightboxSample.type === "video" &&
                      !activeLightboxSample.src.includes(
                        "project-placeholder.svg"
                      ) ? (
                        <video
                          ref={lightboxAmbientVideoRef}
                          src={activeLightboxSample.src}
                          poster={activeLightboxSample.poster}
                          muted
                          autoPlay
                          loop
                          playsInline
                          aria-hidden="true"
                          tabIndex={-1}
                          className="h-full w-full scale-125 object-cover opacity-70 blur-2xl saturate-125"
                        />
                      ) : (
                        <img
                          src={activeLightboxSample.src}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full scale-125 object-cover opacity-70 blur-2xl saturate-125"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-black/25 backdrop-blur-md" />
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${lightbox.service.id}-${lightbox.slideIdx}`}
                    drag={
                      lightbox.slides.length > 1 &&
                      !(
                        activeLightboxSample.type === "video" &&
                        !activeLightboxSample.src.includes(
                          "project-placeholder.svg"
                        )
                      )
                        ? "x"
                        : false
                    }
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleLightboxDragEnd}
                    initial={{
                      opacity: 0,
                      x: lightboxDirection > 0 ? 24 : -24,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{
                      opacity: 0,
                      x: lightboxDirection > 0 ? -24 : 24,
                    }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 z-10 flex items-center justify-center ${
                      lightbox.slides.length > 1
                        ? "cursor-grab active:cursor-grabbing"
                        : ""
                    }`}
                  >
                    {activeLightboxSample.type === "video" &&
                    !activeLightboxSample.src.includes(
                      "project-placeholder.svg"
                    ) ? (
                      <video
                        ref={lightboxVideoRef}
                        src={activeLightboxSample.src}
                        poster={activeLightboxSample.poster}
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
                            setLightboxOrientation(
                              videoHeight > videoWidth
                                ? "portrait"
                                : "landscape"
                            );
                          }
                        }}
                        onPlay={(e) => {
                          const ambient = lightboxAmbientVideoRef.current;
                          if (!ambient) return;
                          ambient.currentTime = e.currentTarget.currentTime;
                          ambient.play().catch(() => {});
                        }}
                        onPause={() => {
                          lightboxAmbientVideoRef.current?.pause();
                        }}
                        onSeeked={(e) => {
                          const ambient = lightboxAmbientVideoRef.current;
                          if (!ambient) return;
                          ambient.currentTime = e.currentTarget.currentTime;
                        }}
                        onRateChange={(e) => {
                          const ambient = lightboxAmbientVideoRef.current;
                          if (!ambient) return;
                          ambient.playbackRate = e.currentTarget.playbackRate;
                        }}
                        onTimeUpdate={(e) => {
                          const ambient = lightboxAmbientVideoRef.current;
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
                    ) : (
                      <img
                        ref={lightboxImgRef}
                        src={activeLightboxSample.src}
                        alt={activeLightboxSample.label}
                        draggable={false}
                        onLoad={(e) => {
                          const { naturalWidth, naturalHeight } =
                            e.currentTarget;
                          if (naturalWidth > 0 && naturalHeight > 0) {
                            setLightboxOrientation(
                              naturalHeight > naturalWidth
                                ? "portrait"
                                : "landscape"
                            );
                          }
                        }}
                        className="h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)] select-none"
                      />
                    )}
                    <MediaWatermark src={activeLightboxSample.src} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Intra-Pillar Sub-Category Quick Switcher Strip (Strictly Same Pillar Only) */}
              <div className="border-t border-white/10 bg-black/55 px-4 py-2.5 sm:px-7">
                <div
                  ref={subStripRef}
                  className="no-scrollbar relative flex items-center gap-1.5 overflow-x-auto"
                >
                  {lightbox.service.deliverables.map((deliv, dIdx) => {
                    const isCurrentSub =
                      dIdx === activeLightboxSlide.deliverableIdx;
                    const firstSlideForSub = lightbox.slides.findIndex(
                      (s) => s.deliverableIdx === dIdx
                    );
                    if (firstSlideForSub === -1) return null;
                    return (
                      <button
                        key={deliv.title}
                        ref={(el) => {
                          subChipRefs.current[dIdx] = el;
                        }}
                        type="button"
                        onClick={() => {
                          setLightboxDirection(
                            firstSlideForSub >= lightbox.slideIdx ? 1 : -1
                          );
                          setLightbox((prev) =>
                            prev ? { ...prev, slideIdx: firstSlideForSub } : null
                          );
                        }}
                        className={`shrink-0 rounded-full border px-3 py-1 font-inter-var text-[11px] transition-all ${
                          isCurrentSub
                            ? "border-pine-400 bg-pine-600/45 text-white"
                            : "border-white/12 bg-black/60 text-white/60 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        <span className="mr-1.5 font-inter-italic text-[10px] text-pine-300">
                          {String(dIdx + 1).padStart(2, "0")}
                        </span>
                        {deliv.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Bottom Info Bar (Zero Truncation on Mobile) + Sample Switcher */}
              <div className="flex items-center justify-between gap-4 border-t-2 border-white/10 px-5 py-4 sm:px-7">
                <div className="min-w-0">
                  <p className="font-inter-var text-[10px] font-semibold tracking-[0.2em] text-pine-300 uppercase">
                    {lightbox.service.title} · {lightbox.service.scriptAccent}
                  </p>
                  <p className="mt-0.5 font-inter-var text-sm font-semibold text-white">
                    {activeLightboxSlide.deliverableTitle}
                  </p>
                  <p className="mt-0.5 font-inter-italic text-xs text-white/65">
                    {activeLightboxSample.label}
                  </p>
                </div>

                {lightbox.slides.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrevSample}
                      disabled={lightbox.slideIdx === 0}
                      aria-label="Previous sub-category sample"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black text-white transition-colors hover:border-pine-400 hover:bg-pine-600 disabled:pointer-events-none disabled:opacity-30"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNextSample}
                      disabled={lightbox.slideIdx === lightbox.slides.length - 1}
                      aria-label="Next sub-category sample"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black text-white transition-colors hover:border-pine-400 hover:bg-pine-600 disabled:pointer-events-none disabled:opacity-30"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
