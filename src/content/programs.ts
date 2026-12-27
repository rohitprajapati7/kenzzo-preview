import type { Program } from '@/types/content';
import { responsiveImage } from '@/utils/image';

const programImage = (slug: string, alt: string) =>
  responsiveImage(`/images/programs/${slug}`, [480, 960], [4, 5], alt);

export const programs: Program[] = [
  {
    id: 'strength-training',
    slug: 'strength-training',
    title: 'Strength Training',
    summary: 'Build raw, usable strength on the big lifts with programmed progression.',
    description:
      'Squat, bench, deadlift and press, coached properly. Our strength blocks follow structured progression so you add weight to the bar week after week while keeping technique sharp and joints healthy.',
    icon: 'dumbbell',
    image: programImage('strength-training', 'Athlete gripping a loaded barbell before a deadlift'),
    highlights: ['Periodised 8-week blocks', 'Technique coaching on every lift', 'Progress tracking'],
    featured: true,
  },
  {
    id: 'personal-training',
    slug: 'personal-training',
    title: 'Personal Training',
    summary: 'One-to-one coaching built entirely around your goals, schedule and body.',
    description:
      'Work with a dedicated coach who assesses your movement, writes your program and is there for every session. The fastest, safest route to results — whether you are new to training or chasing a specific target.',
    icon: 'user-check',
    image: programImage('personal-training', 'Coach guiding a client through an assisted stretch'),
    highlights: ['Movement assessment', 'Custom program & nutrition guidance', 'Flexible session times'],
    featured: true,
  },
  {
    id: 'weight-loss',
    slug: 'weight-loss',
    title: 'Weight Loss Program',
    summary: 'Sustainable fat loss through smart training, habits and accountability.',
    description:
      'No crash diets. We combine metabolic conditioning, strength work and simple nutrition habits with regular check-ins, so the weight comes off and stays off.',
    icon: 'flame',
    image: programImage('weight-loss', 'Athlete training with heavy battle ropes'),
    highlights: ['Body composition check-ins', 'Nutrition habit coaching', 'Conditioning circuits'],
    featured: true,
  },
  {
    id: 'functional-training',
    slug: 'functional-training',
    title: 'Functional Training',
    summary: 'Move better, feel better — strength that carries into everyday life.',
    description:
      'Kettlebells, carries and bodyweight work that builds strength, mobility and coordination together. Ideal for busy professionals and anyone returning to training.',
    icon: 'move',
    image: programImage('functional-training', 'Athlete doing push-ups on dumbbells'),
    highlights: ['Mobility and core work', 'Kettlebell training', 'All fitness levels'],
  },
  {
    id: 'cardio',
    slug: 'cardio',
    title: 'Cardio Training',
    summary: 'Build an engine with structured intervals on rowers, bikes and treadmills.',
    description:
      'Heart-rate guided conditioning that improves endurance and recovery. Choose steady-state sessions or high-intensity intervals on commercial-grade cardio equipment.',
    icon: 'heart-pulse',
    image: programImage('cardio', 'Athlete training hard on a rowing machine'),
    highlights: ['Interval programming', 'Heart-rate zone training', 'Commercial cardio fleet'],
  },
  {
    id: 'group-fitness',
    slug: 'group-fitness',
    title: 'Group Classes',
    summary: 'High-energy coached classes that make showing up the easy part.',
    description:
      'Dance fitness, strength & conditioning and more, led by Kenzo trainers. Great music, real coaching and a community that keeps you accountable.',
    icon: 'users',
    image: programImage('group-fitness', 'Group fitness class training with resistance bands'),
    highlights: ['Dance fitness', 'Strength & conditioning', 'High-energy group sessions'],
  },
];
