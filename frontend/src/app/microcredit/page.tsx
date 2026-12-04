import type { Metadata } from "next";
import { LandingIcon } from "@/components/landing/landing-icon";
import { OperationsShell } from "@/components/operations/operations-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { demoBorrowers, formatMicrocreditDate, microcreditSnapshotDate } from "@/data/demo-microcredit";
import { BorrowerDirectory } from "./borrower-directory";
import "./microcredit.css";

export const metadata: Metadata = {
  title: "Microcredit | PrantoSetu",
  description: "A fictional borrower directory, loan portfolio, and repayment ledger for the PrantoSetu prototype.",
};

const demoLoans = demoBorrowers.flatMap(({ loans }) => loans);
const openLoanCount = demoLoans.filter(({ status }) => status === "on-track" || status === "overdue").length;
const overdueCount = demoLoans.filter(({ status }) => status === "overdue").length;

export default function Microcredit() {
  return (
    <OperationsShell
      current="/microcredit"
      title="Microcredit"
      description="Preview responsible microcredit programme support with a fictional portfolio. Find borrowers by ID and review sample loan applications, disbursements, and repayments."
    >
      <section className="operations-section" aria-labelledby="portfolio-title">
        <h2 id="portfolio-title" className="type-h2">Portfolio overview</h2>
        <p className="type-body-sm text-tone-secondary">
          Demo snapshot as of <time dateTime={microcreditSnapshotDate}>{formatMicrocreditDate(microcreditSnapshotDate)}</time>.
        </p>
        <div className="operations-metrics microcredit-metrics">
          <MetricCard label="Borrowers" value={String(demoBorrowers.length)} icon={<LandingIcon name="people" />} />
          <MetricCard label="Open loans" value={String(openLoanCount)} icon={<LandingIcon name="coins" />} />
          <MetricCard label="Loans with overdue installments" value={String(overdueCount)} icon={<LandingIcon name="clipboard" />} />
        </div>
      </section>

      <section className="operations-section" aria-labelledby="borrowers-title">
        <h2 id="borrowers-title" className="type-h2">Borrower directory</h2>
        <BorrowerDirectory borrowers={demoBorrowers.map(({ id, name, village, loans }) => ({ id, name, village, status: loans[0].status }))} />
      </section>
    </OperationsShell>
  );
}
