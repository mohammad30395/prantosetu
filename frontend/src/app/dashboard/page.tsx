import type { Metadata } from "next";
import Link from "next/link";
import { LandingIcon } from "@/components/landing/landing-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PrototypeBadge } from "@/components/ui/prototype-badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { InventoryBreakdown } from "@/components/operations/inventory-breakdown";
import { OperationsShell } from "@/components/operations/operations-shell";
import { demoPassport } from "@/data/demo-assets";
import { demoBorrowers } from "@/data/demo-microcredit";
import { combinedPlan, demoBudget, demoInventory, demoVillages, newInstallationsPlan } from "@/data/demo-scenario";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "NGO Operations Dashboard | PrantoSetu",
  description: "The PrantoSetu Round 1 workspace previews resource allocation, community assets, and responsible microcredit through fictional examples.",
};

const title = "From Resources to Resilient Communities.";
const description = "Explore community needs, asset management, and responsible microcredit through an integrated NGO development workflow.";

const modules = [
  { title: "Resource Allocation", copy: "Review community needs, compare interventions, and plan within budget.", icon: "pin", href: "/planner/", art: "resources" },
  { title: "Asset Management", copy: "Open asset passports and review condition, inspections, and maintenance.", icon: "layers", href: "/assets/", art: "assets" },
  { title: "Responsible Microcredit", copy: "Explore fictional borrower profiles, loans, and repayment records.", icon: "coins", href: "/microcredit/", art: "microcredit" },
] as const;

const metrics = [
  { label: "Villages in scope", value: demoInventory.villages, icon: "people" },
  { label: "Households in scope", value: demoInventory.households, icon: "pin" },
  { label: "Existing water points", value: demoInventory.total, icon: "water" },
  { label: "Asset functionality", value: demoInventory.functionalShare, icon: "chart" },
  { label: "Illustrative budget", value: demoBudget, icon: "coins" },
] as const;

const interventions = [
  { title: `Inspect ${demoPassport.id}`, copy: `Village ${demoPassport.village} · assess the reported outage and repairability.`, href: demoPassport.passportPath },
  { title: "Compare intervention options", copy: "Review the example repair and installation plans against the budget.", href: "/planner/" },
  { title: "Verify service after work", copy: "Check availability and water quality before recording restoration.", href: "/maintenance/#restoration-title" },
] as const;

const loanStatuses = ["on-track", "overdue", "repaid", "pending-approval"] as const;
const loans = demoBorrowers.flatMap(({ loans }) => loans);

