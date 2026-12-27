import { cn } from '@/utils/cn';

interface EyebrowProps {
  children: string;
  /** Optional section number, rendered as "01". */
  index?: number;
  className?: string;
}

export function Eyebrow({ children, index, className }: EyebrowProps) {
  return (
    <p className={cn('eyebrow flex items-center gap-3 text-mute', className)}>
      {index !== undefined && <span className="text-accent">{String(index).padStart(2, '0')}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
      <span>{children}</span>
    </p>
  );
}
