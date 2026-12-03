import type { Metadata } from "next";
import { LandingIcon } from "@/components/landing/landing-icon";
import { OperationsShell } from "@/components/operations/operations-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconContainer } from "@/components/ui/icon-container";
import { StatusBadge } from "@/components/ui/status-badge";
import { demoPassport } from "@/data/demo-assets";
import "@/components/operations/community-assets.css";

export const metadata: Metadata = {
  title: "WP-003 Digital Asset Passport | PrantoSetu",
  description: "The fictional WP-003 community tube well passport for the PrantoSetu Round 1 prototype.",
};

const demoTimeline = [
  { dateTime: "2026-11-24", date: "24 Nov 2026", title: "Inspection marked as required", detail: "The sample record flags WP-003 for a field visit after the reported service interruption." },
  { dateTime: "2026-11-18", date: "18 Nov 2026", title: "Service interruption reported", detail: "The fictional report describes a pump handle that moves without delivering water." },
  { dateTime: "2026-08-11", date: "11 Aug 2026", title: "Routine maintenance logged", detail: "The sample record notes a lever adjustment. It contains no water-quality result." },
];

export default function AssetPassport() {
  return (
    <OperationsShell
      current="/assets"
      isSubpage
      title="Digital Asset Passport"
      description={`Fictional water-point record ${demoPassport.id} in Village ${demoPassport.village}.`}
    >
      <div className="passport-overview">
        <Card className="operations-card">
          <figure className="passport-figure">
            <svg viewBox="0 0 360 190" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="tube-well-sky" x2="0" y2="1" gradientUnits="objectBoundingBox">
                  <stop stopColor="#eaf5ea" /><stop offset="1" stopColor="#cfe8d7" />
                </linearGradient>
              </defs>
              <rect width="360" height="190" fill="url(#tube-well-sky)" />
              <circle cx="270" cy="48" r="27" fill="#f8f4d2" />
              <path d="M0 120q63-47 128-17 77 31 232-11v98H0z" fill="#a5cdb4" />
              <path d="M0 150q74-37 149-22 76 22 211 4v58H0z" fill="#80b79e" />
              <path d="M0 175q97-16 160-11t200-1v27H0z" fill="#63a38e" />
              <ellipse cx="172" cy="152" rx="64" ry="16" fill="#478e79" />
              <path d="M128 140h88v11c-17 15-70 15-88 0z" fill="#e6dfc7" />
              <ellipse cx="172" cy="140" rx="44" ry="10" fill="#f9f5e5" />
              <path d="M161 79h22v64h-22z" fill="#24695c" />
              <path d="M163 82h7v57h-7z" fill="#4f9a83" />
              <path d="M162 87h-20a9 9 0 0 0-9 9v9h10v-9h22z" fill="#23584f" />
              <rect x="156" y="72" width="31" height="12" rx="4" fill="#1c534c" />
              <path d="M171 74l23-23 41 26" fill="none" stroke="#123d39" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M234 77l10 7" stroke="#3c7567" strokeWidth="9" strokeLinecap="round" />
            </svg>
            <figcaption className="type-caption text-tone-secondary">AI-generated illustration of a community tube well.</figcaption>
          </figure>
        </Card>

        <Card className="operations-card">
          <h2 className="type-h2">{demoPassport.id} condition summary</h2>
          <dl className="operations-detail">
            <div><dt>Asset type</dt><dd>{demoPassport.type}</dd></div>
            <div><dt>Location</dt><dd>Village {demoPassport.village}</dd></div>
            <div><dt>Condition</dt><dd><StatusBadge status={demoPassport.condition} /></dd></div>
            <div><dt>Inspection</dt><dd><StatusBadge status={demoPassport.inspection} /></dd></div>
            <div><dt>Water quality</dt><dd><StatusBadge status={demoPassport.waterQuality} /></dd></div>
          </dl>
        </Card>
      </div>

      <div className="passport-support">
        <Card className="operations-card">
          <h2 className="type-h2">Illustrative inspection and maintenance timeline</h2>
          <ol className="passport-timeline" role="list">
            {demoTimeline.map(({ dateTime, date, title, detail }) => (
              <li key={dateTime}>
                <time dateTime={dateTime} className="type-caption">{date}</time>
                <h3>{title}</h3>
                <p className="type-body-sm text-tone-secondary">{detail}</p>
              </li>
            ))}
          </ol>
        </Card>

        <div className="passport-side">
          <Card className="operations-card passport-next">
            <IconContainer><LandingIcon name="clipboard" /></IconContainer>
            <h2 className="type-h2">Proposed next action</h2>
            <p className="type-body-sm text-tone-secondary">
              Arrange a field inspection and water-quality testing. Field staff would assess repairability, safety, and capacity
              before choosing an intervention and verify service before recording restoration.
            </p>
          </Card>

          <Card className="operations-card passport-qr">
            <svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
              <rect width="60" height="60" rx="8" fill="#e2f4e9" />
              <path d="M9 9h16v16H9zm26 0h16v16H35zM9 35h16v16H9z" fill="none" stroke="#09654f" strokeWidth="3" />
              <path d="M14 14h6v6h-6zm26 0h6v6h-6zM14 40h6v6h-6zm20 0h7v7h-7zm12-9h5v5h-5zm0 17h5v5h-5z" fill="#09654f" />
            </svg>
            <div>
              <h2 className="type-h3">QR visual placeholder</h2>
              <p className="type-caption text-tone-secondary">AI-generated mock symbol. Scanning is unavailable in this preview.</p>
            </div>
          </Card>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button as="a" href="/assets/" variant="outline">Back to Asset Registry</Button>
        <Button as="a" href="/maintenance/">View Inspection Queue</Button>
      </div>
    </OperationsShell>
  );
}
