"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import landingPageLandscape from "@/assets/logo/landingpagelandscape.gif";
import landingPagePortrait from "@/assets/logo/landingpageportrait.gif";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle scroll-linked parallax as user scrolls down out of Hero
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const ctaOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const ctaY = useTransform(scrollYProgress, [0, 0.65], ["0%", "30%"]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex h-screen h-svh w-full flex-col items-center justify-end overflow-hidden bg-black pb-7 sm:pb-10"
    >
      {/* Responsive Fit-to-Screen Motion Graphic GIF (16:9 Desktop / 9:16 Mobile) */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-0 flex h-full w-full items-center justify-center"
      >
        <picture className="block h-full w-full">
          <source
            media="(min-width: 768px)"
            srcSet={landingPageLandscape.src}
          />
          <img
            src={landingPagePortrait.src}
            alt="Honesstudio — We're Here Redefining Creativity Every Step Every Pixel"
            className="h-full w-full object-contain object-center select-none md:object-cover"
          />
        </picture>

        {/* Subtle Top & Bottom Vignettes to Keep Navbar & CTA Crisp Across Glitch Frames */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/75 via-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/55 to-transparent" />
      </motion.div>

      {/* Centered Outlined White Pill CTA Anchored at Bottom Center (frendstudio.com Style) */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex flex-col items-center gap-3.5"
      >
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full border-2 border-white bg-black/45 px-9 py-3 font-inter-var text-xs font-bold tracking-[0.22em] text-white uppercase backdrop-blur-md transition-all duration-300 hover:border-pine-400 hover:bg-pine-600 hover:text-white hover:shadow-[0_0_32px_rgba(41,82,74,0.65)] sm:px-11 sm:py-3.5 sm:text-[13px]"
        >
          Work With Us
        </a>

        <a
          href="#about"
          aria-label="Scroll to About Honesstudio"
          className="group inline-flex items-center gap-2 font-inter-var text-[10px] font-semibold tracking-[0.22em] text-white/60 uppercase transition-colors hover:text-pine-200"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3 w-3" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
