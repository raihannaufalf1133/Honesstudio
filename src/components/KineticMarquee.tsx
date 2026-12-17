"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";

interface MarqueeRowProps {
  baseVelocity: number;
  items: { text: string; script?: boolean; italic?: boolean }[];
}

function wrapValue(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function VelocityRow({ baseVelocity, items }: MarqueeRowProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.5], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);
  const x = useTransform(baseX, (v) => `${wrapValue(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();

    if (vf < 0) {
      directionFactor.current = -1;
    } else if (vf > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 3.5);
    baseX.set(baseX.get() + moveBy);
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="flex shrink-0 items-center gap-10 pr-10">
        {repeated.map((item, idx) => (
          <div key={`${item.text}-${idx}`} className="flex items-center gap-10">
            <span
              className={
                item.script
                  ? "font-sloop text-4xl leading-none text-warm-ivory sm:text-5xl"
                  : item.italic
                    ? "font-inter-italic text-xl font-light tracking-wide text-pine-200 sm:text-2xl"
                    : "font-inter-var text-sm font-semibold tracking-[0.26em] text-pine-100/90 uppercase sm:text-base"
              }
            >
              {item.text}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-pine-300/60" aria-hidden="true" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const ROW_TOP = [
  { text: "Photography" },
  { text: "Storytelling", script: true },
  { text: "Videography" },
  { text: "Creative Planning", italic: true },
  { text: "Event Documentation" },
  { text: "Craftsmanship", script: true },
];

const ROW_BOTTOM = [
  { text: "Social Media Content" },
  { text: "Identity", script: true },
  { text: "Content Development", italic: true },
  { text: "Post-Production" },
  { text: "Connection", script: true },
  { text: "Visual Direction", italic: true },
];

export default function KineticMarquee() {
  return (
    <section
      aria-label="Honesstudio Disciplines"
      className="relative overflow-hidden border-y border-pine-300/15 bg-pine-600 py-7 sm:py-9"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-pine-600 to-transparent sm:w-36" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-pine-600 to-transparent sm:w-36" />

      <div className="space-y-4">
        <VelocityRow baseVelocity={-2.4} items={ROW_TOP} />
        <VelocityRow baseVelocity={2.1} items={ROW_BOTTOM} />
      </div>
    </section>
  );
}
