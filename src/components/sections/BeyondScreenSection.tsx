import { Gamepad2, Trophy, Tv } from "lucide-react";
import { HOBBIES } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const HOBBY_ICONS = {
  gaming: Gamepad2,
  "watching-football": Tv,
  "playing-football": Trophy,
};

export function BeyondScreenSection() {
  return (
    <section
      id="beyond"
      className="border-b border-border-subtle/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            label="Interests"
            title="Beyond the Screen"
            description="What I enjoy outside of classes and software."
          />
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-3">
          {HOBBIES.map((hobby, idx) => {
            const Icon = HOBBY_ICONS[hobby.id];
            return (
              <Reveal key={hobby.id} delayMs={idx * 70}>
                <div className="border-t border-border-subtle pt-5 transition-colors duration-150 hover:border-accent/60">
                  <div className="flex items-center gap-2.5 text-text-primary">
                    <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    <h3 className="text-base font-semibold">{hobby.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {hobby.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
