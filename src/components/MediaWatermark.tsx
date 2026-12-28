"use client";

import wmHns from "@/assets/WM/WM_HNS.png";

interface MediaWatermarkProps {
  /** Media source URL; skips overlay for already pixel-baked /porto/ assets and placeholders */
  src?: string;
  /** Compact sizing for smaller cards / thumbnails */
  compact?: boolean;
}

/**
 * Renders the subtle centered Honesstudio watermark overlay for unbaked real
 * photography/videography assets (e.g., future additions to Client Showcase or
 * Our Capabilities). Assets under `/porto/` already have WM_HNS permanently
 * baked into every pixel and video frame, so this skips them to prevent double
 * watermarking.
 */
export function shouldShowWatermarkOverlay(src?: string): boolean {
  if (!src) return false;
  if (src.includes("project-placeholder.svg")) return false;
  if (src.startsWith("/porto/")) return false;
  return true;
}

export default function MediaWatermark({
  src,
  compact = false,
}: MediaWatermarkProps) {
  if (!shouldShowWatermarkOverlay(src)) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[15] flex items-center justify-center select-none"
    >
      <img
        src={wmHns.src}
        alt=""
        draggable={false}
        className={`h-auto object-contain opacity-[0.2] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] ${
          compact ? "w-[56%] max-w-[180px]" : "w-[52%] max-w-[360px]"
        }`}
      />
    </div>
  );
}
