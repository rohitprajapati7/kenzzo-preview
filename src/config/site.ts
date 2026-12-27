import { content, hasBranches } from '@/content';
import { gymConfig } from './gym.config';

/** Route paths. Use these constants instead of string literals in components. */
export const paths = {
  home: '/',
  about: '/about',
  programs: '/programs',
  membership: '/membership',
  trainers: '/trainers',
  contact: '/contact',
  branches: gymConfig.routes?.branches ?? '/branches',
  franchise: gymConfig.routes?.franchise ?? '/franchise',
} as const;

/** Which optional pages exist, derived from content so empty sections never show. */
export const pageEnabled = {
  trainers: content.trainers.length > 0,
  branches: hasBranches,
  franchise: Boolean(content.franchise),
};

interface NavItem {
  label: string;
  to: string;
}

export const navItems: NavItem[] = [
  { label: 'About', to: paths.about },
  { label: 'Programs', to: paths.programs },
  { label: 'Membership', to: paths.membership },
  pageEnabled.trainers && { label: 'Trainers', to: paths.trainers },
  pageEnabled.branches && { label: 'Branches', to: paths.branches },
  pageEnabled.franchise && { label: 'Franchise', to: paths.franchise },
  { label: 'Contact', to: paths.contact },
].filter((item): item is NavItem => Boolean(item));

/** Builds a contact URL that pre-fills the enquiry form. */
export function contactHref(params: { plan?: string; program?: string; interest?: string; branch?: string } = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v && search.set(k, v));
  const qs = search.toString();
  return `${paths.contact}${qs ? `?${qs}` : ''}#enquiry`;
}

/** With many menu items the full desktop menu needs a wider screen. */
export const wideNav = navItems.length > 5;
