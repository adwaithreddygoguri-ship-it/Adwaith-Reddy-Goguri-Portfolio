import { EDUCATION_HISTORY, PERSONAL_INFO } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutEducationSection() {
  return (
    <section
      id="about"
      className="border-b border-border-subtle/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Authentic introduction */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                index="01"
                label="About & Education"
                title="Background & Academic Path"
              />
              <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                {PERSONAL_INFO.summary}
              </p>
              <div className="mt-6 border-l-2 border-accent/60 pl-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Current Focus
                </p>
                <p className="mt-1 text-sm leading-relaxed text-text-primary">
                  Strengthening core fundamentals in Python and C while learning
                  how AI tools and agents support software development.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right column: Complete 3-stage vertical timeline */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-text-muted">
                Education Timeline
              </h3>

              <ol className="relative space-y-8 border-l border-border-subtle pl-7">
                {EDUCATION_HISTORY.map((item) => {
                  const isCurrent = item.status === "Current";
                  return (
                    <li key={item.id} className="relative">
                      {/* Timeline node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[33px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border ${
                          isCurrent
                            ? "border-accent bg-accent/20"
                            : "border-border-hover bg-bg-primary"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isCurrent ? "bg-accent" : "bg-text-muted"
                          }`}
                        />
                      </span>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-text-muted">
                          {item.stage}
                        </span>
                        <span className="text-border-hover" aria-hidden="true">
                          ·
                        </span>
                        <span
                          className={`font-mono text-xs ${
                            isCurrent ? "text-accent" : "text-text-muted"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h4 className="mt-1.5 text-lg font-semibold text-text-primary">
                        {item.degree}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-text-secondary">
                        {item.institution}
                      </p>
                      <p className="mt-1.5 text-sm text-text-muted">
                        {item.details}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
