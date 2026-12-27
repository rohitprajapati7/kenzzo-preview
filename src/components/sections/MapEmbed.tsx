import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { Button, ButtonAnchor } from '@/components/ui/Button';

interface MapEmbedProps {
  /** Accessible title for the map, e.g. "Map of Kenzo Fitness Vashi". */
  title: string;
  mapsUrl: string;
  embedUrl?: string;
  addressLines: string[];
}

/**
 * Map area. With an embed URL it shows a click-to-load Google Map (no
 * third-party requests until the visitor asks). Without one, a styled
 * placeholder links to Google Maps.
 */
export function MapEmbed({ title, mapsUrl, embedUrl, addressLines }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (embedUrl && loaded) {
    return (
      <iframe
        title={title}
        src={embedUrl}
        className="aspect-[16/10] w-full rounded-xs border-0 grayscale invert-[0.9] hue-rotate-180 lg:aspect-auto lg:h-full lg:min-h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-xs border border-line bg-ink-900 p-6 text-center lg:aspect-auto lg:h-full lg:min-h-96">
      {/* Decorative map grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:40px_40px]"
      />
      <span className="relative flex size-14 items-center justify-center rounded-full bg-accent text-accent-fg">
        <MapPin aria-hidden="true" className="size-6" />
      </span>
      {addressLines.length > 0 && (
        <address className="relative text-sm not-italic text-mute">
          {addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      )}
      <div className="relative flex flex-col gap-3 sm:flex-row">
        {embedUrl && (
          <Button variant="secondary" size="sm" onClick={() => setLoaded(true)}>
            Load interactive map
          </Button>
        )}
        <ButtonAnchor href={mapsUrl} size="sm" arrow="external">
          Open in Google Maps
        </ButtonAnchor>
      </div>
    </div>
  );
}
