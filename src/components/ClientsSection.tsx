"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import {
  CLIENT_BRAND_LOGOS,
  CLIENT_LOGO_CATEGORIES,
  ClientBrandLogo,
  ClientLogoCategory,
} from "@/data/clientLogos";

function wrapNegative(value: number, loopWidth: number) {
  if (loopWidth <= 0) return 0;
  let next = value % loopWidth;
  if (next > 0) next -= loopWidth;
  if (next <= -loopWidth) next += loopWidth;
  return next;
}

// Deterministic Fisher-Yates shuffle (SSR-safe initial order for "All")
function seededShuffle<T>(items: T[], seed = 29524): T[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Client-only true random Fisher-Yates shuffle
function randomShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function LogoCard({
  client,
  compact = false,
}: {
  client: ClientBrandLogo;
  compact?: boolean;
}) {
  return (
    <div
      className={`group flex shrink-0 flex-col items-center justify-between rounded-2xl border border-white/12 bg-black text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-pine-400/55 ${
        compact
          ? "w-[155px] p-3.5 sm:w-[185px] sm:p-4"
          : "w-[170px] snap-start p-4 sm:w-[200px] sm:p-5"
      }`}
    >
      <div
        className={`flex w-full items-center justify-center px-2 ${
          compact ? "h-16 sm:h-20" : "h-20 sm:h-24"
        }`}
      >
        <img
          src={client.image.src}
          alt={client.name}
          draggable={false}
          loading="lazy"
          className={`max-w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
            compact ? "max-h-14 sm:max-h-16" : "max-h-16 sm:max-h-20"
          } ${client.invertDark ? "invert hue-rotate-180 brightness-110" : ""}`}
        />
      </div>
      <div className="mt-2.5 w-full border-t-2 border-white/10 pt-2">
        <p className="truncate font-inter-var text-xs font-semibold text-white">
          {client.name}
        </p>
      </div>
    </div>
  );
}

interface KineticLogoRowProps {
  items: ClientBrandLogo[];
  baseSpeed: number; // px per second (negative = left, positive = right)
  isAutoPlaying: boolean;
}

function KineticLogoRow({
  items,
  baseSpeed,
  isAutoPlaying,
}: KineticLogoRowProps) {
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef(0);

  // Hold & drag/swipe interaction state
  const isHeldRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const inertiaVelRef = useRef(0);
  const dragLockedAxisRef = useRef<"none" | "x" | "y">("none");
  const [isHoldingUi, setIsHoldingUi] = useState(false);

  const isHoveredRef = useRef(false);

  // Scroll-velocity reactivity (same kinetic feel as KineticMarquee)
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 2.2], {
    clamp: false,
  });

  // Measure single-set width (half of duplicated track)
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const half = trackRef.current.scrollWidth / 2;
      if (half > 0) {
        loopWidthRef.current = half;
        // Start slightly inside [-half, 0) so swiping right wraps seamlessly immediately
        if (x.get() === 0) {
          x.set(-half * 0.25);
        }
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [items, x]);

  useAnimationFrame((_, delta) => {
    const loopWidth = loopWidthRef.current;
    if (loopWidth <= 0) return;

    const dt = Math.min(delta, 50) / 1000;

    // Pause auto-motion while user holds, hovers, or drags
    if (isHeldRef.current || isHoveredRef.current || isDraggingRef.current) return;

    let movePx = 0;

    // Apply smooth flick inertia right after swipe release
    if (Math.abs(inertiaVelRef.current) > 8) {
      movePx += inertiaVelRef.current * dt;
      inertiaVelRef.current *= Math.pow(0.05, dt);
    } else {
      inertiaVelRef.current = 0;
    }

    // Continuous kinetic auto-movement + gentle scroll-velocity boost
    if (isAutoPlaying) {
      const vf = velocityFactor.get();
      const boost = 1 + Math.min(Math.abs(vf), 2.5);
      const scrollDir = vf < -0.15 ? -1 : 1;
      movePx += baseSpeed * scrollDir * boost * dt;
    }

    if (movePx !== 0) {
      x.set(wrapNegative(x.get() + movePx, loopWidth));
    }
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isHeldRef.current = true;
    setIsHoldingUi(true);
    inertiaVelRef.current = 0;
    dragLockedAxisRef.current = "none";
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isHeldRef.current) return;

    const dxTotal = e.clientX - startXRef.current;
    const dyTotal = e.clientY - startYRef.current;

    if (dragLockedAxisRef.current === "none") {
      if (Math.abs(dxTotal) > 6 || Math.abs(dyTotal) > 6) {
        if (Math.abs(dxTotal) >= Math.abs(dyTotal)) {
          dragLockedAxisRef.current = "x";
          isDraggingRef.current = true;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // ignore if pointer capture unavailable
          }
        } else {
          dragLockedAxisRef.current = "y";
          return;
        }
      } else {
        return;
      }
    }

    if (dragLockedAxisRef.current !== "x") return;

    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dt = Math.max(8, now - lastTimeRef.current) / 1000;

    lastXRef.current = e.clientX;
    lastTimeRef.current = now;

    // Record flick velocity for smooth momentum on release
    inertiaVelRef.current = Math.max(-1600, Math.min(1600, dx / dt));

    const loopWidth = loopWidthRef.current;
    if (loopWidth > 0) {
      x.set(wrapNegative(x.get() + dx, loopWidth));
    }
  };

  const handlePointerRelease = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      isDraggingRef.current &&
      e.currentTarget.hasPointerCapture?.(e.pointerId)
    ) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
    isHeldRef.current = false;
    isDraggingRef.current = false;
    dragLockedAxisRef.current = "none";
    setIsHoldingUi(false);
  };

  const duplicated = useMemo(() => [...items, ...items], [items]);

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerRelease}
      onPointerCancel={handlePointerRelease}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          isHoveredRef.current = true;
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          isHoveredRef.current = false;
        }
        if (isDraggingRef.current || isHeldRef.current) {
          handlePointerRelease(e);
        }
      }}
      style={{ touchAction: "pan-y" }}
      className={`relative overflow-hidden py-1 select-none ${
        isHoldingUi ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex w-max flex-nowrap gap-4 pr-4 will-change-transform"
      >
        {duplicated.map((client, idx) => (
          <LogoCard
            key={`${client.id}-${idx}`}
            client={client}
            compact
          />
        ))}
      </motion.div>
    </div>
  );
}

export default function ClientsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ClientLogoCategory>("All");
  const [isAutoSliding, setIsAutoSliding] = useState(true);
  const [isSingleRowPaused, setIsSingleRowPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollRatio, setScrollRatio] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const isAllMode = selectedCategory === "All";

  // Shuffled order for "All" (SSR-safe deterministic seed, re-shuffled on client mount)
  const [shuffledAllLogos, setShuffledAllLogos] = useState<ClientBrandLogo[]>(
    () => seededShuffle(CLIENT_BRAND_LOGOS)
  );

  useEffect(() => {
    setShuffledAllLogos(randomShuffle(CLIENT_BRAND_LOGOS));
  }, []);

  // Specific categories sorted strictly A-Z by brand name
  const filteredLogos = useMemo(() => {
    if (selectedCategory === "All") return shuffledAllLogos;
    return CLIENT_BRAND_LOGOS.filter(
      (item) => item.category === selectedCategory
    ).sort((a, b) =>
      a.name.localeCompare(b.name, "en", { sensitivity: "base" })
    );
  }, [selectedCategory, shuffledAllLogos]);

  // Split shuffled 51 logos evenly across 3 kinetic rows (17 per row)
  const threeRows = useMemo(() => {
    const rows: [ClientBrandLogo[], ClientBrandLogo[], ClientBrandLogo[]] = [
      [],
      [],
      [],
    ];
    shuffledAllLogos.forEach((logo, idx) => {
      rows[idx % 3].push(logo);
    });
    return rows;
  }, [shuffledAllLogos]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ClientLogoCategory, number> = {
      All: CLIENT_BRAND_LOGOS.length,
      Brand: 0,
      "Spirits & Cigars": 0,
      Event: 0,
      "F&B Distributor": 0,
      MICE: 0,
      "Food & Beverage": 0,
      School: 0,
    };
    for (const item of CLIENT_BRAND_LOGOS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
    setScrollRatio(maxScroll > 0 ? Math.min(1, el.scrollLeft / maxScroll) : 1);
  }, []);

  // Reset single-row scroll when switching category
  useEffect(() => {
    if (isAllMode) return;
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "smooth" });
    const id = window.setTimeout(syncScrollState, 120);
    return () => window.clearTimeout(id);
  }, [selectedCategory, isAllMode, syncScrollState]);

  useEffect(() => {
    if (isAllMode) return;
    syncScrollState();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(syncScrollState);
    ro.observe(el);
    window.addEventListener("resize", syncScrollState);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncScrollState);
    };
  }, [isAllMode, syncScrollState, filteredLogos.length]);

  const slideByStep = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) return;

    const step = Math.max(240, Math.round(el.clientWidth * 0.65));

    if (direction === 1 && el.scrollLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    if (direction === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
      return;
    }

    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  // Auto-slide for single-row filtered categories
  useEffect(() => {
    if (isAllMode || !isAutoSliding || isSingleRowPaused || isDragging) return;
    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 8) return;

    const timer = window.setInterval(() => {
      slideByStep(1);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [
    isAllMode,
    isAutoSliding,
    isSingleRowPaused,
    isDragging,
    slideByStep,
    filteredLogos.length,
  ]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.pageX - el.offsetLeft;
    dragStartScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    e.preventDefault();
    const xPos = e.pageX - trackRef.current.offsetLeft;
    const walk = (xPos - dragStartXRef.current) * 1.35;
    trackRef.current.scrollLeft = dragStartScrollLeftRef.current - walk;
  };

  const endMouseDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    syncScrollState();
  };

  return (
    <section
      id="clients"
      className="relative overflow-hidden border-t-2 border-white/10 bg-black py-20 text-white sm:py-32"
      aria-label="Our Clients and Brand Partners"
    >
      {/* Subtle #29524A ambient glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pine-600/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        <div className="rounded-[1.75rem] border border-white/12 bg-white/[0.03] p-5 sm:rounded-[2rem] sm:p-10">
          {/* Header + Controls */}
          <div className="flex flex-col justify-between gap-5 border-b-2 border-white/10 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-inter-var text-[11px] font-semibold tracking-[0.22em] text-pine-300 uppercase">
                Our Clients
              </p>
              <h2 className="mt-1 font-inter-var text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl lg:text-4xl">
                Trusted by remarkable brands &amp; partners.
              </h2>
              <p className="mt-2 font-inter-italic text-xs text-white/55 sm:text-sm">
                {isAllMode
                  ? `Hold to pause or swipe any row — ${filteredLogos.length} brands`
                  : `Slide or browse by category — ${filteredLogos.length} brand${
                      filteredLogos.length === 1 ? "" : "s"
                    } shown`}
              </p>
            </div>

            {/* Playback & Arrow Controls */}
            <div className="flex items-center gap-2.5 self-start lg:self-end">
              <button
                type="button"
                onClick={() => setIsAutoSliding((prev) => !prev)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-black px-4 font-inter-var text-xs font-medium text-white/85 transition-colors hover:border-pine-400 hover:bg-pine-950"
                aria-label={isAutoSliding ? "Pause auto-move" : "Start auto-move"}
              >
                {isAutoSliding ? (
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

              {!isAllMode && (
                <>
                  <button
                    type="button"
                    onClick={() => slideByStep(-1)}
                    disabled={!canScrollLeft && !canScrollRight}
                    aria-label="Slide clients left"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black text-white transition-all hover:border-pine-400 hover:bg-pine-600 disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => slideByStep(1)}
                    disabled={!canScrollLeft && !canScrollRight}
                    aria-label="Slide clients right"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pine-600 text-white transition-all hover:bg-pine-500 disabled:opacity-35"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Subfolder Category Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {CLIENT_LOGO_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl border px-3.5 py-2 font-inter-var text-xs font-medium transition-colors ${
                    isSelected
                      ? "border-pine-400 text-white"
                      : "border-white/12 bg-black/70 text-white/65 hover:border-pine-400/50 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeClientLogoCategory"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-pine-600"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`text-[10px] ${
                        isSelected ? "text-pine-100" : "text-white/40"
                      }`}
                    >
                      ({categoryCounts[category]})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* ALL CATEGORY: 3-Row Continuous Kinetic Auto-Movement (Hold + Swipe Supported) */}
          {isAllMode ? (
            <div className="relative mt-7">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#070909] to-transparent sm:w-20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#070909] to-transparent sm:w-20"
                aria-hidden="true"
              />

              <div className="space-y-4">
                <KineticLogoRow
                  items={threeRows[0]}
                  baseSpeed={-44}
                  isAutoPlaying={isAutoSliding}
                />
                <KineticLogoRow
                  items={threeRows[1]}
                  baseSpeed={38}
                  isAutoPlaying={isAutoSliding}
                />
                <KineticLogoRow
                  items={threeRows[2]}
                  baseSpeed={-48}
                  isAutoPlaying={isAutoSliding}
                />
              </div>

              <div className="mt-5 flex items-center justify-end">
                <span className="font-inter-italic text-[11px] text-white/45">
                  Hold to pause · Drag or swipe any row horizontally
                </span>
              </div>
            </div>
          ) : (
            /* SPECIFIC CATEGORIES: 1-Row Slideable Carousel */
            <>
              <div
                className="relative mt-7"
                onMouseEnter={() => setIsSingleRowPaused(true)}
                onMouseLeave={() => {
                  setIsSingleRowPaused(false);
                  endMouseDrag();
                }}
              >
                {canScrollLeft && (
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#070909] to-transparent sm:w-20"
                    aria-hidden="true"
                  />
                )}
                {canScrollRight && (
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#070909] to-transparent sm:w-20"
                    aria-hidden="true"
                  />
                )}

                <div
                  ref={trackRef}
                  onScroll={syncScrollState}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={endMouseDrag}
                  className={`no-scrollbar flex flex-nowrap gap-4 overflow-x-auto pb-2 select-none ${
                    isDragging
                      ? "cursor-grabbing"
                      : "cursor-grab scroll-smooth snap-x snap-mandatory"
                  }`}
                >
                  {filteredLogos.map((client) => (
                    <LogoCard key={client.id} client={client} />
                  ))}
                </div>
              </div>

              {/* Bottom Progress Rail */}
              <div className="mt-5 flex items-center gap-4">
                <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/12">
                  <div
                    style={{
                      width: `${Math.max(12, Math.round(scrollRatio * 100))}%`,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-pine-500 via-pine-300 to-warm-ivory transition-all duration-300"
                  />
                </div>
                <span className="shrink-0 font-inter-italic text-[11px] text-white/45">
                  Drag, swipe, or use arrows
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
