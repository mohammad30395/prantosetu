export const demoVillages = [
  { name: "A", households: 100, total: 10, functional: 9, broken: 1 },
  { name: "B", households: 200, total: 2, functional: 2, broken: 0 },
  { name: "C", households: 150, total: 10, functional: 2, broken: 8 },
  { name: "D", households: 250, total: 3, functional: 3, broken: 0 },
  { name: "E", households: 100, total: 8, functional: 8, broken: 0 },
] as const;

export type DemoVillageName = (typeof demoVillages)[number]["name"];

export const demoInventory = {
  villages: 5,
  households: 800,
  total: 33,
  functional: 24,
  broken: 9,
  functionalShare: "72.7%",
  brokenShare: "27.3%",
};

export const newInstallationsPlan = {
  title: "New installations only",
  cost: "BDT 500,000",
  costWidth: "100%",
  added: 10,
  addedWidth: "71.4%",
  installations: 10,
  repairs: 0,
  functionalAfter: 34,
  remaining: "BDT 0",
};

export const combinedPlan = {
  title: "Illustrative combined plan",
  cost: "BDT 380,000",
  costWidth: "76%",
  added: 14,
  addedWidth: "100%",
  installations: 6,
  repairs: 8,
  functionalAfter: 38,
  remaining: "BDT 120,000",
};

export const demoBudget = "BDT 500,000";

export const demoUnitCosts = {
  installation: "BDT 50,000",
  repair: "BDT 10,000",
};

export const demoPlanComparison = {
  costReduction: "24%",
  costDifference: "BDT 120,000",
  additionalPointsIncrease: "40%",
};

export const demoAllocationOptions = [
  { id: "A", label: "New-only plan", figures: newInstallationsPlan },
  { id: "B", label: "Combined plan", figures: combinedPlan },
] as const;
