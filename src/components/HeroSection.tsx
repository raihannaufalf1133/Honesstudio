"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import landingPageGif from "@/assets/logo/landingpage.gif";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle scroll-linked parallax as user transitions out of Hero
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-4 pt-20 pb-10 sm:px-8 sm:pt-24 sm:pb-12"
    >
      {/* Centered Motion Graphic GIF Stage (frendstudio.com Hero Reference) */}
      <motion.div
        style={{ y: mediaY, opacity: contentOpacity }}
        className="relative z-10 flex w-full max-w-6xl flex-col items-center justify-center"
      >
        <motion.div
          style={{ scale: mediaScale }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center overflow-hidden rounded-2xl"
        >
          <img
            src={landingPageGif.src}
            alt="Honesstudio — We're Here Redefining Creativity Every Step Every Pixel"
            className="h-[68vh] max-h-[760px] w-auto max-w-[92vw] object-contain select-none sm:h-[73vh] lg:h-[76vh]"
          />
        </motion.div>

        {/* Centered Outlined White Pill CTA Directly Below Hero Visual (frendstudio.com Style) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-col items-center gap-4 sm:mt-8"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent px-9 py-3 font-inter-var text-xs font-bold tracking-[0.22em] text-white uppercase transition-all duration-300 hover:border-pine-400 hover:bg-pine-600 hover:text-white hover:shadow-[0_0_32px_rgba(41,82,74,0.55)] sm:px-11 sm:py-3.5 sm:text-[13px]"
          >
            Work With Us
          </a>

          <a
            href="#about"
            aria-label="Scroll to About Honesstudio"
            className="group inline-flex items-center gap-2 font-inter-var text-[10px] font-semibold tracking-[0.22em] text-white/45 uppercase transition-colors hover:text-pine-200"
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
      </motion.div>
    </section>
  );
}
