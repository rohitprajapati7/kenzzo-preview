import type { EnquiryPayload, EnquiryResult } from '@/types/enquiry';

/** Contract for submitting enquiries. Swap the implementation, not the UI. */
export interface EnquiryService {
  readonly mode: 'demo' | 'live';
  submit(payload: EnquiryPayload): Promise<EnquiryResult>;
}

/**
 * Demo implementation. It does NOT send the enquiry anywhere; it only waits
 * briefly so the UI can show its submitting state, then reports `demo`.
 */
export const demoEnquiryService: EnquiryService = {
  mode: 'demo',
  async submit() {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { status: 'demo' };
  },
};

/**
 * Live implementation for when a backend exists. Expects the endpoint to accept
 * JSON `EnquiryPayload` and reply with `{ reference: string }`.
 */
export function createHttpEnquiryService(endpoint: string): EnquiryService {
  return {
    mode: 'live',
    async submit(payload) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) return { status: 'error', message: `Request failed (${res.status}).` };
        const data = (await res.json()) as { reference?: string };
        return { status: 'sent', reference: data.reference ?? '' };
      } catch {
        return { status: 'error', message: 'Network error. Please check your connection and try again.' };
      }
    },
  };
}
