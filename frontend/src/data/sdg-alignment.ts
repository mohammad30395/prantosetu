export const primarySdg = {
  target: "1.4",
  name: "No Poverty",
  indicator: "1.4.1",
} as const;

export const waterSdg = {
  target: "6.1",
  name: "Clean Water",
  indicator: "6.1.1",
  description: "Safe drinking-water access",
  icon: "water",
} as const;

export const secondarySdgTargets = [
  waterSdg,
  { target: "7.1", description: "Solar energy access", icon: "sun" },
  { target: "8.3", description: "Livelihoods and small enterprises", icon: "chart" },
  { target: "8.10", description: "Financial inclusion through responsible microcredit (indirect)", icon: "coins" },
  { target: "10.2", description: "Social and economic inclusion", icon: "people" },
  { target: "12.5", description: "Repair, reuse and waste prevention", icon: "layers" },
] as const;
