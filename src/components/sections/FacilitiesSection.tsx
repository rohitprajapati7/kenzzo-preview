import type { ReactNode } from 'react';
import type { Facility } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FacilityCard } from '@/components/cards/FacilityCard';

interface FacilitiesSectionProps {
  facilities: Facility[];
  index?: number;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  tone?: 'default' | 'raised';
  /** Staggered mosaic layout (best with 6 items). */
  mosaic?: boolean;
  children?: ReactNode;
}

const MOSAIC_LARGE = new Set([0, 3, 4]);

export function FacilitiesSection({
  facilities,
  index,
  eyebrow = 'Facilities',
  title = 'Everything you need to train well',
  description = 'Commercial-grade equipment, thoughtfully laid out so you are never waiting around.',
  action,
  tone,
  mosaic,
  children,
}: FacilitiesSectionProps) {
  if (facilities.length === 0) return null;
  const useMosaic = mosaic && facilities.length === 6;
  return (
    <Section aria-labelledby="facilities-title" tone={tone}>
      <Container>
        <SectionHeading
          id="facilities-title"
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={action}
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {facilities.map((facility, i) => (
            <FacilityCard key={facility.id} facility={facility} index={i} large={useMosaic && MOSAIC_LARGE.has(i)} />
          ))}
        </div>
        {children}
      </Container>
    </Section>
  );
}
