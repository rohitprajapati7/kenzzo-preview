import { Clock, MapPin } from 'lucide-react';
import { branchCities, content, hasBranches } from '@/content';
import { BranchPicker } from './BranchPicker';
import type { HomeContent } from '@/types/content';
import { gymConfig } from '@/config/gym.config';
import { paths } from '@/config/site';
import { cn } from '@/utils/cn';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';

export function HomeHero({ hero }: { hero: HomeContent['hero'] }) {
  const { address } = gymConfig.contact;
  const weekday = gymConfig.hours[0];
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <ResponsiveImage
        image={hero.image}
        priority
        className="absolute inset-0 -z-20 size-full object-cover object-[62%_center] lg:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/90 via-ink-950/50 to-ink-950/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent"
      />

      <Container className="flex flex-1 flex-col justify-end pt-32 pb-10 sm:pb-14">
        <p className="eyebrow mb-6 flex items-center gap-3 text-accent animate-rise">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {hero.eyebrow}
        </p>
        <h1 id="hero-title" className="font-display-tight text-display-2xl">
          {hero.headline.map((line, i) => (
            <span
              key={line.text}
              className={cn('block animate-rise', line.accent && 'text-accent')}
              style={{ animationDelay: `${120 + i * 110}ms` }}
            >
              {line.text}
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-lg text-base leading-relaxed text-bone/80 animate-rise [animation-delay:450ms] sm:text-lg">
            {hero.subheadline}
          </p>
          <div className="flex flex-col gap-3 animate-rise [animation-delay:550ms] sm:flex-row">
            <ButtonLink to={paths.membership} size="lg" arrow>
              Join now
            </ButtonLink>
            <ButtonLink to={paths.programs} size="lg" variant="secondary">
              Explore programs
            </ButtonLink>
          </div>
        </div>

        {hasBranches ? (
          <div className="mt-12 flex flex-col gap-5 border-t border-line-strong pt-6 sm:pr-20 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
            <p className="flex items-center gap-3 text-sm text-mute">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent" />
              {content.branches.length} branches across {branchCities.join(', ')}
            </p>
            <BranchPicker branches={content.branches} className="w-full lg:max-w-md" />
          </div>
        ) : (
          <dl className="mt-12 grid gap-4 border-t border-line-strong pt-6 text-sm text-mute sm:grid-cols-2 sm:pr-20 lg:mt-16">
            <div className="flex items-center gap-3">
              <dt>
                <MapPin aria-hidden="true" className="size-4 text-accent" />
                <span className="sr-only">Location</span>
              </dt>
              <dd>
                {address.line2 ?? address.line1}, {address.city}
              </dd>
            </div>
            <div className="flex items-center gap-3 sm:justify-end">
              <dt>
                <Clock aria-hidden="true" className="size-4 text-accent" />
                <span className="sr-only">Opening hours</span>
              </dt>
              <dd>
                {weekday.days}: {weekday.hours}
              </dd>
            </div>
          </dl>
        )}
      </Container>
    </section>
  );
}
