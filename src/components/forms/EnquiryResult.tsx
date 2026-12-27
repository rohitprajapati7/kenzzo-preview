import type { Ref } from 'react';
import { CircleCheck, Info, MessageCircle, RotateCcw } from 'lucide-react';
import type { EnquiryPayload } from '@/types/enquiry';
import { Button, ButtonAnchor } from '@/components/ui/Button';

export type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'demo' | 'sent'; payload: EnquiryPayload; reference?: string }
  | { status: 'error'; message: string };

interface EnquiryResultProps {
  ref: Ref<HTMLDivElement>;
  state: Extract<SubmitState, { status: 'demo' | 'sent' }>;
  /** WhatsApp link carrying the visitor's details, offered when nothing was sent (demo). */
  whatsappHref: string;
  onReset: () => void;
}

/** Outcome panel shared by enquiry forms. Honest about demo mode. */
export function EnquiryResult({ ref, state, whatsappHref, onReset }: EnquiryResultProps) {
  const isDemo = state.status === 'demo';
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-xs border border-line-strong bg-ink-900 p-7 focus:outline-none sm:p-9"
    >
      {isDemo ? (
        <Info aria-hidden="true" className="size-8 text-accent" />
      ) : (
        <CircleCheck aria-hidden="true" className="size-8 text-success" />
      )}
      <h3 className="font-display-tight mt-5 text-display-sm">
        {isDemo ? 'Demo: enquiry not sent' : 'Enquiry received'}
      </h3>
      <p className="mt-4 leading-relaxed text-mute">
        {isDemo ? (
          <>
            Thanks, {state.payload.name}. Your details passed validation, but this is a demo website, so{' '}
            <strong className="font-semibold text-bone">nothing was sent</strong>. To reach the team now, send the same
            enquiry on WhatsApp.
          </>
        ) : (
          <>
            Thanks, {state.payload.name}. Our team will contact you shortly
            {state.reference ? ` (reference ${state.reference})` : ''}.
          </>
        )}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {isDemo && (
          <ButtonAnchor
            href={whatsappHref}
            variant="whatsapp"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            Send on WhatsApp
          </ButtonAnchor>
        )}
        <Button variant="secondary" onClick={onReset} icon={<RotateCcw aria-hidden="true" className="size-4" />}>
          New enquiry
        </Button>
      </div>
    </div>
  );
}