function DashboardHero() {
  return (
    <section className="dashboard-hero" data-surface="dark" aria-labelledby="dashboard-title">
      <div className="dashboard-hero-copy">
        <div className="dashboard-actions">
          <p className="dashboard-kicker"><LandingIcon name="leaf" /> Operations Story Dashboard</p>
          <PrototypeBadge />
        </div>
        <h1 className="type-h1" id="dashboard-title">From Resources to <span>Resilient Communities.</span></h1>
        <p className="type-body">{description}</p>
        <div className="dashboard-actions">
          <Button as="a" href="/planner/">Plan an intervention</Button>
          <Button as="a" href="/impact/" variant="outline">View impact report</Button>
        </div>
      </div>
      <figure className="dashboard-village">
        {/* Reuse the homepage's static poster without loading WebGL here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/illustrations/community-ecosystem-poster.webp" alt="Illustrated village with a tube well, solar panels, a tailoring workshop, and a shop" width="1200" height="960" fetchPriority="high" />
        <figcaption>Fictional village · AI-assisted illustration</figcaption>
        <ul className="dashboard-scene-links" role="list">
          {modules.map(({ title, icon, href }) => (
            <li key={href}><Link href={href} prefetch={false}><LandingIcon name={icon} />{title}</Link></li>
          ))}
        </ul>
      </figure>
    </section>
  );
}

export default function Dashboard() {
  return (
    <OperationsShell
      current="/dashboard"
      title={title}
      description={description}
      intro={<DashboardHero />}
      sectionNavigation={
        <nav className="operations-section-nav" aria-label="Dashboard sections">
          <ul role="list">
            <li><a href="#operations-main"><LandingIcon name="layers" /> Overview</a></li>
            <li><a href="#water-points"><LandingIcon name="water" /> Water points</a></li>
            <li><a href="#village-inventory"><LandingIcon name="people" /> Villages</a></li>
            <li><a href="#planning"><LandingIcon name="clipboard" /> Planning</a></li>
          </ul>
        </nav>
      }
    >
      <section aria-label="Three programme modules">
        <ul className="dashboard-modules" role="list">
          {modules.map(({ title, copy, icon, href, art }) => (
            <li key={href}>
              <Link className="dashboard-module" href={href} prefetch={false} data-art={art}>
                <div className="dashboard-module-content">
                  <span className="dashboard-icon"><LandingIcon name={icon} /></span>
                  <div><h2>{title}</h2><p>{copy}</p></div>
                </div>
                <span className="dashboard-module-art" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="water-points" className="dashboard-panel dashboard-overview" aria-labelledby="water-points-title" tabIndex={-1}>
        <div className="dashboard-panel-title">
          <LandingIcon name="layers" />
          <div><h2 id="water-points-title">Operations at a Glance</h2><p>Illustrative water programme</p></div>
        </div>
        <dl className="dashboard-metrics">
          {metrics.map(({ label, value, icon }) => (
            <div key={label}>
              <LandingIcon name={icon} />
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="dashboard-panel-grid">
        <section className="dashboard-panel" aria-labelledby="timeline-title">
          <div className="dashboard-panel-title">
            <LandingIcon name="clipboard" />
            <h2 id="timeline-title">Intervention Timeline</h2>
          </div>
          <p>Example workflow for the fictional water programme.</p>
          <ol className="dashboard-timeline" role="list">
            {interventions.map(({ title, copy, href }) => (
              <li key={href}><Link href={href} prefetch={false}>{title}</Link><p>{copy}</p></li>
            ))}
          </ol>
        </section>

        <div className="dashboard-panel-stack">
          <section className="dashboard-panel" aria-labelledby="visits-title">
            <div className="dashboard-panel-title"><LandingIcon name="pin" /><h2 id="visits-title">Upcoming Field Visit Preview</h2></div>
            <p><strong>Village {demoPassport.village} · {demoPassport.id}</strong></p>
            <p>The fictional record calls for an inspection. A visit date would be set after triage.</p>
            <div className="dashboard-actions">
              <StatusBadge status={demoPassport.inspection} />
              <p>Water quality <strong>{demoPassport.waterQuality}</strong></p>
            </div>
            <Link className="dashboard-text-link" href={demoPassport.passportPath} prefetch={false}>View WP-003 Passport</Link>
          </section>

          <section className="dashboard-panel" aria-labelledby="borrowers-title">
            <div className="dashboard-panel-title"><LandingIcon name="coins" /><h2 id="borrowers-title">Borrower Overview</h2></div>
            <p><strong>{demoBorrowers.length} fictional borrower profiles</strong> · {loans.length} loan records</p>
            <dl className="dashboard-loan-status">
              {loanStatuses.map((status) => (
                <div key={status}>
                  <dt><StatusBadge status={status} /></dt>
                  <dd>{loans.filter((loan) => loan.status === status).length}</dd>
                </div>
              ))}
            </dl>
            <Link className="dashboard-text-link" href="/microcredit/" prefetch={false}>Open borrower directory</Link>
          </section>
        </div>

        <section className="dashboard-panel" id="planning" aria-labelledby="impact-tracking-title" tabIndex={-1}>
          <div className="dashboard-panel-title"><LandingIcon name="chart" /><h2 id="impact-tracking-title">Impact Tracking</h2></div>
          <h3>Water-point condition</h3>
          <InventoryBreakdown />
          <p>Asset functionality describes condition. A field assessment would verify safe water access.</p>
          <h3>Budget use by preset scenario</h3>
          <dl className="dashboard-scenarios">
            {[newInstallationsPlan, combinedPlan].map(({ title, cost, costWidth, added }) => (
              <div key={title}>
                <dt>{title}</dt><dd>{cost} · {added} additional functional points</dd>
                <dd aria-hidden="true" className="dashboard-scenario-track"><span style={{ width: costWidth }} /></dd>
              </div>
            ))}
          </dl>
          <p>Combined plan budget remaining: <strong>{combinedPlan.remaining}</strong></p>
          <div className="dashboard-actions">
            <Link className="dashboard-text-link" href="/#case-study" prefetch={false}>Compare the Example Plans</Link>
            <Link className="dashboard-text-link" href="/impact/" prefetch={false}>View SDG indicators</Link>
          </div>
        </section>
      </div>

      <section id="village-inventory" className="operations-section" aria-labelledby="village-inventory-title" tabIndex={-1}>
        <h2 id="village-inventory-title" className="type-h2">Water points by village</h2>
        <Card className="operations-card">
          <p className="type-body-sm text-tone-secondary">Fictional inventory. Bars share a ten-water-point scale.</p>
          <ul className="operations-villages" role="list">
            {demoVillages.map(({ name, households, functional, broken }) => (
              <li key={name}>
                <p className="operations-village"><strong>Village {name}</strong><span>{households} households in scope</span></p>
                <div className="operations-bar" aria-hidden="true">
                  <span className="operations-bar-functional" style={{ width: `${functional * 10}%` }} />
                  <span className="operations-bar-broken" style={{ width: `${broken * 10}%` }} />
                </div>
                <p className="operations-village-status">{functional} functional · {broken} broken</p>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </OperationsShell>
  );
}
