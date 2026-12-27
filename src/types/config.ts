export type SocialPlatform = 'instagram' | 'facebook' | 'youtube' | 'x' | 'linkedin';

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface OpeningHours {
  days: string;
  /** Human readable, e.g. "5:30 AM – 10:30 PM" or "Closed". */
  hours: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label: string;
}

export type PaymentProvider = 'none' | 'razorpay';

export interface GymConfig {
  brand: {
    name: string;
    /** Short form used in tight spaces such as the mobile header. */
    shortName: string;
    tagline: string;
    /** `text` renders the wordmark from `name`; `image` uses `logo.src`. */
    logo: { type: 'text' } | { type: 'image'; src: string; alt: string };
    colors: {
      /** Main accent used for CTAs, highlights and focus rings. */
      accent: string;
      /** Text color placed on top of the accent (must meet contrast). */
      accentForeground: string;
    };
    foundedYear?: number;
  };
  contact: {
    phone: string;
    /** International format digits only, e.g. "919876543210". */
    whatsappNumber: string;
    email: string;
    address: Address;
    /** Link that opens the location in Google Maps. */
    mapsUrl: string;
    /** Optional Google Maps embed URL. Without it a styled placeholder is shown. */
    mapEmbedUrl?: string;
  };
  hours: OpeningHours[];
  social: SocialLink[];
  seo: {
    /** Absolute production URL without trailing slash; used for canonical/OG URLs. */
    siteUrl: string;
    /** `%s` is replaced by the page title. */
    titleTemplate: string;
    defaultTitle: string;
    defaultDescription: string;
    ogImage: string;
    /** Hide every page from search engines, e.g. for a client preview. */
    noIndex?: boolean;
  };
  locale: {
    /** BCP 47 locale for number and currency formatting. */
    locale: string;
    /** ISO 4217 currency code. */
    currency: string;
  };
  features: {
    /**
     * Demo mode labels sample prices, figures and testimonials, shows a demo
     * notice and makes clear that enquiries are not delivered. Set to `false`
     * only once real content and a real enquiry service are in place.
     */
    demoMode: boolean;
    floatingWhatsApp: boolean;
    /** `none` routes "Join now" to an enquiry; a provider enables online checkout. */
    paymentProvider: PaymentProvider;
    /** Custom text for the demo notice, e.g. for a client concept preview. */
    demoNotice?: string;
  };
  /**
   * Optional page addresses. Reuse a client's existing URLs when replacing an
   * old site so search rankings carry over.
   */
  routes?: {
    branches?: string;
    franchise?: string;
  };
}
