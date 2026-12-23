import { PERSONAL_INFO, PORTFOLIO_BUILD_STACK } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle/80 bg-bg-primary py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-xs text-text-muted">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
        </p>
        <p className="font-mono text-xs text-text-muted">
          Built with{" "}
          <span className="text-text-secondary">
            {PORTFOLIO_BUILD_STACK.join(" · ")}
          </span>
        </p>
      </div>
    </footer>
  );
}
