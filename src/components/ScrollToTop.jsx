import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets window scroll position to the top on route changes,
 * disables conflicting browser scroll restoration, and preserves
 * same-page or cross-page hash anchor navigation.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const targetEl = targetId ? document.getElementById(targetId) : null;

      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      // Retry once after paint in case the target section mounts asynchronously
      const rafId = window.requestAnimationFrame(() => {
        const delayedEl = targetId ? document.getElementById(targetId) : null;
        if (delayedEl) {
          delayedEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });

      return () => window.cancelAnimationFrame(rafId);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
