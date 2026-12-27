import type { IconName } from '@/types/common';
import { icons } from '@/utils/icons';
import { cn } from '@/utils/cn';

interface IconTileProps {
  name: IconName;
  className?: string;
  size?: 'md' | 'lg';
}

export function IconTile({ name, className, size = 'md' }: IconTileProps) {
  const Icon = icons[name];
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xs border border-line-strong text-accent',
        size === 'md' ? 'size-11' : 'size-14',
        className,
      )}
    >
      <Icon className={size === 'md' ? 'size-5' : 'size-6'} strokeWidth={1.75} />
    </span>
  );
}
