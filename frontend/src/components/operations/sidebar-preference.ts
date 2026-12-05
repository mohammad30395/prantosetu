export const sidebarStorageKey = "prantosetu-workspace-sidebar";

export const initializeWorkspaceSidebar = `(() => {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(sidebarStorageKey)}); } catch {}
  root.dataset.workspaceSidebar = saved === "collapsed" ? "collapsed" : "expanded";
})();`;
