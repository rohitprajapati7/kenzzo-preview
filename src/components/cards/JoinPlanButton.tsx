import { useState } from 'react';
import { Link } from 'react-router';
import type { MembershipPlan } from '@/types/content';
import { contactHref } from '@/config/site';
import { paymentService } from '@/services/payment/paymentService';
import { Button, ButtonLink } from '@/components/ui/Button';
import type { ButtonVariant } from '@/components/ui/buttonStyles';

interface JoinPlanButtonProps {
  plan: MembershipPlan;
  variant?: ButtonVariant;
  className?: string;
}

/**
 * "Join now" for a plan. Without a configured payment provider this links to a
 * pre-filled membership enquiry. With one, it starts checkout through the
 * payment service. No payment is ever simulated.
 */
export function JoinPlanButton({ plan, variant = 'primary', className }: JoinPlanButtonProps) {
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const enquiryHref = contactHref({ interest: 'membership', plan: plan.id });
  const label = (
    <>
      Join now<span className="sr-only">: {plan.name} plan</span>
    </>
  );

  if (!paymentService.isAvailable) {
    return (
      <ButtonLink to={enquiryHref} variant={variant} size="lg" fullWidth arrow className={className}>
        {label}
      </ButtonLink>
    );
  }

  const startCheckout = async () => {
    setState('loading');
    const result = await paymentService.startCheckout({ planId: plan.id });
    if (result.status === 'redirect') {
      window.location.assign(result.url);
      return;
    }
    setState('error');
  };

  return (
    <div className={className}>
      <Button variant={variant} size="lg" fullWidth arrow onClick={startCheckout} disabled={state === 'loading'}>
        {state === 'loading' ? 'Starting checkout…' : label}
      </Button>
      {state === 'error' && (
        <p role="alert" className="mt-3 text-sm text-danger">
          Online payment is unavailable right now. Please{' '}
          <Link to={enquiryHref} className="underline">
            send an enquiry
          </Link>{' '}
          instead.
        </p>
      )}
    </div>
  );
}
