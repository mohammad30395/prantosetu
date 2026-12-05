import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/branding/brand-logo";
import { LandingIcon } from "@/components/landing/landing-icon";
import { PrototypeBadge } from "@/components/ui/prototype-badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { WorkspaceNavigation } from "./workspace-navigation";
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
              aria-label={label}
              title={label}
              aria-current={current === href ? (isSubpage ? "location" : "page") : undefined}
            >
              <LandingIcon name={icon} />
              <span className="operations-nav-label">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <WorkspaceNavigation
      dashboard={current === "/dashboard"}
      logo={
        <Link href="/" prefetch={false} aria-label="PrantoSetu home">
          <BrandLogo variant="dark" size="md" decorative />
        </Link>
      }
      headerActions={
        <div className="operations-header-actions">
          <Link className="operations-return" href="/" prefetch={false}>Project homepage</Link>
          <ThemeToggle />
        </div>
      }
      navigation={<>{pageNavigation}{sectionNavigation}</>}
    >
      <main id="operations-main" className="operations-main" tabIndex={-1}>
        {intro ?? <div className="operations-intro">
          <PrototypeBadge />
          <h1 className="type-h1">{title}</h1>
          <p className="type-body text-tone-secondary">{description}</p>
        </div>}
        {children}
      </main>
    </WorkspaceNavigation>
  );
}
