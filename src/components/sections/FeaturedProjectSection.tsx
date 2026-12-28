"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Clock, Github } from "lucide-react";
import { FEATURED_PROJECT } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { ScreenshotGallery } from "@/components/ui/ScreenshotGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";

type CaseStudyTab = "overview" | "features" | "stack";

const TABS: { id: CaseStudyTab; label: string }[] = [
  { id: "overview", label: "Problem & Purpose" },
  { id: "features", label: "Implemented Features" },
  { id: "stack", label: "Tech Stack & Scope" },
];

export function FeaturedProjectSection() {
  const project = FEATURED_PROJECT;
  const [activeTab, setActiveTab] = useState<CaseStudyTab>("overview");

  return (
    <section
      id="coverwise"
      className="scroll-mt-20 border-b border-border-subtle/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Header row with GitHub CTA */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              index="03"
              label="Featured Projects / 01"
              title={project.name}
              description={project.tagline}
            />

            <div className="mb-10 shrink-0">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-accent/60 hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Interactive Screenshot Explorer */}
        <Reveal>
          <div className="mb-12">
            <ScreenshotGallery screenshots={project.screenshots} />
          </div>
        </Reveal>

        {/* Interactive Case Study Tabs */}
        <Reveal delayMs={80}>
          <div className="border-t border-border-subtle/80 pt-8">
            <div
              role="tablist"
              aria-label="CoverWise case study details"
              className="flex flex-wrap gap-2 border-b border-border-subtle pb-4"
            >
              {TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                      isSelected
                        ? "bg-accent text-bg-primary"
                        : "bg-bg-surface text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-8">
              {activeTab === "overview" && (
                <div
                  role="tabpanel"
                  id="panel-overview"
                  aria-labelledby="tab-overview"
                  className="grid gap-8 md:grid-cols-12"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                      Project Purpose
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {project.introduction}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                      Problem Statement
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {project.problemStatement}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                      Solution
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {project.solution}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "features" && (
                <div
                  role="tabpanel"
                  id="panel-features"
                  aria-labelledby="tab-features"
                >
                  <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {project.implementedFeatures.map((feature) => (
                      <div
                        key={feature.title}
                        className="border-t border-border-subtle/80 pt-4"
                      >
                        <h3 className="flex items-center gap-2 text-sm font-semibold text-text-primary sm:text-base">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{feature.title}</span>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "stack" && (
                <div
                  role="tabpanel"
                  id="panel-stack"
                  aria-labelledby="tab-stack"
                  className="grid gap-10 md:grid-cols-12"
                >
                  <div className="md:col-span-7">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                      Technologies Used in CoverWise
                    </h3>
                    <p className="mt-2 text-sm text-text-muted">
                      Actual packages and frameworks verified in the repository&apos;s{" "}
                      <code className="font-mono text-text-secondary">package.json</code>.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border-subtle bg-bg-surface px-3 py-1.5 font-mono text-xs text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Current Scope &amp; Roadmap</span>
                    </h3>
                    <ul className="mt-4 space-y-3 border-l border-border-subtle pl-4">
                      {project.plannedOrGated.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-relaxed text-text-secondary"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

