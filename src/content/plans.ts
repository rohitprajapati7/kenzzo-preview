import type { MembershipPlan } from '@/types/content';

/**
 * Sample plans for the concept preview. Replace names, prices and inclusions
 * with Kenzo's real membership structure before going live.
 */
export const plans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    durationMonths: 1,
    summary: 'Start training with no long commitment.',
    price: { amount: 2999, isSample: true },
    features: ['Full gym floor access', 'Group classes', 'Locker & shower access'],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    durationMonths: 3,
    summary: 'Enough time to build the habit and see change.',
    price: { amount: 7999, compareAt: 8997, isSample: true },
    features: ['Everything in Monthly', 'Fitness assessment', 'Workout plan from a trainer'],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    durationMonths: 6,
    summary: 'For members committed to real progress.',
    price: { amount: 13999, compareAt: 17994, isSample: true },
    features: ['Everything in Quarterly', 'Progress check-ins', 'Diet guidance'],
    featured: true,
    badge: 'Popular',
  },
  {
    id: 'annual',
    name: 'Annual',
    durationMonths: 12,
    summary: 'The best value for the long run.',
    price: { amount: 23999, compareAt: 35988, isSample: true },
    features: ['Everything in Half-Yearly', 'Best price per month', 'Priority trial for a friend'],
    badge: 'Best value',
  },
];

/** Benefits shared by every plan. */
export const planInclusions: string[] = [
  'Air-conditioned clubs',
  'Showers, changing rooms and lockers',
  'Cardio, strength and functional zones',
  'Certified trainers on the floor',
];
