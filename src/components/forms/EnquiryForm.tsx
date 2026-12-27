import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Info, TriangleAlert } from 'lucide-react';
import { content, findBranch, findPlan, findProgram, hasBranches } from '@/content';
import { enquiryService } from '@/services/enquiry';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { useForm, type ValidationSchema } from '@/hooks/useForm';
import type { EnquiryInterest, EnquiryPayload } from '@/types/enquiry';
import { email, isTrue, maxLength, minLength, phone, required } from '@/utils/validators';
import { branchWhatsApp } from '@/utils/branch';
import { Button } from '@/components/ui/Button';
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/ui/FormField';
import { Spinner } from '@/components/ui/Spinner';
import { EnquiryResult, type SubmitState } from './EnquiryResult';

const interestOptions: { value: EnquiryInterest; label: string }[] = [
  { value: 'trial', label: 'Book a free trial' },
  { value: 'membership', label: 'Membership' },
  { value: 'personal-training', label: 'Personal training' },
  { value: 'program', label: 'A specific program' },
  { value: 'other', label: 'Something else' },
];

const isInterest = (v: string | null): v is EnquiryInterest => interestOptions.some((o) => o.value === v);

type FormValues = {
  name: string;
  phone: string;
  email: string;
  branchId: string;
  interest: string;
  planId: string;
  programId: string;
  message: string;
  consent: boolean;
};

const schema: ValidationSchema<FormValues> = {
  name: [required('Please enter your name.'), minLength(2), maxLength(80)],
  phone: [required('Please enter your phone number.'), phone()],
  email: [email()],
  ...(hasBranches ? { branchId: [required('Please choose a branch.')] } : {}),
  interest: [required('Please choose what you are interested in.')],
  message: [maxLength(1000)],
  consent: [isTrue('Please confirm we can contact you about your enquiry.')],
};

interface EnquiryFormProps {
  /** Pre-selection, usually from the URL (?interest=&plan=&program=). */
  initialInterest?: string | null;
  initialPlanId?: string | null;
  initialProgramId?: string | null;
  initialBranchId?: string | null;
  source: string;
}

export function EnquiryForm({
  initialInterest,
  initialPlanId,
  initialProgramId,
  initialBranchId,
  source,
}: EnquiryFormProps) {
  const initialValues = useMemo<FormValues>(() => {
    const plan = findPlan(initialPlanId);
    const program = findProgram(initialProgramId);
    const requested = initialInterest ?? null;
    const interest = isInterest(requested) ? requested : plan ? 'membership' : program ? 'program' : '';
    return {
      name: '',
      phone: '',
      email: '',
      branchId: findBranch(initialBranchId)?.id ?? '',
      interest,
      planId: plan?.id ?? '',
      programId: program?.id ?? '',
      message: '',
      consent: false,
    };
  }, [initialInterest, initialPlanId, initialProgramId, initialBranchId]);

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
    const errors = form.validateAll();
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const payload: EnquiryPayload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      interest: values.interest as EnquiryInterest,
      planId: values.interest === 'membership' ? values.planId || undefined : undefined,
      programId: values.interest === 'program' ? values.programId || undefined : undefined,
      branchId: values.branchId || undefined,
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

  const startOver = () => {
    form.reset();
    setSubmit({ status: 'idle' });
  };

  if (done) {
    return (
      <EnquiryResult
        ref={resultRef}
        state={submit}
        whatsappHref={buildWhatsAppLink(submit.payload)}
        onReset={startOver}
      />
    );
  }

  const submitting = submit.status === 'submitting';
  const bind = (key: 'name' | 'phone' | 'email' | 'message') => ({
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValue(key, e.target.value),
    onBlur: () => handleBlur(key),
    error: error(key),
  });

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-describedby={enquiryService.mode === 'demo' ? 'enquiry-note' : undefined}
      className="grid gap-6"
    >
      {enquiryService.mode === 'demo' && (
        <p
          id="enquiry-note"
          className="flex gap-3 rounded-xs border border-line-strong bg-ink-850 p-4 text-sm text-mute"
        >
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            <strong className="font-semibold text-bone">Demo form.</strong> Enquiries are validated but not sent
            anywhere yet. For a real response, use WhatsApp or call us.
          </span>
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" required autoComplete="name" {...bind('name')} />
        <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" {...bind('phone')} />
      </div>
      <TextField label="Email" type="email" autoComplete="email" {...bind('email')} />

      {hasBranches && (
        <SelectField
          label="Branch"
          required
          name="branchId"
          value={values.branchId}
          onChange={(e) => setValue('branchId', e.target.value)}
          onBlur={() => handleBlur('branchId')}
          error={error('branchId')}
        >
          <option value="" disabled>
            Choose your branch
          </option>
          {[...new Set(content.branches.map((b) => b.city))].map((city) => (
            <optgroup key={city} label={city}>
              {content.branches
                .filter((b) => b.city === city)
                .map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </SelectField>
      )}

      <SelectField
        label="I'm interested in"
        required
        name="interest"
        value={values.interest}
        onChange={(e) => setValue('interest', e.target.value)}
        onBlur={() => handleBlur('interest')}
        error={error('interest')}
      >
        <option value="" disabled>
          Choose an option
        </option>
        {interestOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </SelectField>

      {values.interest === 'membership' && content.plans.length > 0 && (
        <SelectField
          label="Membership plan"
          name="planId"
          value={values.planId}
          onChange={(e) => setValue('planId', e.target.value)}
        >
          <option value="">Not sure yet</option>
          {content.plans.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </SelectField>
      )}

      {values.interest === 'program' && content.programs.length > 0 && (
        <SelectField
          label="Program"
          name="programId"
          value={values.programId}
          onChange={(e) => setValue('programId', e.target.value)}
        >
          <option value="">Not sure yet</option>
          {content.programs.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </SelectField>
      )}

      <TextAreaField
        label="Message"
        rows={4}
        placeholder="Your goals, preferred training times or any questions"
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
          {submitting ? 'Sending…' : 'Send enquiry'}
        </Button>
        <p aria-live="polite" className="sr-only">
          {submitting ? 'Sending your enquiry' : ''}
        </p>
      </div>
    </form>
  );
}

/** WhatsApp link with the visitor's details, sent to the chosen branch when there is one. */
function buildWhatsAppLink(payload: EnquiryPayload) {
  const plan = findPlan(payload.planId);
  const program = findProgram(payload.programId);
  const branch = findBranch(payload.branchId);
  const interest = interestOptions.find((o) => o.value === payload.interest)?.label;
  const message = [
    `Hi! My name is ${payload.name}.`,
    branch && `Branch: ${branch.name}`,
    `I'm interested in: ${interest}${plan ? ` (${plan.name} plan)` : ''}${program ? ` (${program.title})` : ''}.`,
    payload.message && `Message: ${payload.message}`,
    `Phone: ${payload.phone}`,
  ]
    .filter(Boolean)
    .join('\n');
  return getWhatsAppLink({ message, number: branch ? branchWhatsApp(branch) : undefined });
}
