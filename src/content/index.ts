import type { SiteContent } from '@/types/content';
import { branches } from './branches';
import { franchise } from './franchise';
import { facilities } from './facilities';
import { faqs, membershipFaqs } from './faqs';
import { about, home, pageHeroes } from './pages';
import { planInclusions, plans } from './plans';
import { programs } from './programs';
import { stats } from './stats';
import { testimonials } from './testimonials';
import { trainers } from './trainers';

export { amenities } from './facilities';

/**
 * Single entry point for all site content. Components read from here only, so
 * content can later move to a CMS or API by changing this one module.
 */
export const content: SiteContent = {
  home,
  about,
  pageHeroes,
  programs,
  plans,
  planInclusions,
  trainers,
  testimonials,
  facilities,
  faqs,
  membershipFaqs,
  stats,
  branches,
  franchise,
};

export const findPlan = (id: string | null | undefined) => content.plans.find((p) => p.id === id);
export const findProgram = (id: string | null | undefined) => content.programs.find((p) => p.id === id);
export const findBranch = (id: string | null | undefined) => content.branches.find((b) => b.id === id);

/** True when the site should show branch pages, pickers and menus. */
export const hasBranches = content.branches.length > 1;

/** Distinct branch cities in content order. */
export const branchCities = [...new Set(content.branches.map((b) => b.city))];
