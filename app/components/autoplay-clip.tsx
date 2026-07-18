"use client";

import { useEffect, useRef } from "react";

/** Muted looping background clip. Kicks off playback after hydration
    (SSR markup can't reliably carry `muted`, which blocks autoplay) and
    stays on the first frame for users who prefer reduced motion. */
export function AutoplayClip({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className={className}
    />
  );
}
