import type { ReactNode } from 'react';
import type { Program } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { EmptyState } from '@/components/ui/EmptyState';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProgramCard } from '@/components/cards/ProgramCard';

interface ProgramsSectionProps {
  programs: Program[];
  index?: number;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  tone?: 'default' | 'raised';
}

export function ProgramsSection({
  programs,
  index,
  eyebrow = 'Programs',
  title = 'Training built for results',
  description = 'Every program is designed and coached by specialists, with a clear progression from your first session.',
  action,
  tone,
}: ProgramsSectionProps) {
  return (
    <Section aria-labelledby="programs-title" tone={tone}>
      <Container>
        <SectionHeading
          id="programs-title"
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={action}
        />
        {programs.length === 0 ? (
          <EmptyState
            title="Programs coming soon"
            description="Our program line-up is being updated. Contact us for the current schedule."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {programs.map((program, i) => (
              <ProgramCard key={program.id} program={program} index={i} />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
