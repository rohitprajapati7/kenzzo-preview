import type { Facility } from '@/types/content';
import { responsiveImage } from '@/utils/image';

const facilityImage = (file: string, alt: string) =>
  responsiveImage(`/images/facilities/${file}`, [640, 1280], [4, 3], alt);

export const facilities: Facility[] = [
  {
    id: 'free-weights',
    title: 'Free Weights Zone',
    description: 'Dumbbells, plates and barbells for every level.',
    icon: 'dumbbell',
    image: facilityImage('free-weights', 'Rows of dumbbells on racks in the free weights zone'),
  },
  {
    id: 'strength-floor',
    title: 'Strength Floor',
    description: 'Racks, benches and plate-loaded machines.',
    icon: 'trophy',
    image: facilityImage('strength-floor', 'Bright strength floor with racks and machines'),
  },
  {
    id: 'cardio-zone',
    title: 'Cardio Zone',
    description: 'Treadmills, air bikes, rowers and stair climbers.',
    icon: 'heart-pulse',
    image: facilityImage('cardio-zone', 'Cardio zone with treadmills and training turf'),
  },
  {
    id: 'functional-area',
    title: 'Functional Area',
    description: 'Kettlebells, rigs and open training space.',
    icon: 'move',
    image: facilityImage('functional-area', 'Large functional training area with rigs and benches'),
  },
  {
    id: 'machines',
    title: 'Selectorised Machines',
    description: 'Biomechanically designed machines for every muscle group.',
    icon: 'target',
    image: facilityImage('machines', 'Line of selectorised weight machines'),
  },
  {
    id: 'recovery',
    title: 'Lockers & Recovery',
    description: 'Lockers, showers, changing rooms and yoga mats.',
    icon: 'droplets',
    image: facilityImage('dumbbell-rack', 'Close-up of a heavy dumbbell rack'),
  },
];

/** Smaller amenities without images, listed on the About page. */
export const amenities: Facility[] = [
  { id: 'ac', title: 'Air-conditioned', description: 'Comfortable, cool training floors all year.', icon: 'sparkles' },
  {
    id: 'showers',
    title: 'Showers & changing rooms',
    description: 'Freshen up before work or after training.',
    icon: 'droplets',
  },
  { id: 'lockers', title: 'Lockers', description: 'Keep your belongings safe while you train.', icon: 'shield-check' },
  { id: 'refresh', title: 'Refresh bar', description: 'Refuel after your session.', icon: 'apple' },
  { id: 'sound', title: 'Sound system', description: 'High-energy music across the floor.', icon: 'activity' },
  {
    id: 'hours',
    title: 'Long hours',
    description: '6 AM to midnight, and 24 hours at Baner and Panvel.',
    icon: 'clock',
  },
];
