import { CircleAlert } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 border border-dashed border-line-strong px-6 py-14 text-center"
    >
      <CircleAlert aria-hidden="true" className="size-6 text-mute" />
      <p className="font-semibold">{title}</p>
      {description && <p className="max-w-sm text-sm text-mute">{description}</p>}
    </div>
  );
}
