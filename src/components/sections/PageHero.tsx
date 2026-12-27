import { Fragment } from 'react';
import { Link } from 'react-router';
import type { PageHeroContent } from '@/types/content';
import { paths } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';

interface PageHeroProps extends PageHeroContent {
  /** Extra breadcrumb levels between Home and this page, e.g. Branches. */
  trail?: { label: string; to: string }[];
}

/** Banner hero shared by every inner page. */
export function PageHero({ eyebrow, title, description, image, trail = [] }: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate flex min-h-[62svh] flex-col overflow-hidden lg:min-h-[70svh]"
    >
      <ResponsiveImage image={image} priority decorative className="absolute inset-0 -z-20 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink-950/55" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent"
      />

      <Container className="flex flex-1 flex-col justify-end pt-32 pb-12 sm:pb-16">
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-mute">
            <li>
              <Link to={paths.home} className="transition-colors hover:text-bone">
                Home
              </Link>
            </li>
            {trail.map((t) => (
              <Fragment key={t.to}>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={t.to} className="transition-colors hover:text-bone">
                    {t.label}
                  </Link>
                </li>
              </Fragment>
            ))}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-accent">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 id="page-title" className="font-display-tight mt-6 text-display-xl animate-rise [animation-delay:120ms]">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/80 animate-rise [animation-delay:240ms] sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
