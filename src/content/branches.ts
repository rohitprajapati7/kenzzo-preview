import type { Branch } from '@/types/content';
import { responsiveImage } from '@/utils/image';

/** Stock photos stand in until Kenzo supplies photos of each club. */
const photo = (file: string) =>
  responsiveImage(`/images/facilities/${file}`, [640, 1280], [4, 3], 'Gym floor with training equipment');

const standard = [{ days: 'Every day', hours: '6:00 AM – 12:00 AM' }];
const allDay = [{ days: 'Every day', hours: 'Open 24 hours' }];

// Details from kenzofitness.co.in (Dec 2026). Branches without an address on
// their site link to Google Maps only.
export const branches: Branch[] = [
  {
    id: 'chembur',
    name: 'Chembur',
    city: 'Mumbai',
    path: '/best-gym-chembur',
    address:
      'Shrikant Chambers C, VN Purav Marg, next to R.K. Studio, beside Surya Hospital, Union Park, Chembur, Mumbai 400071',
    phone: '+91 93724 63591',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/2tXUPqrecqWsd4Rf6',
    image: photo('strength-floor'),
  },
  {
    id: 'vashi',
    name: 'Vashi',
    city: 'Navi Mumbai',
    path: '/gym-in-vashi',
    phone: '+91 89767 22977',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/PZ3x3QiGt5BsExWp8',
    image: photo('free-weights'),
  },
  {
    id: 'sanpada',
    name: 'Palm Beach',
    city: 'Navi Mumbai',
    path: '/gym-in-sanpada',
    address: 'Ground Floor, Kshitij Towers, 2/3, Palm Beach Service Road, Sector 19, Sanpada, Navi Mumbai 400705',
    phone: '+91 95209 82437',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/XriWGBz7Shj5m5fLA',
    image: photo('functional-area'),
  },
  {
    id: 'nerul',
    name: 'Nerul',
    city: 'Navi Mumbai',
    path: '/gym-in-nerul',
    phone: '+91 86554 18913',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/7AQGBCchTD9jW6GM8',
    image: photo('machines'),
  },
  {
    id: 'ghansoli',
    name: 'Ghansoli',
    city: 'Navi Mumbai',
    path: '/gym-in-ghansoli',
    phone: '+91 86554 18911',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/5sopBEZxLG4jNyAe9',
    image: photo('cardio-zone'),
  },
  {
    id: 'kharghar',
    name: 'Kharghar',
    city: 'Navi Mumbai',
    path: '/gym-in-kharghar',
    address: '4th Floor, The Pacific, Shilp Chowk, Block G, Sector 13, Kharghar, Navi Mumbai 410210',
    phone: '+91 89765 38420',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/mM3zgkSLuPz46K7h6',
    image: photo('dumbbell-rack'),
  },
  {
    id: 'ulwe',
    name: 'Ulwe',
    city: 'Navi Mumbai',
    path: '/gym-in-ulwe',
    address: 'Shop No. 10, Sunny Orchid Bliss, Sector 5, Ulwe, Navi Mumbai 410206',
    phone: '+91 91377 91011',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/ELA5ECCNZmZoKZMj9',
    image: photo('strength-floor'),
  },
  {
    id: 'panvel',
    name: 'Panvel',
    city: 'Navi Mumbai',
    path: '/gym-in-panvel',
    address: '4th Floor, MP Heights, Plot 278/4-5-6A, above Laxmi Eye Care, Old Panvel, Panvel 410206',
    phone: '+91 73044 86708',
    hours: allDay,
    mapsUrl: 'https://maps.app.goo.gl/Nb4eKAzpnRvLfJGE6',
    image: photo('free-weights'),
    highlights: ['Open 24 hours'],
  },
  {
    id: 'viman-nagar',
    name: 'Viman Nagar',
    city: 'Pune',
    path: '/gym-in-vimannagar',
    address: '405, Town Square, Symbiosis Road, Air Force Area, Viman Nagar, Pune 411014',
    phone: '+91 89768 24193',
    hours: standard,
    mapsUrl: 'https://maps.app.goo.gl/4wWEwM3b8nbH3swx9',
    image: photo('functional-area'),
  },
  {
    id: 'baner',
    name: 'Baner',
    city: 'Pune',
    path: '/gym-in-baner',
    address: '902, La Commercia, Balewadi High Street, above Trends, Lalit Estate, Baner, Pune 411069',
    phone: '+91 93708 07525',
    hours: allDay,
    mapsUrl: 'https://maps.app.goo.gl/tcihcGEspXw2VHyD8',
    image: photo('machines'),
    highlights: ['Open 24 hours'],
  },
];
