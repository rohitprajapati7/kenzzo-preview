import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: 'default' | 'raised';
  spacing?: 'default' | 'compact' | 'none';
}

const spacings = {
  default: 'py-20 sm:py-24 lg:py-32',
  compact: 'py-14 sm:py-16 lg:py-20',
  none: '',
};

export function Section({ tone = 'default', spacing = 'default', className, ...rest }: SectionProps) {
  return (
    <section className={cn('relative', tone === 'raised' && 'bg-ink-900', spacings[spacing], className)} {...rest} />
  );
}
