import type { DemoVillageName } from "@/data/demo-scenario";

type DemoTransaction = {
  id: string;
  date: string;
  type: "Disbursement" | "Repayment";
  amount: number;
};

type LoanDetails = { id: string; purpose: string; principal: number };

type DemoLoan = LoanDetails & (
  | { status: "pending-approval" }
  | {
    status: "on-track" | "overdue" | "repaid";
    outstandingPrincipal: number;
    installment?: { dueDate: string; amount: number };
    transactions: readonly DemoTransaction[];
  }
);

export type DemoBorrower = {
  id: string;
  name: string;
  village: DemoVillageName;
  loans: readonly [DemoLoan, ...DemoLoan[]];
};

export const microcreditSnapshotDate = "2026-12-03";

export const demoBorrowers: readonly DemoBorrower[] = [
  {
    id: "MC-001",
    name: "Amina Rahman",
    village: "A",
    loans: [
      {
        id: "LN-001",
        purpose: "Sewing equipment",
        principal: 20_000,
        status: "on-track",
        outstandingPrincipal: 15_000,
        installment: { dueDate: "2026-12-08", amount: 5_000 },
        transactions: [
          { id: "TX-001", date: "2026-11-10", type: "Disbursement", amount: 20_000 },
          { id: "TX-002", date: "2026-11-24", type: "Repayment", amount: 5_000 },
        ],
      },
      {
        id: "LN-004",
        purpose: "Tailoring supplies",
        principal: 10_000,
        status: "repaid",
        outstandingPrincipal: 0,
        transactions: [
          { id: "TX-005", date: "2026-10-01", type: "Disbursement", amount: 10_000 },
          { id: "TX-006", date: "2026-10-29", type: "Repayment", amount: 10_000 },
        ],
      },
    ],
  },
  {
    id: "MC-002",
    name: "Salma Akter",
    village: "C",
    loans: [
      {
        id: "LN-002",
        purpose: "Poultry supplies",
        principal: 15_000,
        status: "overdue",
        outstandingPrincipal: 12_000,
        installment: { dueDate: "2026-12-01", amount: 3_000 },
        transactions: [
          { id: "TX-003", date: "2026-11-04", type: "Disbursement", amount: 15_000 },
          { id: "TX-004", date: "2026-11-18", type: "Repayment", amount: 3_000 },
        ],
      },
    ],
  },
  {
    id: "MC-003",
    name: "Jamal Uddin",
    village: "E",
    loans: [
      {
        id: "LN-003",
        purpose: "Vegetable vending supplies",
        principal: 12_000,
        status: "pending-approval",
      },
    ],
  },
];

const taka = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 });
const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

export function formatMicrocreditAmount(amount: number) {
  return taka.format(amount);
}

export function formatMicrocreditDate(value: string) {
  return date.format(new Date(value));
}
