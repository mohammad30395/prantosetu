export const storyStages = [
  {
    title: "Identify Community Needs",
    description: "Understand essential service and livelihood needs.",
  },
  {
    title: "Allocate Resources Equitably",
    description: "Illustrate coordinated support for community needs.",
  },
  {
    title: "Manage and Maintain Community Assets",
    description: "Support reliable essential infrastructure.",
  },
  {
    title: "Support Sustainable Livelihoods",
    description: "Illustrate responsible microcredit programme support.",
  },
  {
    title: "Empower Communities",
    description: "Proposed contributions toward SDG Target 1.4.",
  },
] as const;

export const stageSeconds = 4;
export const storyDuration = storyStages.length * stageSeconds;

export const moduleAnchors = ["ResourceAllocationAnchor", "SolarAssetAnchor", "MicroenterpriseAnchor"] as const;

export const storySummary = "Identify needs, share resources fairly, maintain assets, and support livelihoods with microcredit. Intended contributions toward SDG Target 1.4.";
