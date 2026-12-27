import type { PlanId } from './content';

export interface CheckoutRequest {
  planId: PlanId;
  customer?: { name?: string; email?: string; phone?: string };
}

export type CheckoutResult =
  /** Online payment is not configured: callers should fall back to an enquiry. */
  { status: 'unavailable' } | { status: 'redirect'; url: string } | { status: 'error'; message: string };
