"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { FEATURED_PROJECTS, PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  const [projectIdx, setProjectIdx] = useState(0);
  const currentProject = FEATURED_PROJECTS[projectIdx];
  const previews = currentProject.screenshots;
  const [previewIdx, setPreviewIdx] = useState(0);
  const activePreview = previews[previewIdx];

  const handlePrev = () => {
    setPreviewIdx((prev) => (prev === 0 ? previews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setPreviewIdx((prev) => (prev === previews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="top"
      className="border-b border-border-subtle/80 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Identity & Career Direction */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {PERSONAL_INFO.roleTitle} · {PERSONAL_INFO.university}
            </p>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {PERSONAL_INFO.headline}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
              {PERSONAL_INFO.careerObjective}
            </p>

            {/* Key status strip */}
            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-6 border-y border-border-subtle/80 py-4 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Academic Stage
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  2nd Year, 2nd Sem
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Languages
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  Python &amp; C
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Featured Projects
                </dt>
                <dd className="mt-1 text-sm font-medium text-accent">
                  CoverWise + BusinessBuddy
                </dd>
              </div>
            </dl>

            {/* Action CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#project"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg-primary transition-colors duration-150 hover:bg-accent-hover"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-border-hover hover:bg-bg-elevated"
              >
                <span>Get in Touch</span>
              </a>

              <a
                href={PERSONAL_INFO.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-2 text-sm text-text-secondary transition-colors hover:text-accent"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive project screenshot preview */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-border-subtle bg-bg-surface">
              <div className="flex items-center justify-between border-b border-border-subtle px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Project Preview
                  </span>
                  <span className="text-xs text-text-muted">·</span>
                  <span className="text-xs font-medium text-text-primary">
                    {currentProject.name}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={`Previous ${currentProject.name} preview`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={`Next ${currentProject.name} preview`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-b border-border-subtle px-4 py-2">
                {FEATURED_PROJECTS.map((project, idx) => (
                  <button key={project.name} type="button" aria-pressed={projectIdx === idx} onClick={() => { setProjectIdx(idx); setPreviewIdx(0); }} className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors ${projectIdx === idx ? "border-accent/50 bg-accent-muted text-accent" : "border-border-subtle text-text-secondary hover:text-text-primary"}`}>
                    {project.name}
                  </button>
                ))}
              </div>
              <div className="relative aspect-[16/10] w-full bg-bg-primary">
                <Image
                  src={activePreview.src}
                  alt={activePreview.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="border-t border-border-subtle px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-text-primary">
                    <span className="mr-2 font-mono text-accent">
                      0{previewIdx + 1}
                    </span>
                    {activePreview.title}
                  </p>
                  <a
                    href={currentProject.name === "CoverWise" ? "#coverwise" : "#businessbuddy"}
                    className="shrink-0 font-mono text-[11px] text-accent transition-colors hover:text-accent-hover"
                  >
                    Case study &darr;
                  </a>
                </div>
                <div
                  className="mt-2.5 flex items-center gap-1.5"
                  role="tablist"
                  aria-label={`Quick ${currentProject.name} screen switcher`}
                >
                  {previews.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === previewIdx}
                      aria-label={`Preview ${shot.title}`}
                      onClick={() => setPreviewIdx(idx)}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-150 ${
                        idx === previewIdx
                          ? "bg-accent"
                          : "bg-border-subtle hover:bg-border-hover"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

