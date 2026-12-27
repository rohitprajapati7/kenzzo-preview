import type { GymConfig } from '@/types/config';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KENZO FITNESS — CONCEPT PREVIEW
 *  Unofficial redesign concept prepared to pitch to Kenzo Fitness. Branch
 *  details come from their public website; prices are samples.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const gymConfig: GymConfig = {
  brand: {
    name: 'Kenzo Fitness',
    shortName: 'Kenzo',
    tagline: 'Train Strong. Live Better.',
    logo: { type: 'text' },
    colors: {
      accent: '#C8F31D',
      accentForeground: '#0A0A0B',
    },
  },

  contact: {
    phone: '+91 91373 03758',
    // Main number from their contact page; confirm it is on WhatsApp before pitching live.
    whatsappNumber: '919137303758',
    email: 'Info@kenzofitness.com',
    address: {
      line1: 'Shrikant Chambers, VN Purav Marg',
      line2: 'Union Park, Chembur',
      city: 'Mumbai',
      region: 'Maharashtra',
      postalCode: '400071',
      country: 'India',
    },
    mapsUrl: 'https://maps.app.goo.gl/2tXUPqrecqWsd4Rf6',
    mapEmbedUrl: undefined,
  },

  hours: [
    { days: 'Most branches', hours: '6:00 AM – 12:00 AM' },
    { days: 'Baner & Panvel', hours: 'Open 24 hours' },
  ],

  social: [{ platform: 'instagram', url: 'https://www.instagram.com/kenzofitnessindia/', label: 'Instagram' }],

  seo: {
    siteUrl: 'https://www.kenzofitness.co.in',
    titleTemplate: '%s | Kenzo Fitness',
    defaultTitle: 'Kenzo Fitness — Gyms in Mumbai, Navi Mumbai & Pune',
    defaultDescription:
      'Kenzo Fitness: 10 gyms across Mumbai, Navi Mumbai and Pune. Strength, weight loss, personal training and group classes. Book a free trial.',
    ogImage: '/og-image.jpg',
    // Concept preview: keep it out of search results.
    noIndex: true,
  },

  locale: {
    locale: 'en-IN',
    currency: 'INR',
  },

  features: {
    demoMode: true,
    floatingWhatsApp: true,
    paymentProvider: 'none',
    demoNotice:
      'Concept preview for Kenzo Fitness, not the official website. Prices and some details are samples; forms do not send data.',
  },

  // Keep Kenzo's existing URLs so search rankings carry over.
  routes: {
    branches: '/location',
    franchise: '/kenzofitnessfranchise',
  },
};
