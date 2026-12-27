import { Children, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SwipeRowProps {
  children: ReactNode;
  /** Breakpoint from which the row becomes a regular grid. */
  gridFrom: 'md' | 'lg';
  /** Grid column classes applied from `gridFrom`, e.g. "md:grid-cols-2 xl:grid-cols-4". */
  gridClassName: string;
  label?: string;
}

/**
 * Horizontal, snap-scrolling list on small screens that turns into a grid on
 * larger ones. Saves vertical space on mobile for card collections.
 */
export function SwipeRow({ children, gridFrom, gridClassName, label }: SwipeRowProps) {
  const md = gridFrom === 'md';
  return (
    <>
      <ul
        aria-label={label}
        className={cn(
          '-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-1 pb-5 [scrollbar-width:thin] sm:-mx-8 sm:scroll-px-8 sm:px-8',
          md
            ? 'md:mx-0 md:grid md:items-stretch md:gap-5 md:overflow-visible md:px-0 md:pb-0'
            : 'lg:mx-0 lg:grid lg:items-stretch lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0',
          gridClassName,
        )}
      >
        {Children.map(children, (child) => (
          <li
            className={cn(
              'relative flex w-[84%] max-w-sm shrink-0 snap-start sm:w-[60%]',
              md ? 'md:w-auto md:max-w-none' : 'lg:w-auto lg:max-w-none',
            )}
          >
            {child}
          </li>
        ))}
      </ul>
      <p
        aria-hidden="true"
        className={cn('mt-1 text-xs uppercase tracking-[0.14em] text-mute', md ? 'md:hidden' : 'lg:hidden')}
      >
        Swipe to see more →
      </p>
    </>
  );
}
