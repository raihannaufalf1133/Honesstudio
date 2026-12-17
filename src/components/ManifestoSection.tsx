"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface ManifestoToken {
  word: string;
  style?: "normal" | "script" | "italic" | "bold";
}

const MANIFESTO_TOKENS: ManifestoToken[] = [
  { word: "We", style: "normal" },
  { word: "believe", style: "normal" },
  { word: "in", style: "normal" },
  { word: "creating", style: "normal" },
  { word: "meaningful", style: "script" },
  { word: "visual", style: "normal" },
  { word: "experiences", style: "italic" },
  { word: "that", style: "normal" },
  { word: "tell", style: "normal" },
  { word: "stories,", style: "script" },
  { word: "strengthen", style: "normal" },
  { word: "brand", style: "bold" },
  { word: "identity,", style: "italic" },
  { word: "and", style: "normal" },
  { word: "connect", style: "script" },
  { word: "with", style: "normal" },
  { word: "audiences.", style: "normal" },
];

function ScrubbedWord({
  token,
  range,
  progress,
}: {
  token: ManifestoToken;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [10, 0]);

  const classMap: Record<NonNullable<ManifestoToken["style"]>, string> = {
    normal: "font-inter-var font-light text-pine-950",
    bold: "font-inter-var font-semibold text-pine-600",
    italic: "font-inter-italic font-normal text-pine-600",
    script:
      "font-sloop text-[1.35em] leading-[0.72] text-pine-600 px-1 inline-block align-baseline",
  };

  return (
    <motion.span
      style={{ opacity, y }}
      className={`mr-[0.26em] inline-block transition-colors ${classMap[token.style ?? "normal"]}`}
    >
      {token.word}
    </motion.span>
  );
}

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: textProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const { scrollYProgress: imageProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(imageProgress, [0, 1], ["-8%", "10%"]);
  const badgeY = useTransform(imageProgress, [0, 1], ["16%", "-16%"]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-pine-25 py-24 text-pine-950 sm:py-36"
    >
      {/* Subtle architectural background wash */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-pine-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Eyebrow Header */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-pine-600/15 pb-6">
          <div className="flex items-center gap-3">
            <span className="font-inter-italic text-sm text-pine-600">01 —</span>
            <span className="font-inter-var text-xs font-semibold tracking-[0.22em] text-pine-600 uppercase">
              Studio Philosophy
            </span>
          </div>
          <span className="font-inter-italic text-xs text-pine-500 sm:text-sm">
            Tailored visual solutions from creative planning to final master
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Scroll-Scrubbed Typography Manifesto */}
          <div className="lg:col-span-7">
            <div
              ref={textRef}
              className="text-3xl leading-[1.24] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
            >
              {MANIFESTO_TOKENS.map((token, idx) => {
                const start = idx / MANIFESTO_TOKENS.length;
                const end = start + 1 / MANIFESTO_TOKENS.length;
                return (
                  <ScrubbedWord
                    key={`${token.word}-${idx}`}
                    token={token}
                    range={[start, Math.min(end + 0.08, 1)]}
                    progress={textProgress}
                  />
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-pine-600/15 pt-10 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7 }}
              >
                <p className="font-inter-var text-xs font-semibold tracking-[0.18em] text-pine-600 uppercase">
                  Flexible Creative Solutions
                </p>
                <p className="mt-3 font-inter-var text-sm leading-relaxed text-pine-800/85">
                  Whether launching a flagship brand campaign, documenting a
                  milestone evening, or sustaining an always-on social feed, our
                  workflow adapts around each client&apos;s goals, pace, and aesthetic.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.12 }}
              >
                <p className="font-inter-var text-xs font-semibold tracking-[0.18em] text-pine-600 uppercase">
                  End-to-End Craft
                </p>
                <p className="mt-3 font-inter-var text-sm leading-relaxed text-pine-800/85">
                  From creative planning and content development to on-set
                  production and cinema-grade post-production, every stage lives
                  under one cohesive creative vision.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right: Parallax Editorial Photography Composition */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-pine-600/15 bg-pine-100 shadow-[0_28px_70px_rgba(41,82,74,0.16)]">
              <motion.img
                style={{ y: imgY, scale: 1.12 }}
                src="/images/service-social.jpg"
                alt="Honesstudio tabletop art direction and editorial content styling"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-pine-950/45 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between text-pine-25">
                <div>
                  <p className="font-sloop text-3xl leading-none text-warm-ivory">
                    Honest Craft
                  </p>
                  <p className="mt-1 font-inter-italic text-xs text-pine-100/90">
                    Art Direction &amp; Production Lab
                  </p>
                </div>
                <span className="rounded-full border border-pine-100/35 bg-pine-950/55 px-3 py-1 font-inter-var text-[10px] tracking-[0.18em] uppercase backdrop-blur-md">
                  #29524A
                </span>
              </div>
            </div>

            {/* Floating Scroll-Parallax Brand Card */}
            <motion.div
              style={{ y: badgeY }}
              className="mt-6 rounded-2xl border border-pine-600/15 bg-pine-600 p-6 text-pine-25 shadow-xl lg:-mt-16 lg:-ml-12 lg:max-w-xs"
            >
              <p className="font-inter-italic text-xs text-pine-200">
                Honesstudio Ethos
              </p>
              <p className="mt-2 font-inter-var text-sm leading-relaxed text-pine-50">
                &ldquo;Clarity in direction, honesty in storytelling, and visual
                craftsmanship that lasts.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
