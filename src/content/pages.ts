import type { AboutContent, HomeContent, PageHeroContent, PageKey } from '@/types/content';
import { responsiveImage } from '@/utils/image';

const banner = (file: string, alt: string) => responsiveImage(`/images/banners/${file}`, [1280, 2000], [21, 9], alt);

export const home: HomeContent = {
  hero: {
    eyebrow: 'Mumbai · Navi Mumbai · Pune',
    headline: [{ text: 'Train strong.' }, { text: 'Live better.', accent: true }],
    subheadline:
      '10 clubs, certified trainers and programs for every goal, from your first workout to your strongest lift.',
    image: responsiveImage(
      '/images/hero/home',
      [1280, 2400],
      [16, 9],
      'Athlete preparing to deadlift a loaded barbell in a dark gym',
    ),
  },
  intro: {
    eyebrow: 'Who we are',
    title: 'Fitness for everyone, at a club near you.',
    body: [
      'Kenzo Fitness started with one goal: make quality training easy to reach. Today we run 10 clubs across Mumbai, Navi Mumbai and Pune.',
      'Every club has modern equipment, certified trainers and the same Kenzo standard, so you can train with confidence wherever you are.',
    ],
    image: responsiveImage('/images/about/story', [640, 1280], [4, 5], 'Athlete performing a pull-up on a power rack'),
  },
  marquee: ['Strength', 'Weight Loss', 'Personal Training', 'Functional', 'Cardio', 'Group Classes'],
  cta: {
    title: 'Your first session is on us.',
    body: 'Book a free trial at your nearest Kenzo club. No pressure, no commitment.',
    image: responsiveImage('/images/banners/cta', [1280, 2000], [16, 9], 'Athlete lifting a barbell from the floor'),
  },
};

export const about: AboutContent = {
  story: {
    title: 'Built to make great training easy to reach.',
    body: [
      'Kenzo Fitness began with a simple belief: everyone deserves a clean, well-equipped gym with trainers who care.',
      'From our first club in Chembur we have grown to 10 locations, each offering strength, cardio, functional training and group classes under one roof.',
      'Our members range from complete beginners to experienced lifters, and every one of them trains with support from our team.',
    ],
    image: responsiveImage('/images/about/story', [640, 1280], [4, 5], 'Athlete performing a pull-up on a power rack'),
  },
  mission: 'To help people train strong and live better, with quality fitness close to home.',
  philosophy: {
    title: 'Our training philosophy',
    image: responsiveImage(
      '/images/about/philosophy',
      [1280, 2000],
      [16, 9],
      'Athlete preparing for a heavy barbell lift',
    ),
    pillars: [
      {
        title: 'Strength first',
        description: 'Strength is the foundation of health, performance and confidence. Every program is built on it.',
        icon: 'dumbbell',
      },
      {
        title: 'Coached, not guessed',
        description: 'Clear progressions, sound technique and a coach who adjusts the plan as you improve.',
        icon: 'target',
      },
      {
        title: 'Consistency wins',
        description: 'Sustainable habits beat short bursts of motivation. We help you show up, week after week.',
        icon: 'calendar-check',
      },
    ],
  },
  highlights: [
    {
      title: 'Premium equipment',
      description: 'Commercial-grade racks, plates and machines from leading brands.',
      icon: 'trophy',
    },
    {
      title: 'Qualified coaches',
      description: 'Kenzo-certified trainers at every club.',
      icon: 'shield-check',
    },
    {
      title: 'Structured programs',
      description: 'Proven programs for strength, muscle, fat loss and fitness.',
      icon: 'activity',
    },
    {
      title: '10 clubs, one standard',
      description: 'The same quality and care at every Kenzo location.',
      icon: 'users',
    },
  ],
  reasons: [
    { title: 'A plan from day one', description: 'Free assessment and a personalised program the day you join.' },
    {
      title: 'Coaching included',
      description: 'Coaches on the floor to correct form and answer questions — at no extra cost.',
    },
    {
      title: 'Results you can measure',
      description: 'Regular check-ins so you can see your progress, not just feel it.',
    },
    { title: 'A community that shows up', description: 'Members who push each other and celebrate every PR together.' },
  ],
};

export const pageHeroes: Record<PageKey, PageHeroContent> = {
  about: {
    eyebrow: 'About us',
    title: 'Train strong. Live better.',
    description: 'The story and the standards behind Kenzo Fitness.',
    image: banner('about', 'Athlete standing over a loaded barbell in a dark gym'),
  },
  programs: {
    eyebrow: 'Programs',
    title: 'Find your program.',
    description: 'Structured, coach-led training for every goal and every level.',
    image: banner('programs', 'Athlete lifting a dumbbell from the rack'),
  },
  membership: {
    eyebrow: 'Membership',
    title: 'Invest in yourself.',
    description: 'Simple plans with everything you need to train well. No hidden fees.',
    image: banner('membership', 'Rows of dumbbells on a rack'),
  },
  trainers: {
    eyebrow: 'Our coaches',
    title: 'Coached by the best.',
    description: 'Certified specialists who care about your progress as much as you do.',
    image: banner('trainers', 'Athlete performing a heavy barbell squat'),
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Start today.',
    description: 'Book a free trial, ask about membership or just come and say hello.',
    image: banner('contact', 'Athlete with chalked hands next to a loaded barbell'),
  },
  branches: {
    eyebrow: 'Branches',
    title: 'Find your club.',
    description:
      '10 clubs across Mumbai, Navi Mumbai and Pune, with timings, directions and a direct line to each team.',
    image: banner('about', 'Athlete standing over a loaded barbell in a dark gym'),
  },
  franchise: {
    eyebrow: 'Franchise',
    title: 'Own a club.',
    description: 'Partner with Kenzo Fitness and open a club in your city.',
    image: banner('contact', 'Athlete with chalked hands next to a loaded barbell'),
  },
};
