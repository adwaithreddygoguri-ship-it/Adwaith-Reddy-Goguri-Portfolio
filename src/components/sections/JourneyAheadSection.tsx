import { JOURNEY_GOALS } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function JourneyAheadSection() {
  return (
    <section
      id="journey"
      className="border-b border-border-subtle/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading
                index="04"
                label="Career Goals"
                title="My Journey Ahead"
                description="Where I am directing my study and engineering effort as I grow toward becoming an AI Engineer."
              />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delayMs={60}>
              <ol className="divide-y divide-border-subtle/80 border-y border-border-subtle/80">
                {JOURNEY_GOALS.map((goal) => (
                  <li
                    key={goal.index}
                    className="group grid gap-2 py-5 transition-colors duration-150 hover:bg-bg-surface/40 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-3"
                  >
                    <span className="font-mono text-xs text-accent sm:col-span-1">
                      {goal.index}
                    </span>
                    <h3 className="text-sm font-semibold text-text-primary transition-colors group-hover:text-accent sm:col-span-5 sm:text-base">
                      {goal.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary sm:col-span-6">
                      {goal.description}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
