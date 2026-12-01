"use client";

import type { ReactNode } from "react";
import { LandingIcon } from "@/components/landing/landing-icon";

export function MobileNavigation({ children }: { children: ReactNode }) {
  return (
    <details
      className="mobile-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-controls="mobile-landing-navigation">
        <LandingIcon name="menu" />
        Menu
      </summary>
      <nav
        aria-label="Mobile main navigation"
        className="mobile-menu-panel"
        id="mobile-landing-navigation"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a[href]")) {
            event.currentTarget.closest("details")?.removeAttribute("open");
          }
        }}
      >
        {children}
      </nav>
    </details>
  );
}
