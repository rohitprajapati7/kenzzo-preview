import { gymConfig } from '@/config/gym.config';
import type { Branch } from '@/types/content';

/** WhatsApp number for a branch, falling back to the gym's main number. */
export const branchWhatsApp = (branch: Branch) => branch.whatsappNumber ?? gymConfig.contact.whatsappNumber;

/** "Kenzo Fitness Vashi" */
export const branchTitle = (branch: Branch) => `${gymConfig.brand.name} ${branch.name}`;
