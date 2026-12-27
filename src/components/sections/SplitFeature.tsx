import type { ReactNode } from 'react';
import type { ImageAsset } from '@/types/common';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Section } from '@/components/ui/Section';

interface SplitFeatureProps {
  id: string;
  index?: number;
  eyebrow: string;
  title: string;
  body: string[];
  image: ImageAsset;
  reverse?: boolean;
  /** Extra content below the copy, e.g. buttons or a quote. */
  children?: ReactNode;
  tone?: 'default' | 'raised';
}

/** Image beside copy. Used for intros and stories. */
export function SplitFeature({ id, index, eyebrow, title, body, image, reverse, children, tone }: SplitFeatureProps) {
  const imageReveal = useReveal();
  const textReveal = useReveal(120);
  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div {...imageReveal} className={cn('relative lg:col-span-5', reverse && 'lg:order-2 lg:col-start-8')}>
          <div className="aspect-[4/5] overflow-hidden rounded-xs bg-ink-850">
            <ResponsiveImage image={image} sizes="(min-width: 1024px) 40vw, 100vw" className="size-full object-cover" />
          </div>
          <span
            aria-hidden="true"
            className={cn(
              'absolute -bottom-4 h-24 w-24 border-accent',
              reverse ? '-left-4 border-b-2 border-l-2' : '-right-4 border-r-2 border-b-2',
            )}
          />
        </div>
        <div {...textReveal} className={cn('lg:col-span-6', reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7')}>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <h2 id={id} className="font-display-tight mt-5 text-display-lg">
            {title}
          </h2>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-mute sm:text-lg">
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {children && <div className="mt-9">{children}</div>}
        </div>
      </Container>
    </Section>
  );
}
