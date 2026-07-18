"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  workFilters,
  workItems,
  type WorkCategory,
  type WorkItem,
} from "../lib/data";
import { EASE } from "./motion";
import { MediaPlaceholder, SectionHeader } from "./ui";
import { CloseIcon, PlayIcon } from "./icons";

type Filter = WorkCategory | "all";

export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<WorkItem | null>(null);

  const visible =
    filter === "all"
      ? workItems
      : workItems.filter((item) => item.category === filter);

  const close = useCallback(() => setActive(null), []);

  // Escape closes the lightbox
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close]);

  return (
    <section id="work" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Selected work"
          title="Proof, not promises."
          lead="Hover a video to preview it. Click anything for the full piece — edits, banners, marks, photography and product design, all in one place."
        />

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter work by discipline"
          className="mt-10 flex flex-wrap gap-2"
        >
          {workFilters.map((f) => {
            const selected = filter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(f.id)}
                className={`relative h-10 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  selected ? "text-accent-contrast" : "text-muted hover:text-foreground"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                ) : null}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery grid — layout animations on filter change */}
        <motion.ul
          layout
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.li
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
                className={item.span === "wide" ? "sm:col-span-2" : ""}
              >
                <WorkCard item={item} onOpen={() => setActive(item)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active ? <Lightbox item={active} onClose={close} /> : null}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- Card ---------------- */

function WorkCard({ item, onOpen }: { item: WorkItem; onOpen: () => void }) {
  const isVideo = item.category === "video";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);
  const [previewBroken, setPreviewBroken] = useState(false);

  const startPreview = () => {
    if (!isVideo || previewBroken) return;
    setPreviewing(true);
    videoRef.current?.play().catch(() => setPreviewBroken(true));
  };

  const stopPreview = () => {
    if (!isVideo) return;
    setPreviewing(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={`Open ${item.title}`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-line">
        <MediaPlaceholder
          src={item.src}
          aspect={item.aspect}
          video={isVideo}
          tone={item.tone ?? "dark"}
          label={item.title}
        />
        {/* Muted looping hover preview (desktop); touch devices get the
            static frame + play badge and tap straight into the lightbox. */}
        {isVideo && item.previewSrc && !previewBroken ? (
          <video
            ref={videoRef}
            src={item.previewSrc}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setPreviewBroken(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              previewing ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="flex items-baseline justify-between gap-4 px-1 pt-4">
        <div>
          <h3 className="text-base font-medium">{item.title}</h3>
          <p className="text-sm text-faint">{item.meta}</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-faint">
          {item.category}
        </span>
      </div>
    </motion.button>
  );
}

/* ---------------- Lightbox ---------------- */

function Lightbox({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  const isVideo = item.category === "video";
  const [videoBroken, setVideoBroken] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 sm:p-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <div className="relative">
          {isVideo && !videoBroken ? (
            <video
              src={item.src}
              controls
              autoPlay
              muted
              playsInline
              onError={() => setVideoBroken(true)}
              className={`w-full ${item.aspect} bg-surface-raised object-cover`}
            />
          ) : (
            <MediaPlaceholder
              src={item.src}
              aspect={item.aspect}
              video={isVideo}
              tone={item.tone ?? "dark"}
              label={item.title}
            />
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-line bg-background text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>
        <div className="flex flex-col gap-1 p-6 sm:flex-row sm:items-baseline sm:justify-between sm:p-8">
          <div>
            <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
            <p className="pt-1 text-sm text-muted">{item.meta}</p>
          </div>
          {item.category === "uiux" ? (
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent sm:pt-0"
            >
              <PlayIcon className="size-3" />
              Request full case study
            </a>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
}
