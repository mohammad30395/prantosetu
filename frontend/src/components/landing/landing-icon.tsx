import type { ReactNode } from "react";

const icons = {
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
  leaf: <><path d="M20 4c-6 0-14 2-14 10a4 4 0 0 0 4 4c8 0 10-8 10-14Z" /><path d="M4 20 14 10" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2H3Zm13-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 4 4v2h-3" /></>,
  wrench: <path d="M14 6a4.5 4.5 0 0 1 5.8-3l-2.7 2.7 1.2 2.5 2.5 1.2 2.2-2.2a4.5 4.5 0 0 1-5.8 5.2L8 21.5a2 2 0 0 1-2.8-2.8l9-9A4.5 4.5 0 0 1 14 6ZM3 4l3 1 1 3 4 4M3 4l-1 2 1 2 3 1" />,
  coins: <><ellipse cx="15" cy="6" rx="6" ry="2.5" /><path d="M9 6v3m12-3v4c0 1.4-2.7 2.5-6 2.5M21 10v4c0 1.4-2.7 2.5-6 2.5" /><ellipse cx="8" cy="13" rx="6" ry="2.5" /><path d="M2 13v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4" /></>,
  water: <path d="M12 2.9c-2.5 4.2-6.3 8-6.3 11.8a6.3 6.3 0 0 0 12.6 0c0-3.8-3.8-7.6-6.3-11.8Zm-3.3 12a3.3 3.3 0 0 0 2 3.1" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  moon: <path d="M20.8 14.6A9 9 0 0 1 9.4 3.2a9 9 0 1 0 11.4 11.4Z" />,
  chart: <path d="M4 20V12h3v8m3 0V8h3v12m3 0V4h3v16" />,
  clipboard: <><rect x="5" y="5" width="14" height="16" rx="2" /><path d="M9 3h6v4H9zm0 9h6m-6 4h6" /></>,
  arrow: <path d="M4 12h15m-5-5 5 5-5 5" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
} satisfies Record<string, ReactNode>;

export type LandingIconName = keyof typeof icons;

export function LandingIcon({ name }: { name: LandingIconName }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}
