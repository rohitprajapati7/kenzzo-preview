import type { ReactNode } from 'react';
import type { Trainer } from '@/types/content';
import { cn } from '@/utils/cn';
import { Container } from '@/components/ui/Container';
import { EmptyState } from '@/components/ui/EmptyState';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TrainerCard } from '@/components/cards/TrainerCard';

interface TrainersSectionProps {
  trainers: Trainer[];
  index?: number;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  detailed?: boolean;
  tone?: 'default' | 'raised';
}

export function TrainersSection({
  trainers,
  index,
  eyebrow = 'Coaches',
  title = 'Meet your coaches',
  description = 'Certified, experienced and genuinely invested in your progress.',
  action,
  detailed,
  tone,
}: TrainersSectionProps) {
  return (
    <Section aria-labelledby="trainers-title" tone={tone}>
      <Container>
        <SectionHeading
          id="trainers-title"
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={action}
        />
        {trainers.length === 0 ? (
          <EmptyState title="Coach profiles coming soon" />
        ) : (
          <div
            className={cn(
              'grid gap-x-5 gap-y-14 sm:grid-cols-2',
              trainers.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
            )}
          >
            {trainers.map((trainer, i) => (
              <TrainerCard key={trainer.id} trainer={trainer} index={i} detailed={detailed} />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
