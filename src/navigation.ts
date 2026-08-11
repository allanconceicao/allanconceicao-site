export function navigateTo(path: string) {
  if (window.location.pathname === path && !window.location.hash) return;
  window.history.pushState({}, '', path);
  window.dispatchEvent(new Event('popstate'));
}

export function getCurrentPath(): string {
  return window.location.pathname;
}

export function onLocationChange(callback: (path: string) => void): () => void {
  const handler = () => callback(getCurrentPath());
  window.addEventListener('popstate', handler);
  return () => window.removeEventListener('popstate', handler);
}
