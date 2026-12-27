import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'accent' | 'outline' | 'muted';
  className?: string;
}

const variants = {
  accent: 'bg-accent text-accent-fg',
  outline: 'border border-line-strong text-bone',
  muted: 'bg-white/[0.06] text-mute',
};

export function Badge({ children, variant = 'outline', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em]',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
