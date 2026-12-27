import type { ReactNode } from 'react';
import type { MembershipPlan } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { EmptyState } from '@/components/ui/EmptyState';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SwipeRow } from '@/components/ui/SwipeRow';
import { PlanCard } from '@/components/cards/PlanCard';

interface PlansSectionProps {
  plans: MembershipPlan[];
  index?: number;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  tone?: 'default' | 'raised';
  /** Rendered under the cards, e.g. shared inclusions. */
  footer?: ReactNode;
}

export function PlansSection({
  plans,
  index,
  eyebrow = 'Membership',
  title = 'Choose your plan',
  description = 'Straightforward pricing. Longer plans include more coaching and better value.',
  action,
  tone,
  footer,
}: PlansSectionProps) {
  return (
    <Section aria-labelledby="plans-title" tone={tone}>
      <Container>
        <SectionHeading
          id="plans-title"
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={action}
        />
        {plans.length === 0 ? (
          <EmptyState title="Membership plans coming soon" description="Contact us for current membership options." />
        ) : (
          <SwipeRow gridFrom="md" gridClassName="md:grid-cols-2 xl:grid-cols-4" label="Membership plans">
            {plans.map((plan, i) => (
              <PlanCard key={plan.id} plan={plan} index={i} />
            ))}
          </SwipeRow>
        )}
        {footer}
      </Container>
    </Section>
  );
}
