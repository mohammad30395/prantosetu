import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/branding/brand-logo";
import { LandingIcon } from "@/components/landing/landing-icon";
import { PrototypeBadge } from "@/components/ui/prototype-badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import "./operations.css";

const routes = [
  { href: "/dashboard", label: "Dashboard", icon: "layers" },
  { href: "/communities", label: "Communities", icon: "people" },
  { href: "/assets", label: "Asset Registry", icon: "water" },
  { href: "/planner", label: "Planner", icon: "clipboard" },
  { href: "/maintenance", label: "Maintenance", icon: "wrench" },
  { href: "/impact", label: "Impact Report", icon: "chart" },
  { href: "/microcredit", label: "Microcredit", icon: "coins" },
] as const;

type OperationsShellProps = {
  current: (typeof routes)[number]["href"];
  isSubpage?: boolean;
  title: string;
  description: string;
  intro?: ReactNode;
  sectionNavigation?: ReactNode;
  children: ReactNode;
};

export function OperationsShell({ current, isSubpage, title, description, intro, sectionNavigation, children }: OperationsShellProps) {
  const pageNavigation = (
    <nav aria-label="Operations pages">
      <ul className="operations-page-links" role="list">
        {routes.map(({ href, label, icon }) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              aria-current={current === href && !isSubpage ? "page" : undefined}
              data-parent-page={current === href && isSubpage ? "" : undefined}
            >
              <LandingIcon name={icon} /> {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <div className={current === "/dashboard" ? "operations operations-dashboard" : "operations"}>
      <a className="operations-skip" href="#operations-main">Skip to {current === "/dashboard" ? "dashboard" : "content"}</a>
      <header className="operations-header bg-tone-canvas text-tone-primary" data-surface="dark">
        <Link href="/" prefetch={false} aria-label="PrantoSetu home">
          <BrandLogo variant="dark" size="md" decorative />
        </Link>
        <div className="operations-header-actions">
          <Link className="operations-return" href="/" prefetch={false}>Project homepage</Link>
          <ThemeToggle />
        </div>
      </header>

      <div className="operations-shell">
        <aside className="operations-nav">
          <div className="operations-nav-inner">
            <div className="operations-nav-wide">{pageNavigation}</div>
            <details className="operations-nav-compact">
              <summary><LandingIcon name="menu" /> Workspace navigation</summary>
              {pageNavigation}
            </details>
            {sectionNavigation}
          </div>
        </aside>

        <main id="operations-main" className="operations-main" tabIndex={-1}>
          {intro ?? <div className="operations-intro">
            <PrototypeBadge />
            <h1 className="type-h1">{title}</h1>
            <p className="type-body text-tone-secondary">{description}</p>
          </div>}
          {children}
        </main>
      </div>
    </div>
  );
}
