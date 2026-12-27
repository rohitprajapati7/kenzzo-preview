import type { Feature } from '@/types/content';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';
import { IconTile } from '@/components/ui/IconTile';

interface FeatureGridProps {
  features: Feature[];
  columns?: 2 | 3 | 4;
  /** Show large index numbers instead of icons. */
  numbered?: boolean;
}

function FeatureItem({ feature, index, numbered }: { feature: Feature; index: number; numbered?: boolean }) {
  const reveal = useReveal<HTMLLIElement>((index % 4) * 90);
  return (
    <li {...reveal} className="border-t border-line pt-7">
      {numbered ? (
        <span aria-hidden="true" className="font-display-tight block text-5xl text-outline">
          {String(index + 1).padStart(2, '0')}
        </span>
      ) : (
        feature.icon && <IconTile name={feature.icon} />
      )}
      <h3 className="mt-6 text-lg font-semibold text-bone">{feature.title}</h3>
      <p className="mt-2 leading-relaxed text-mute">{feature.description}</p>
    </li>
  );
}

export function FeatureGrid({ features, columns = 4, numbered }: FeatureGridProps) {
  if (features.length === 0) return null;
  return (
    <ul
      className={cn(
        'grid gap-x-8 gap-y-12 sm:grid-cols-2',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
      )}
    >
      {features.map((feature, i) => (
        <FeatureItem key={feature.title} feature={feature} index={i} numbered={numbered} />
      ))}
    </ul>
  );
}
