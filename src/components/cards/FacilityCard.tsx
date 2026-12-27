import type { Facility } from '@/types/content';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';
import { IconTile } from '@/components/ui/IconTile';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';

interface FacilityCardProps {
  facility: Facility;
  index: number;
  /** Large tiles span two columns in the mosaic. */
  large?: boolean;
}

/** Image tile when the facility has a photo, otherwise a compact icon tile. */
export function FacilityCard({ facility, index, large }: FacilityCardProps) {
  const reveal = useReveal<HTMLElement>((index % 3) * 90);

  if (!facility.image) {
    return (
      <article {...reveal} className="flex gap-5 border-t border-line pt-6">
        <IconTile name={facility.icon} />
        <div>
          <h3 className="font-semibold text-bone">{facility.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-mute">{facility.description}</p>
        </div>
      </article>
    );
  }

  return (
    <article
      {...reveal}
      className={cn(
        'group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-xs bg-ink-850 p-6 sm:p-7',
        large && 'lg:col-span-2 lg:min-h-96',
      )}
    >
      <ResponsiveImage
        image={facility.image}
        sizes={large ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/95 via-ink-950/40 to-transparent"
      />
      <h3 className="font-display-tight text-display-sm">{facility.title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-bone/75">{facility.description}</p>
    </article>
  );
}
