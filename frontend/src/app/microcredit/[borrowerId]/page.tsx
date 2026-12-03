import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OperationsShell } from "@/components/operations/operations-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { demoBorrowers, formatMicrocreditAmount, formatMicrocreditDate } from "@/data/demo-microcredit";
import "../microcredit.css";

type BorrowerPageProps = { params: Promise<{ borrowerId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return demoBorrowers.map(({ id }) => ({ borrowerId: id }));
}

export async function generateMetadata({ params }: BorrowerPageProps): Promise<Metadata> {
  const { borrowerId } = await params;
  return {
    title: `${borrowerId} Borrower Profile | PrantoSetu`,
    description: "Fictional microcredit loan and transaction history for an PrantoSetu sample borrower.",
  };
}

export default async function BorrowerProfile({ params }: BorrowerPageProps) {
  const { borrowerId } = await params;
  const borrower = demoBorrowers.find(({ id }) => id === borrowerId);
  if (!borrower) notFound();

  return (
    <OperationsShell
      current="/microcredit"
      isSubpage
      title={borrower.name}
      description={`Fictional borrower · ${borrower.id} · Village ${borrower.village}`}
    >
      <section className="operations-section" aria-labelledby="loans-title">
        <div className="microcredit-section-head">
          <h2 id="loans-title" className="type-h2">Loans and transactions</h2>
          <Button as="a" href="/microcredit/" variant="outline" size="sm">Back to borrower directory</Button>
        </div>
        {borrower.loans.map((loan) => (
          <Card as="article" key={loan.id} className="operations-card">
            <div className="microcredit-section-head">
              <h3 className="type-h3">{loan.id} · {loan.purpose}</h3>
              <StatusBadge status={loan.status} />
            </div>
            <dl className="operations-detail">
              <div>
                <dt>{loan.status === "pending-approval" ? "Requested principal" : "Disbursed principal"}</dt>
                <dd>{formatMicrocreditAmount(loan.principal)}</dd>
              </div>
              {loan.status !== "pending-approval" && (
                <>
                  <div><dt>Outstanding principal</dt><dd>{formatMicrocreditAmount(loan.outstandingPrincipal)}</dd></div>
                  {loan.installment && (
                    <div>
                      <dt>{loan.status === "overdue" ? "Missed installment" : "Next installment"}</dt>
                      <dd>
                        {formatMicrocreditAmount(loan.installment.amount)} · <time dateTime={loan.installment.dueDate}>{formatMicrocreditDate(loan.installment.dueDate)}</time>
                      </dd>
                    </div>
                  )}
                </>
              )}
            </dl>
            {loan.status === "pending-approval" ? (
              <p className="type-body-sm text-tone-secondary">Transactions appear after disbursement. This example is awaiting staff review.</p>
            ) : (
              <table className="microcredit-ledger">
                <caption>Transaction history for {loan.id}</caption>
                <thead>
                  <tr><th scope="col">Date and reference</th><th scope="col">Type</th><th scope="col">Amount</th></tr>
                </thead>
                <tbody>
                  {loan.transactions.map(({ id, date, type, amount }) => (
                    <tr key={id}>
                      <td>
                        <time dateTime={date}>{formatMicrocreditDate(date)}</time>
                        <span className="microcredit-reference">{id}</span>
                      </td>
                      <td>{type}</td>
                      <td>{formatMicrocreditAmount(amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>
        ))}
      </section>
    </OperationsShell>
  );
}
