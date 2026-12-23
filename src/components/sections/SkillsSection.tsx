import {
  FEATURED_PROJECT,
  PERSONAL_SKILLS,
  PORTFOLIO_BUILD_STACK,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-border-subtle/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            label="Skills & Learning Focus"
            title="Foundations & Interests"
            description="An honest overview of the programming languages I know and the AI-assisted development practices I am actively learning."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {PERSONAL_SKILLS.map((group, idx) => (
            <Reveal
              key={group.id}
              delayMs={idx * 80}
              className={idx === 0 ? "lg:col-span-5" : "lg:col-span-7"}
            >
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs text-text-muted">{group.subtitle}</p>

                <dl className="mt-5 divide-y divide-border-subtle/80 border-y border-border-subtle/80">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="py-4 transition-colors duration-150 hover:bg-bg-surface/40"
                    >
                      <dt className="flex items-center gap-2.5 text-sm font-medium text-text-primary">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item.name}</span>
                      </dt>
                      <dd className="mt-1.5 pl-4 text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Clear separation between personal skills and project/portfolio stacks */}
        <Reveal delayMs={140}>
          <div className="mt-12 grid gap-6 border-t border-border-subtle/80 pt-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                This Portfolio&apos;s Stack (Separate from Personal Skills)
              </p>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {PORTFOLIO_BUILD_STACK.join(" · ")}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                CoverWise Project Stack (Separate from Personal Skills)
              </p>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {FEATURED_PROJECT.techStack.join(" · ")}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
