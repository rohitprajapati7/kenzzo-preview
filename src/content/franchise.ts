import type { FranchiseContent } from '@/types/content';

export const franchise: FranchiseContent = {
  intro: [
    'Kenzo Fitness has grown to 10 clubs across Mumbai, Navi Mumbai and Pune. We partner with investors who want to open a Kenzo club in their city.',
    'You get an established brand, trained coaches and a support team that stays with you from site selection to day-to-day operations.',
  ],
  benefits: [
    {
      title: 'Kenzo-certified trainers',
      description: 'Coaches trained to the Kenzo standard, so every club delivers the same experience.',
      icon: 'shield-check',
    },
    {
      title: 'Hybrid workout formats',
      description: 'Machine-based training plus group classes such as dance fitness and strength & conditioning.',
      icon: 'activity',
    },
    {
      title: 'Launch and operations support',
      description: 'Dedicated help through setup, launch and running the club.',
      icon: 'users',
    },
  ],
  investmentOptions: ['₹1.5 Cr', '₹5 Cr', 'Not sure yet'],
};
