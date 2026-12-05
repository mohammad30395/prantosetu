"use client";

import { useSyncExternalStore } from "react";
import { LandingIcon } from "@/components/landing/landing-icon";
import { Button } from "./button";
import { darkColorScheme, themeStorageKey } from "./theme-preference";

type Theme = "light" | "dark";

function applyPreference(preference: Theme | null) {
  const root = document.documentElement;
  if (preference === null) {
    delete root.dataset.themePreference;
  } else {
    root.dataset.themePreference = preference;
  }
  root.dataset.theme = preference ?? (window.matchMedia(darkColorScheme).matches ? "dark" : "light");
}

function subscribe(onChange: () => void) {
  const root = document.documentElement;
  const media = window.matchMedia(darkColorScheme);
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributeFilter: ["data-theme"] });

  function followSystemPreference() {
    if (!root.dataset.themePreference) applyPreference(null);
  }

  function syncStoredPreference(event: StorageEvent) {
    if (event.key !== themeStorageKey && event.key !== null) return;
    const stored = event.newValue;
    applyPreference(stored === "light" || stored === "dark" ? stored : null);
  }

  media.addEventListener("change", followSystemPreference);
  window.addEventListener("storage", syncStoredPreference);
  // A tab can miss a storage event between the pre-paint script and hydration.
  try {
    const saved = window.localStorage.getItem(themeStorageKey);
    applyPreference(saved === "light" || saved === "dark" ? saved : null);
  } catch {
    followSystemPreference();
  }

  return () => {
    observer.disconnect();
    media.removeEventListener("change", followSystemPreference);
    window.removeEventListener("storage", syncStoredPreference);
  };
}

function getDarkMode() {
  return document.documentElement.dataset.theme === "dark";
}

const getServerSnapshot = () => null;

export function ThemeToggle() {
  const darkMode = useSyncExternalStore(subscribe, getDarkMode, getServerSnapshot);

  return (
    <Button
      className="theme-toggle"
      variant="outline"
      aria-label="Dark mode"
      aria-pressed={darkMode ?? false}
      title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      disabled={darkMode === null}
      onClick={() => {
        const preference = getDarkMode() ? "light" : "dark";
        applyPreference(preference);
        try {
          window.localStorage.setItem(themeStorageKey, preference);
        } catch {
          // The current page can still use the selected theme when storage is unavailable.
        }
      }}
    >
      <LandingIcon name={darkMode ? "sun" : "moon"} />
    </Button>
  );
}
