import { Link } from 'react-router';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import type { Branch } from '@/types/content';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { useReveal } from '@/hooks/useReveal';
import { branchWhatsApp } from '@/utils/branch';
import { toTelHref } from '@/utils/format';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';

const actionClass =
  'flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xs border border-line-strong px-3 text-xs font-semibold uppercase tracking-[0.12em] text-bone transition-colors duration-300 hover:border-accent hover:text-accent';

/** Branch summary with one-tap call, WhatsApp and directions. */
export function BranchCard({ branch, index }: { branch: Branch; index: number }) {
  const reveal = useReveal<HTMLElement>((index % 3) * 80);
  const titleId = `branch-${branch.id}-title`;
  return (
    <article
      {...reveal}
      aria-labelledby={titleId}
      className="group flex w-full flex-col overflow-hidden rounded-xs border border-line bg-ink-900 transition-colors duration-500 hover:border-white/25"
    >
      <Link
        to={branch.path}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/9] overflow-hidden bg-ink-850"
      >
        <ResponsiveImage
          image={branch.image}
          decorative
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
        />
        {branch.highlights?.[0] && (
          <span className="absolute top-3 left-3 rounded-xs bg-accent px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-accent-fg">
            {branch.highlights[0]}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow text-mute">{branch.city}</p>
        <h3 id={titleId} className="font-display-tight mt-2 text-display-sm">
          <Link to={branch.path} className="transition-colors hover:text-accent">
            {branch.name}
          </Link>
        </h3>
        <ul className="mt-4 space-y-2 text-sm text-mute">
          {branch.address && (
            <li className="flex gap-2.5">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="line-clamp-2">{branch.address}</span>
            </li>
          )}
          {branch.hours[0] && (
            <li className="flex gap-2.5">
              <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{branch.hours[0].hours}</span>
            </li>
          )}
        </ul>

        <div className="mt-auto grid grid-cols-3 gap-2 pt-6">
          <a href={toTelHref(branch.phone)} className={actionClass}>
            <Phone aria-hidden="true" className="size-4" />
            <span className="sr-only sm:not-sr-only">Call</span>
            <span className="sr-only"> {branch.name}</span>
          </a>
          <a
            href={getWhatsAppLink({ intent: 'branch', branchName: branch.name, number: branchWhatsApp(branch) })}
            target="_blank"
            rel="noopener noreferrer"
            className={actionClass}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            <span className="sr-only sm:not-sr-only">Chat</span>
            <span className="sr-only"> on WhatsApp with {branch.name} (opens in a new tab)</span>
          </a>
          <a href={branch.mapsUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>
            <Navigation aria-hidden="true" className="size-4" />
            <span className="sr-only sm:not-sr-only">Map</span>
            <span className="sr-only"> directions to {branch.name} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
