import type { DemoVillageName } from "@/data/demo-scenario";

type DemoAsset = {
  id: string;
  type: "Community tube well";
  village: DemoVillageName;
  condition: "functional" | "broken";
  inspection: "inspection-required" | "unverified";
  passportPath?: string;
};

export const demoPassport = {
  id: "WP-003",
  type: "Community tube well",
  village: "C",
  condition: "broken",
  inspection: "inspection-required",
  waterQuality: "unverified",
  passportPath: "/assets/demo-003/",
} as const satisfies DemoAsset & { waterQuality: "unverified" };

export const demoAssets: readonly DemoAsset[] = [
  { id: "WP-001", type: "Community tube well", village: "A", condition: "functional", inspection: "unverified" },
  { id: "WP-002", type: "Community tube well", village: "B", condition: "functional", inspection: "unverified" },
  demoPassport,
  { id: "WP-004", type: "Community tube well", village: "D", condition: "functional", inspection: "unverified" },
  { id: "WP-005", type: "Community tube well", village: "E", condition: "functional", inspection: "unverified" },
];
