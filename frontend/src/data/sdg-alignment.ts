export const primarySdg = {
  target: "1.4",
  name: "No Poverty",
} as const;

export const waterSdg = {
  target: "6.1",
  name: "Clean Water",
  indicator: "6.1.1",
} as const;

export const additionalSdgTargets = [
  { target: "7.1", description: "Affordable, reliable and modern energy access", icon: "sun" },
  { target: "8.3", description: "Productive activities, entrepreneurship and livelihood development", icon: "chart" },
  { target: "8.10", description: "Indirect support for financial access through responsible microfinance", icon: "coins" },
  { target: "10.2", description: "Social and economic inclusion", icon: "people" },
  { target: "12.5", description: "Waste prevention, reduction and reuse through sustainable asset management", icon: "layers" },
] as const;
