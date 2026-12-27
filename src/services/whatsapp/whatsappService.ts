import { gymConfig } from '@/config/gym.config';
import { whatsappTemplates } from '@/content/whatsapp';

export type WhatsAppIntent = keyof typeof whatsappTemplates;

export interface WhatsAppContext {
  intent?: WhatsAppIntent;
  planName?: string;
  programName?: string;
  branchName?: string;
  /** Overrides the template entirely. */
  message?: string;
  /** Sends to this number (digits with country code) instead of the main one, e.g. a branch. */
  number?: string;
}

const required: Partial<Record<WhatsAppIntent, keyof WhatsAppContext>> = {
  membership: 'planName',
  program: 'programName',
  branch: 'branchName',
};

export function buildWhatsAppMessage(context: WhatsAppContext = {}) {
  const { intent = 'general', planName, programName, branchName, message } = context;
  if (message) return message;
  const needs = required[intent];
  if (needs && !context[needs]) return whatsappTemplates.general;
  return whatsappTemplates[intent]
    .replace('{plan}', planName ?? '')
    .replace('{program}', programName ?? '')
    .replace('{branch}', branchName ?? '');
}

/** Returns a `wa.me` click-to-chat link with a pre-filled message. */
export function getWhatsAppLink(context: WhatsAppContext = {}) {
  const text = encodeURIComponent(buildWhatsAppMessage(context));
  return `https://wa.me/${context.number ?? gymConfig.contact.whatsappNumber}?text=${text}`;
}

export const isWhatsAppEnabled = () => Boolean(gymConfig.contact.whatsappNumber);
