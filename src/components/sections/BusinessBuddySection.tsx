"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Github } from "lucide-react";
import { BUSINESS_BUDDY_PROJECT } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { ScreenshotGallery } from "@/components/ui/ScreenshotGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";

type View = "overview" | "features" | "truthguard" | "stack";

const VIEWS: { id: View; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "truthguard", label: "TruthGuard" },
  { id: "stack", label: "Tech Stack & Scope" },
];

export function BusinessBuddySection() {
  const project = BUSINESS_BUDDY_PROJECT;
  const [view, setView] = useState<View>("overview");

  return (
    <section id="businessbuddy" aria-label="BusinessBuddy project" className="scroll-mt-20 border-b border-border-subtle/80 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              index="03"
              label="Featured Projects / 02"
              title={project.name}
              description={project.tagline}
            />
            <div className="mb-10 shrink-0">
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-accent/60 hover:text-accent">
                <Github className="h-4 w-4" aria-hidden="true" />
                View on GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-12">
            <ScreenshotGallery screenshots={project.screenshots} projectName={project.name} />
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="border-t border-border-subtle/80 pt-8">
            <div className="flex flex-wrap gap-2 border-b border-border-subtle pb-4" aria-label="BusinessBuddy details">
              {VIEWS.map((item) => (
                <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)} className={`rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${view === item.id ? "bg-accent text-bg-primary" : "bg-bg-surface text-text-secondary hover:bg-bg-elevated hover:text-text-primary"}`}>
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-8">
              {view === "overview" && (
                <div className="grid gap-8 md:grid-cols-3">
                  {[
                    ["Project Purpose", project.introduction],
                    ["Problem Statement", project.problemStatement],
                    ["Solution", project.solution],
                  ].map(([title, description]) => (
                    <div key={title}>
                      <h3 className="font-mono text-xs uppercase tracking-wider text-accent">{title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">{description}</p>
                    </div>
                  ))}
                </div>
              )}
              {view === "features" && (
                <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                  {project.implementedFeatures.map((feature) => (
                    <div key={feature.title} className="border-t border-border-subtle/80 pt-4">
                      <h3 className="flex items-center gap-2 text-sm font-semibold text-text-primary sm:text-base">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{feature.description}</p>
                    </div>
                  ))}
                </div>
              )}
              {view === "truthguard" && (
                <div>
                  <p className="mb-6 max-w-2xl text-sm leading-relaxed text-text-secondary">TruthGuard makes the origin of proposal information visible, so owners can distinguish facts from assumptions and review missing information before relying on a proposal.</p>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {project.truthGuard.map((item) => (
                      <div key={item.label} className="border border-border-subtle/80 bg-bg-surface p-4">
                        <h3 className="text-sm font-semibold text-accent">{item.label}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.description}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-text-muted">TruthGuard does not independently verify external sources or guarantee zero AI hallucinations.</p>
                </div>
              )}
              {view === "stack" && (
                <div className="grid gap-10 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent">Technologies Used in BusinessBuddy</h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => <span key={tech} className="rounded border border-border-subtle bg-bg-surface px-3 py-1.5 font-mono text-xs text-text-secondary">{tech}</span>)}
                    </div>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">Current Scope & Limitations</h3>
                    <p className="mt-4 border-l border-border-subtle pl-4 text-sm leading-relaxed text-text-secondary">{project.limitations}</p>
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

