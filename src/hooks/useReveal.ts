import { useEffect, useRef, useState, type CSSProperties } from 'react';

/**
 * Fades an element in when it scrolls into view. Spread the result onto the
 * element: `<div {...useReveal()}>`. Content is never hidden without
 * IntersectionObserver, and reduced-motion users see it immediately (see CSS).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(delayMs = 0) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<'hidden' | 'shown'>(() =>
    typeof IntersectionObserver === 'undefined' ? 'shown' : 'hidden',
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    'data-reveal': state,
    style: delayMs ? ({ '--reveal-delay': `${delayMs}ms` } as CSSProperties) : undefined,
  };
}
