"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectScreenshot } from "@/types/portfolio";

interface ScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
  projectName?: string;
}

export function ScreenshotGallery({ screenshots, projectName = "CoverWise" }: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = screenshots[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === 0 ? screenshots.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === screenshots.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, screenshots.length]);

  if (screenshots.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Main preview */}
      <div className="overflow-hidden rounded-lg border border-border-subtle bg-bg-primary">
        <div className="flex items-center justify-between border-b border-border-subtle/80 bg-bg-elevated/60 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-accent">
              0{activeIndex + 1} / 0{screenshots.length}
            </span>
            <span className="text-xs font-medium text-text-primary">
              {current.title}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-surface text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-surface text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand screenshot"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-surface text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full bg-bg-primary">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 768px) 100vw, 960px"
            className="object-contain"
            priority={activeIndex === 0}
          />
        </div>

        <div className="border-t border-border-subtle/80 bg-bg-surface px-4 py-3">
          <p className="text-xs leading-relaxed text-text-secondary">
            {current.caption}
          </p>
        </div>
      </div>

      {/* Selector strip */}
      <div
        role="tablist"
        aria-label={`${projectName} screenshots`}
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4"
      >
        {screenshots.map((shot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shot.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-lg border px-3 py-2 text-left transition-colors duration-150 ${
                isActive
                  ? "border-accent-border bg-accent-muted text-accent"
                  : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-hover hover:text-text-primary"
              }`}
            >
              <span className="block font-mono text-[10px] opacity-80">
                0{idx + 1}
              </span>
              <span className="mt-0.5 block truncate text-xs font-medium">
                {shot.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lightbox modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} full-size preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-border-subtle bg-bg-primary"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
              <p className="text-sm font-medium text-text-primary">
                {current.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full-size preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-bg-surface text-text-secondary transition-colors hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-bg-primary">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between border-t border-border-subtle px-4 py-3">
              <p className="text-xs text-text-secondary">{current.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-bg-surface text-text-secondary hover:text-text-primary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-bg-surface text-text-secondary hover:text-text-primary"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

