"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useRef, useState, useSyncExternalStore } from "react";
import { LandingIcon } from "@/components/landing/landing-icon";
import { sidebarStorageKey } from "./sidebar-preference";

const desktopQuery = "(min-width: 60rem)";
const getServerSnapshot = () => null;

function getMode() {
  if (!window.matchMedia(desktopQuery).matches) return "compact";
  return document.documentElement.dataset.workspaceSidebar === "collapsed"
    ? "desktop-collapsed"
    : "desktop-expanded";
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-workspace-sidebar"] });
  media.addEventListener("change", onChange);
  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

export function WorkspaceNavigation({ dashboard, logo, headerActions, navigation, children }: {
  dashboard: boolean;
  logo: ReactNode;
  headerActions: ReactNode;
  navigation: ReactNode;
  children: ReactNode;
}) {
  const mode = useSyncExternalStore(subscribe, getMode, getServerSnapshot);
  const [compactOpen, setCompactOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const expanded = mode === "compact" ? compactOpen : mode === "desktop-expanded";

  function toggleNavigation() {
    if (mode === "compact") {
      setCompactOpen(!compactOpen);
      return;
    }

    const preference = mode === "desktop-collapsed" ? "expanded" : "collapsed";
    document.documentElement.dataset.workspaceSidebar = preference;
    try {
      window.localStorage.setItem(sidebarStorageKey, preference);
    } catch {
      // The current tab still uses the selected layout.
    }
  }

  function handleEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape") return;
    if (mode === "compact" && compactOpen) {
      event.preventDefault();
      setCompactOpen(false);
      toggle.current?.focus();
    } else if (mode === "desktop-collapsed" && event.target instanceof HTMLElement) {
      const link = event.target.closest<HTMLElement>(".operations-nav a");
      if (link) link.dataset.tooltipDismissed = "";
    }
  }

  function closeOnLink(event: MouseEvent<HTMLElement>) {
    if (
      mode === "compact" &&
      event.target instanceof Element &&
      event.target.closest("a[href]") &&
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
    ) {
      setCompactOpen(false);
    }
  }

  return (
    <div
      className={dashboard ? "operations operations-dashboard" : "operations"}
      data-compact-menu={compactOpen ? "open" : "closed"}
      onKeyDown={handleEscape}
    >
      <a className="operations-skip" href="#operations-main">Skip to {dashboard ? "dashboard" : "content"}</a>
      <header className="operations-header bg-tone-canvas text-tone-primary" data-surface="dark">
        <div className="operations-header-brand">
          <button
            ref={toggle}
            type="button"
            className="button button--outline button--md operations-sidebar-toggle"
            aria-label={expanded ? "Collapse workspace navigation" : "Expand workspace navigation"}
            aria-expanded={expanded}
            aria-controls="workspace-sidebar"
            disabled={mode === null}
            onClick={toggleNavigation}
          >
            <LandingIcon name="menu" />
          </button>
          {logo}
        </div>
        {headerActions}
      </header>

      <div className="operations-shell">
        <aside
          className="operations-nav"
          id="workspace-sidebar"
          onClick={closeOnLink}
          onBlur={({ target }) => { delete target.dataset.tooltipDismissed; }}
        >
          <div className="operations-nav-inner">{navigation}</div>
        </aside>
        {children}
      </div>
    </div>
  );
}
