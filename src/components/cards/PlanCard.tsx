import { Check } from 'lucide-react';
import type { MembershipPlan } from '@/types/content';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';
import { formatDuration, formatPrice } from '@/utils/format';
import { Badge } from '@/components/ui/Badge';
import { SampleLabel } from '@/components/ui/SampleLabel';
import { JoinPlanButton } from './JoinPlanButton';

interface PlanCardProps {
  plan: MembershipPlan;
  index: number;
}

export function PlanCard({ plan, index }: PlanCardProps) {
  const reveal = useReveal<HTMLElement>(index * 90);
  const perMonth = Math.round(plan.price.amount / plan.durationMonths);
  const saving = plan.price.compareAt ? plan.price.compareAt - plan.price.amount : 0;
  const headingId = `plan-${plan.id}-title`;

  return (
    <article
      {...reveal}
      aria-labelledby={headingId}
      className={cn(
        'relative flex w-full flex-col rounded-xs border p-7 transition-colors duration-500 sm:p-8',
        plan.featured
          ? 'border-accent bg-ink-850 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] xl:-my-4 xl:py-12'
          : 'border-line-strong bg-ink-900 hover:border-white/30',
      )}
    >
      <div className="flex min-h-7 items-center justify-between gap-3">
        <p className="eyebrow whitespace-nowrap text-mute">{formatDuration(plan.durationMonths)}</p>
        {plan.badge && <Badge variant={plan.featured ? 'accent' : 'outline'}>{plan.badge}</Badge>}
      </div>

      <h3 id={headingId} className="font-display-tight mt-5 text-[2rem]">
        {plan.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-mute">{plan.summary}</p>

      <div className="mt-8 border-t border-line pt-7">
        <p className="flex items-baseline gap-2">
          <span className="font-display-tight text-5xl text-bone">{formatPrice(plan.price.amount)}</span>
          {plan.price.compareAt && (
            <span className="text-sm text-mute line-through">
              <span className="sr-only">Regular price </span>
              {formatPrice(plan.price.compareAt)}
            </span>
          )}
        </p>
        <p className="mt-2 text-sm text-mute">
          {plan.durationMonths > 1 ? `${formatPrice(perMonth)} / month equivalent` : 'Billed monthly'}
          {saving > 0 && <span className="ml-2 font-semibold text-accent">Save {formatPrice(saving)}</span>}
        </p>
        <SampleLabel show={plan.price.isSample} className="mt-3">
          Sample price
        </SampleLabel>
      </div>

      <ul className="mt-7 flex-1 space-y-3.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-relaxed text-bone/90">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.5} />
            {feature}
          </li>
        ))}
      </ul>

      <JoinPlanButton plan={plan} variant={plan.featured ? 'primary' : 'secondary'} className="mt-9" />
    </article>
  );
}
