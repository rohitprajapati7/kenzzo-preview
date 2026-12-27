import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Program } from '@/types/content';
import { paths } from '@/config/site';
import { useReveal } from '@/hooks/useReveal';
import { icons } from '@/utils/icons';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';

interface ProgramCardProps {
  program: Program;
  index: number;
  /** Where the card links. Defaults to this program on the Programs page. */
  to?: string;
  ctaLabel?: string;
}

/** Tall image card with overlaid title; the whole card is one link. */
export function ProgramCard({ program, index, to, ctaLabel = 'Learn more' }: ProgramCardProps) {
  const reveal = useReveal<HTMLElement>((index % 3) * 90);
  const Icon = icons[program.icon];
  return (
    <article
      {...reveal}
      className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xs bg-ink-850"
    >
      <ResponsiveImage
        image={program.image}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/5"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between p-6 sm:p-7">
        <span className="eyebrow text-bone/80">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="mt-auto p-6 sm:p-7">
        <Icon aria-hidden="true" className="mb-4 size-6 text-accent" strokeWidth={1.75} />
        <h3 className="font-display-tight text-display-sm">
          <Link
            to={to ?? `${paths.programs}#${program.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {program.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-bone/75">{program.summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          {ctaLabel}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
      {/* Visible focus ring for the stretched link */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xs ring-accent ring-offset-0 group-has-[a:focus-visible]:ring-2"
      />
    </article>
  );
}
