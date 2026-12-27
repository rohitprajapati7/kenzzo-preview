import { gymConfig } from '@/config/gym.config';
import type { CheckoutRequest, CheckoutResult } from '@/types/payment';

/**
 * Contract for online membership payments. The UI only talks to this interface.
 * A Razorpay (or other) adapter will implement it in a later phase; payment
 * must always be confirmed server-side, never in the browser.
 */
export interface PaymentService {
  readonly isAvailable: boolean;
  startCheckout(request: CheckoutRequest): Promise<CheckoutResult>;
}

/** Used while no payment provider is configured. Never pretends a payment happened. */
const unavailablePaymentService: PaymentService = {
  isAvailable: false,
  async startCheckout() {
    return { status: 'unavailable' };
  },
};

function resolvePaymentService(): PaymentService {
  switch (gymConfig.features.paymentProvider) {
    case 'razorpay':
      // Future: return createRazorpayPaymentService({ keyId, createOrderEndpoint }).
      // Until that adapter and its backend exist, fall back to enquiries.
      return unavailablePaymentService;
    case 'none':
    default:
      return unavailablePaymentService;
  }
}

export const paymentService = resolvePaymentService();
