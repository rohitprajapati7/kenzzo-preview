import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Info, TriangleAlert } from 'lucide-react';
import { gymConfig } from '@/config/gym.config';
import { enquiryService } from '@/services/enquiry';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { useForm, type ValidationSchema } from '@/hooks/useForm';
import type { EnquiryPayload } from '@/types/enquiry';
import { email, isTrue, maxLength, minLength, phone, required } from '@/utils/validators';
import { Button } from '@/components/ui/Button';
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/ui/FormField';
import { Spinner } from '@/components/ui/Spinner';
import { EnquiryResult, type SubmitState } from './EnquiryResult';

type FranchiseValues = {
  name: string;
  phone: string;
  email: string;
  city: string;
  investment: string;
  message: string;
  consent: boolean;
};

const initialValues: FranchiseValues = {
  name: '',
  phone: '',
  email: '',
  city: '',
  investment: '',
  message: '',
  consent: false,
};

const schema: ValidationSchema<FranchiseValues> = {
  name: [required('Please enter your name.'), minLength(2), maxLength(80)],
  phone: [required('Please enter your phone number.'), phone()],
  email: [required('Please enter your email.'), email()],
  city: [required('Please enter the city you want to open in.'), maxLength(60)],
  message: [maxLength(1000)],
  consent: [isTrue('Please confirm we can contact you about your enquiry.')],
};

function whatsappSummary(p: EnquiryPayload) {
  return getWhatsAppLink({
    message: [
      `Hi ${gymConfig.brand.name}! I'm interested in a franchise.`,
      `Name: ${p.name}`,
      `City: ${p.city}`,
      p.investment && `Investment: ${p.investment}`,
      p.message && `Message: ${p.message}`,
      `Phone: ${p.phone}`,
    ]
      .filter(Boolean)
      .join('\n'),
  });
}

/** Franchise lead form. Uses the same enquiry service, with interest "franchise". */
export function FranchiseForm({ investmentOptions, source }: { investmentOptions: string[]; source: string }) {
  const form = useForm(initialValues, schema);
  const { values, setValue, handleBlur, error } = form;
  const [submit, setSubmit] = useState<SubmitState>({ status: 'idle' });
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const done = submit.status === 'demo' || submit.status === 'sent';

  useEffect(() => {
    if (done) resultRef.current?.focus();
  }, [done]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const firstInvalid = Object.keys(form.validateAll())[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const payload: EnquiryPayload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      interest: 'franchise',
      city: values.city.trim(),
      investment: values.investment || undefined,
      message: values.message.trim(),
      consent: values.consent,
      source,
    };
    setSubmit({ status: 'submitting' });
    const result = await enquiryService.submit(payload);
    if (result.status === 'error') setSubmit({ status: 'error', message: result.message });
    else
      setSubmit({ status: result.status, payload, reference: result.status === 'sent' ? result.reference : undefined });
  };

  if (done) {
    return (
      <EnquiryResult
        ref={resultRef}
        state={submit}
        whatsappHref={whatsappSummary(submit.payload)}
        onReset={() => {
          form.reset();
          setSubmit({ status: 'idle' });
        }}
      />
    );
  }

  const submitting = submit.status === 'submitting';
  const bind = (key: 'name' | 'phone' | 'email' | 'city' | 'message') => ({
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValue(key, e.target.value),
    onBlur: () => handleBlur(key),
    error: error(key),
  });

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6">
      {enquiryService.mode === 'demo' && (
        <p className="flex gap-3 rounded-xs border border-line-strong bg-ink-850 p-4 text-sm text-mute">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            <strong className="font-semibold text-bone">Demo form.</strong> Enquiries are validated but not sent
            anywhere yet.
          </span>
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" required autoComplete="name" {...bind('name')} />
        <TextField label="Mobile" required type="tel" inputMode="tel" autoComplete="tel" {...bind('phone')} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Email" required type="email" autoComplete="email" {...bind('email')} />
        <TextField label="Preferred city" required autoComplete="address-level2" {...bind('city')} />
      </div>
      {investmentOptions.length > 0 && (
        <SelectField
          label="Investment capacity"
          name="investment"
          value={values.investment}
          onChange={(e) => setValue('investment', e.target.value)}
        >
          <option value="">Prefer to discuss</option>
          {investmentOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </SelectField>
      )}
      <TextAreaField
        label="Message"
        rows={4}
        placeholder="Your background, preferred location or questions"
        {...bind('message')}
      />
      <CheckboxField
        name="consent"
        checked={values.consent}
        onChange={(e) => setValue('consent', e.target.checked)}
        onBlur={() => handleBlur('consent')}
        error={error('consent')}
        label="I agree to be contacted by phone, email or WhatsApp about this enquiry."
      />
      {submit.status === 'error' && (
        <p role="alert" className="flex gap-3 rounded-xs border border-danger/40 bg-danger/10 p-4 text-sm text-bone">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger" />
          {submit.message}
        </p>
      )}
      <div>
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          arrow={!submitting}
          icon={submitting ? <Spinner /> : undefined}
          className="w-full sm:w-auto"
        >
          {submitting ? 'Sending…' : 'Request franchise details'}
        </Button>
        <p aria-live="polite" className="sr-only">
          {submitting ? 'Sending your enquiry' : ''}
        </p>
      </div>
    </form>
  );
}
