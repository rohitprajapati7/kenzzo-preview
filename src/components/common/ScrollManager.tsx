import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';

/**
 * Scroll and focus handling for client-side navigation:
 * - new page: scroll to top and move focus to <main> for screen-reader users
 * - URL hash: scroll to the matching element once it has rendered
 * - back/forward: leave the browser's position alone
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const first = isFirstRender.current;
    isFirstRender.current = false;

    if (hash) {
      let attempts = 0;
      let frame = 0;
      const tryScroll = () => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) target.scrollIntoView({ block: 'start' });
        else if (attempts++ < 120) frame = requestAnimationFrame(tryScroll);
      };
      tryScroll();
      return () => cancelAnimationFrame(frame);
    }

    if (navigationType === 'POP' || first) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash, key, navigationType]);

  return null;
}
