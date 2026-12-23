import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  const { email, githubUrl, githubHandle, linkedinUrl } = PERSONAL_INFO.contact;

  return (
    <section id="contact" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                index="06"
                label="Contact"
                title="Get in Touch"
                description="Feel free to reach out via email or connect on GitHub and LinkedIn."
              />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={60}>
              <div className="divide-y divide-border-subtle/80 border-y border-border-subtle/80">
                {/* Email row */}
                <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                      <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Email</span>
                    </div>
                    <a
                      href={`mailto:${email}`}
                      className="mt-1.5 block break-words text-sm font-medium text-text-primary transition-colors hover:text-accent sm:text-base"
                    >
                      {email}
                    </a>
                  </div>
                  <div className="shrink-0">
                    <CopyEmailButton email={email} />
                  </div>
                </div>

                {/* GitHub row */}
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors hover:bg-bg-surface/40 sm:px-2"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                      <Github className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>GitHub</span>
                    </div>
                    <span className="mt-1.5 block text-sm font-medium text-text-primary transition-colors group-hover:text-accent sm:text-base">
                      @{githubHandle}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                {/* LinkedIn row */}
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors hover:bg-bg-surface/40 sm:px-2"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                      <Linkedin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </div>
                    <span className="mt-1.5 block text-sm font-medium text-text-primary transition-colors group-hover:text-accent sm:text-base">
                      Adwaith Reddy Goguri
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
