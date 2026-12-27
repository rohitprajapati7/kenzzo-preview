# Gym Website — Premium, Re-brandable Gym Site

A premium, responsive marketing website for gyms and fitness studios, built with React, TypeScript, Vite, Tailwind CSS v4 and React Router. Every gym-specific detail lives in configuration and content files, so the same codebase can be set up for a new gym without touching components.

This is the **frontend-only** phase. There is no backend, authentication or payment processing. Enquiries run in an explicit demo mode, and integrations sit behind service boundaries (see [Integration boundaries](#integration-boundaries)).

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build into dist/
npm run preview      # serve the production build
npm run lint         # ESLint
npm run format       # Prettier
```

Requires Node 20.19+ or 22.12+.

## Re-branding for a new gym

| What                                   | Where                                                     |
| -------------------------------------- | --------------------------------------------------------- |
| Name, tagline, logo, brand colors      | `src/config/gym.config.ts` → `brand`                      |
| Phone, WhatsApp, email, address, map   | `src/config/gym.config.ts` → `contact`                    |
| Opening hours, social links            | `src/config/gym.config.ts` → `hours`, `social`            |
| SEO defaults, site URL                 | `src/config/gym.config.ts` → `seo`                        |
| Currency and number format             | `src/config/gym.config.ts` → `locale`                     |
| Demo mode, floating WhatsApp, payments | `src/config/gym.config.ts` → `features`                   |
| Programs                               | `src/content/programs.ts`                                 |
| Membership plans and shared inclusions | `src/content/plans.ts`                                    |
| Trainers                               | `src/content/trainers.ts`                                 |
| Testimonials                           | `src/content/testimonials.ts`                             |
| Facilities and amenities               | `src/content/facilities.ts`                               |
| FAQs (home and membership)             | `src/content/faqs.ts`                                     |
| Stats band                             | `src/content/stats.ts`                                    |
| Hero, intro, About copy, page banners  | `src/content/pages.ts`                                    |
| WhatsApp message templates             | `src/content/whatsapp.ts`                                 |
| Photos                                 | `public/images/**` (see below)                            |
| Static fallback meta, favicon          | `index.html`, `public/favicon.svg`, `public/og-image.jpg` |

Checklist for a real launch:

1. Update `gym.config.ts` and every file in `src/content/`.
2. Replace the photos in `public/images/` with the gym's own, keeping the file naming (see below).
3. Pick an accent color with a contrast ratio of at least 4.5:1 against `accentForeground` (dark text on a light accent, or the reverse).
4. Remove `isSample: true` from real prices, stats, trainers and testimonials.
5. Set `features.demoMode` to `false` **only** once a real enquiry endpoint is configured (see below).
6. Update the static title, description and OG tags in `index.html`, and `seo.siteUrl`.

### Images

Each image is stored in two widths as WebP, named `<name>-<width>.webp` (for example `programs/cardio-480.webp` and `programs/cardio-960.webp`). The `responsiveImage()` helper in `src/utils/image.ts` builds `src`, `srcSet`, `width` and `height` from that convention.

| Use                 | Aspect | Widths     |
| ------------------- | ------ | ---------- |
| Home hero           | 16:9   | 1280, 2400 |
| Page banners        | 21:9   | 1280, 2000 |
| Programs, trainers  | 4:5    | 480, 960   |
| Facilities          | 4:3    | 640, 1280  |
| About story / intro | 4:5    | 640, 1280  |

The demo photos are from Unsplash (free for commercial use). Sources are listed in `public/images/CREDITS.md`.

## Architecture

```
src/
├── config/        gym.config.ts (per-gym settings), site.ts (routes, nav), theme.ts
├── content/       gym-specific data, one entry point: content/index.ts
├── types/         data contracts: config, content, enquiry, payment
├── services/      enquiry/, payment/, whatsapp/ — integration boundaries
├── hooks/         useForm, useReveal, useScrolled, useLockBodyScroll, useCountUp
├── utils/         formatting, validators, icon registry, responsive images
├── layouts/       RootLayout (header, footer, floating actions, skip link)
├── components/
│   ├── ui/        design-system primitives (Button, Section, FormField, Accordion…)
│   ├── layout/    Header, MobileNav, Footer, Logo, FloatingWhatsApp, DemoNotice
│   ├── cards/     Program, Trainer, Plan, Testimonial, Facility, Stat cards
│   ├── sections/  page sections composed from cards and primitives
│   ├── forms/     EnquiryForm
│   └── common/    Seo, PageLoader, RouteError, ScrollManager
├── pages/         thin route components that arrange sections
├── router/        route table (pages are lazy-loaded except Home)
└── styles/        Tailwind entry and design tokens
```

Principles:

- **Pages arrange sections, sections render cards, cards render data.** No component contains gym-specific text.
- **Content is serialisable.** Icons are referenced by name (`icon: 'dumbbell'`), so content could later come from a CMS or an API without changes. To do that, change `src/content/index.ts`.
- **Design tokens** live in `src/styles/index.css` (`@theme`). Brand colors are injected at runtime from config as CSS variables.

### Routes

`/` · `/about` · `/programs` (each program has an anchor such as `#strength-training`) · `/membership` · `/trainers` · `/contact` (accepts `?interest=`, `?plan=` and `?program=` to pre-fill the form) · `*` (404)

## Integration boundaries

### Enquiries — `src/services/enquiry`

`EnquiryService.submit(payload)` returns `sent`, `demo` or `error`.

- **Default (demo):** input is validated, nothing is sent, and the UI says so plainly. It offers WhatsApp with the visitor's details pre-filled so they can reach the gym for real.
- **Live:** set `VITE_ENQUIRY_ENDPOINT` (see `.env.example`). The form then POSTs `EnquiryPayload` as JSON and expects `{ reference }` back.

### Payments — `src/services/payment`

`PaymentService.startCheckout({ planId })`. With `features.paymentProvider: 'none'`, every "Join now" leads to a membership enquiry pre-filled with the plan. **No payment is simulated.**

To add Razorpay later, implement a `PaymentService` adapter that asks your backend to create an order and opens Razorpay Checkout, then return it from `resolvePaymentService()`. Verify every payment on the server. Plan `id` values are the stable keys to use.

### WhatsApp — `src/services/whatsapp`

`getWhatsAppLink({ intent, planName, programName, message })` builds `wa.me` links from the templates in `src/content/whatsapp.ts`. Turn the floating button on or off with `features.floatingWhatsApp`.

### Future backend

Membership registration, an admin dashboard, member management and attendance can be added as new routes with their own layout (for example `/account` or `/admin`) and new services. The public site does not need to change.

## Deployment

The output is a static single-page app (`dist/`). SPA fallback rules are included for Netlify (`public/_redirects`) and Vercel (`vercel.json`).

**SEO note:** page titles and descriptions are set at runtime, which Google indexes. Link-preview crawlers (WhatsApp, Facebook, X) only read the static tags in `index.html`. If per-page previews matter, add pre-rendering at deploy time.

## Accessibility
website link: https://kenzzo-preview-psi.vercel.app/
- Semantic landmarks, a skip link, one `<h1>` per page, and labelled sections.
- Visible focus rings; keyboard-operable menu with a focus trap and Escape to close.
- Accordion follows the WAI-ARIA disclosure pattern.
- Form fields have labels; errors are linked with `aria-describedby` and `aria-invalid`, and focus moves to the first invalid field.
- Scroll reveals and the marquee respect `prefers-reduced-motion`.
