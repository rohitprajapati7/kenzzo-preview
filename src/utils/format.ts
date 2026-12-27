import { gymConfig } from '@/config/gym.config';
import type { Address } from '@/types/config';

const currencyFormatter = new Intl.NumberFormat(gymConfig.locale.locale, {
  style: 'currency',
  currency: gymConfig.locale.currency,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat(gymConfig.locale.locale);

export const formatPrice = (amount: number) => currencyFormatter.format(amount);
export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatAddressLines = (a: Address) =>
  [a.line1, a.line2, `${a.city}, ${a.region} ${a.postalCode}`].filter(Boolean) as string[];

export const formatDuration = (months: number) =>
  months === 12 ? '12 months' : months === 1 ? '1 month' : `${months} months`;

/** `tel:` link from a display phone number. */
export const toTelHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
