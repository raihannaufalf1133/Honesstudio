"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoPutih from "@/assets/logo/logoputih.png";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Scroll Reel", href: "#scroll-gallery" },
  { label: "Showcase", href: "#carousel" },
  { label: "Process", href: "#process" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Live Scroll Progress Thread */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-pine-300 via-warm-ivory to-pine-400"
        aria-hidden="true"
      />

      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-8">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border transition-all duration-500 ${
            scrolled
              ? "border-pine-300/20 bg-pine-950/82 px-5 py-3 shadow-[0_16px_48px_rgba(6,15,13,0.45)] backdrop-blur-xl"
              : "border-transparent bg-transparent px-2 py-3"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            aria-label="Honesstudio Home"
            className="group relative block h-9 w-[144px] shrink-0 overflow-hidden transition-opacity duration-300 hover:opacity-90 focus:outline-none sm:h-10 sm:w-[176px]"
          >
            <Image
              src={logoPutih}
              alt="Honesstudio"
              priority
              className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[145%] max-w-none -translate-x-[50.47%] -translate-y-[47.47%] select-none"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-inter-var relative text-xs font-medium tracking-[0.14em] text-pine-100/80 uppercase transition-colors hover:text-warm-ivory after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-pine-300 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full border border-pine-200/30 bg-pine-600/90 px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-pine-25 uppercase transition-all duration-300 hover:border-warm-ivory/60 hover:bg-pine-500 sm:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pine-300/25 bg-pine-900/70 text-pine-25 backdrop-blur-md transition-colors hover:bg-pine-700 md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-22 z-40 rounded-3xl border border-pine-300/20 bg-pine-950/95 p-6 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-pine-800/80 pb-3 text-pine-50 transition-colors hover:text-pine-200"
                >
                  <span className="font-inter-var text-lg font-medium tracking-tight">
                    {link.label}
                  </span>
                  <span className="font-inter-italic text-xs text-pine-300">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-pine-600 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-pine-25 uppercase transition-colors hover:bg-pine-500"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
