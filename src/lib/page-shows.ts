/**
 * Run `start` once the page is in view: when the loading screen or the page-change columns begin to lift, or right
 * away if neither is up. Returns a function that cancels the wait.
 */
export function whenPageShows(start: () => void) {
  const root = document.documentElement.classList;
  const event = root.contains("is-loading") ? "loader:exit" : root.contains("is-changing") ? "page:enter" : null;
  if (!event) {
    start();
    return () => {};
  }
  window.addEventListener(event, start, { once: true });
  return () => window.removeEventListener(event, start);
}
