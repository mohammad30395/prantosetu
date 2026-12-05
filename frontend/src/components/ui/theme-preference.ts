export const themeStorageKey = "prantosetu-theme";
export const darkColorScheme = "(prefers-color-scheme: dark)";

// Apply a saved preference before the page paints.
export const initializeTheme = `(() => {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  if (saved === "light" || saved === "dark") {
    root.dataset.themePreference = saved;
    root.dataset.theme = saved;
  } else {
    root.dataset.theme = matchMedia(${JSON.stringify(darkColorScheme)}).matches ? "dark" : "light";
  }
})();`;
