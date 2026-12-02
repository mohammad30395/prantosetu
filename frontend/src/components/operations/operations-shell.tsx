import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/branding/brand-logo";
import { LandingIcon } from "@/components/landing/landing-icon";
import { PrototypeBadge } from "@/components/ui/prototype-badge";
import "./operations.css";

const routes = [
  { href: "/dashboard", label: "Dashboard", icon: "layers" },
  { href: "/communities", label: "Communities", icon: "people" },
  { href: "/assets", label: "Asset Registry", icon: "water" },
] as const;

type OperationsShellProps = {
  current: (typeof routes)[number]["href"] | "/assets/demo-003";
  title: string;
  description: string;
  sectionNavigation?: ReactNode;
  children: ReactNode;
};

export function OperationsShell({ current, title, description, sectionNavigation, children }: OperationsShellProps) {
  return (
    <div className="operations">
      <a className="operations-skip" href="#operations-main">Skip to {current === "/dashboard" ? "dashboard" : "content"}</a>
      <header className="operations-header bg-tone-canvas text-tone-primary" data-surface="dark">
        <Link href="/" prefetch={false} aria-label="Aid360 AI home">
          <BrandLogo variant="dark" size="md" decorative />
        </Link>
        <Link className="operations-return" href="/" prefetch={false}>Project homepage</Link>
      </header>

      <div className="operations-shell">
        <aside className="operations-nav">
          <div className="operations-nav-inner">
            <nav aria-label="Operations pages">
              <ul className="operations-page-links" role="list">
                {routes.map(({ href, label, icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      prefetch={false}
                      aria-current={current === href ? "page" : undefined}
                      data-parent-page={href === "/assets" && current === "/assets/demo-003" ? "" : undefined}
                    >
                      <LandingIcon name={icon} /> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {sectionNavigation}
            <ul className="operations-planned type-caption" aria-label="Planned prototype pages" role="list">
              <li>Allocation Planner <span>Planned</span></li>
              <li>Maintenance &amp; Impact <span>Planned</span></li>
            </ul>
          </div>
        </aside>

        <main id="operations-main" className="operations-main" tabIndex={-1}>
          <div className="operations-intro">
            <PrototypeBadge />
            <h1 className="type-h1">{title}</h1>
            <p className="type-body text-tone-secondary">{description}</p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
