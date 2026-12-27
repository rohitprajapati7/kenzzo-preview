import { Check, MessageCircle } from 'lucide-react';
import type { Program } from '@/types/content';
import { contactHref } from '@/config/site';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';
import { IconTile } from '@/components/ui/IconTile';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { EmptyState } from '@/components/ui/EmptyState';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Section } from '@/components/ui/Section';

function ProgramRow({ program, index }: { program: Program; index: number }) {
  const reveal = useReveal<HTMLElement>();
  const reverse = index % 2 === 1;
  const titleId = `${program.slug}-title`;
  return (
    <article
      {...reveal}
      id={program.slug}
      aria-labelledby={titleId}
      className="grid items-center gap-10 border-t border-line py-14 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-16 lg:py-20"
    >
      <div className={cn('relative lg:col-span-5', reverse && 'lg:order-2 lg:col-start-8')}>
        <div className="aspect-[4/5] overflow-hidden rounded-xs bg-ink-850 sm:aspect-[4/3] lg:aspect-[4/5]">
          <ResponsiveImage
            image={program.image}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="size-full object-cover"
          />
        </div>
        <span
          aria-hidden="true"
          className="font-display-tight absolute -top-6 left-4 text-7xl text-outline sm:text-8xl"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className={cn('lg:col-span-6', reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7')}>
        <IconTile name={program.icon} size="lg" />
        <h2 id={titleId} className="font-display-tight mt-6 text-display-lg">
          {program.title}
        </h2>
        <p className="mt-4 text-lg font-medium text-bone">{program.summary}</p>
        <p className="mt-4 leading-relaxed text-mute">{program.description}</p>
        {program.highlights.length > 0 && (
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {program.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-bone/90">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={contactHref({ interest: 'program', program: program.id })} arrow>
            Enquire<span className="sr-only"> about {program.title}</span>
          </ButtonLink>
          <ButtonAnchor
            href={getWhatsAppLink({ intent: 'program', programName: program.title })}
            variant="secondary"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            Ask on WhatsApp
          </ButtonAnchor>
        </div>
      </div>
    </article>
  );
}

/** Detailed, alternating program rows with anchors (/programs#slug). */
export function ProgramShowcase({ programs }: { programs: Program[] }) {
  return (
    <Section aria-label="All programs">
      <Container>
        {programs.length === 0 ? (
          <EmptyState title="Programs coming soon" description="Contact us for the current training schedule." />
        ) : (
          programs.map((program, i) => <ProgramRow key={program.id} program={program} index={i} />)
        )}
      </Container>
    </Section>
  );
}
