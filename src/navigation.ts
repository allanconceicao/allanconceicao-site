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

let cancelPendingScroll: (() => void) | null = null;

export function scrollToSectionById(id: string, onElementReady?: () => void) {
  if (cancelPendingScroll) {
    cancelPendingScroll();
    cancelPendingScroll = null;
  }

  const scrollIntoTarget = (el: HTMLElement) => {
    el.scrollIntoView({ behavior: 'smooth' });
    onElementReady?.();
  };

  if (window.location.pathname === '/') {
    const existing = document.getElementById(id);
    if (existing) {
      scrollIntoTarget(existing);
      return;
    }
  } else {
    navigateTo('/');
  }

  const root = document.getElementById('root') || document.body;
  let rafId = 0;
  let timeoutId = 0;

  const cleanup = () => {
    observer.disconnect();
    if (rafId) cancelAnimationFrame(rafId);
    if (timeoutId) window.clearTimeout(timeoutId);
    if (cancelPendingScroll === cleanup) {
      cancelPendingScroll = null;
    }
  };

  const tryScroll = (): boolean => {
    const target = document.getElementById(id);
    if (target && window.location.pathname === '/') {
      cleanup();
      rafId = requestAnimationFrame(() => {
        scrollIntoTarget(target);
      });
      return true;
    }
    return false;
  };

  const observer = new MutationObserver(() => {
    tryScroll();
  });

  cancelPendingScroll = cleanup;
  observer.observe(root, { childList: true, subtree: true });
  timeoutId = window.setTimeout(cleanup, 3000);

  rafId = requestAnimationFrame(() => {
    tryScroll();
  });
}
