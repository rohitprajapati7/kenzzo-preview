import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { useReveal } from '@/hooks/useReveal';
import { Eyebrow } from './Eyebrow';

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  index?: number;
  title: string;
  description?: string;
  /** Rendered on the right on large screens (e.g. a "View all" link). */
  action?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  index,
  title,
  description,
  action,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const reveal = useReveal();
  const centered = align === 'center';
  return (
    <div
      {...reveal}
      className={cn(
        'mb-12 flex flex-col gap-8 lg:mb-16',
        centered ? 'items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-3xl', centered && 'flex flex-col items-center')}>
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 id={id} className="font-display-tight mt-5 text-display-lg">
          {title}
        </h2>
        {description && <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
