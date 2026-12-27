import { Info } from 'lucide-react';
import { gymConfig } from '@/config/gym.config';
import { cn } from '@/utils/cn';

interface SampleLabelProps {
  /** Whether the related content is sample data. */
  show?: boolean;
  children?: string;
  className?: string;
}

/** Honest "sample data" marker. Renders only in demo mode for sample content. */
export function SampleLabel({ show = true, children = 'Sample data', className }: SampleLabelProps) {
  if (!gymConfig.features.demoMode || !show) return null;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-mute',
        className,
      )}
    >
      <Info aria-hidden="true" className="size-3" />
      {children}
    </span>
  );
}
