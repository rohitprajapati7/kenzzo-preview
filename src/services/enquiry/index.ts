import { createHttpEnquiryService, demoEnquiryService, type EnquiryService } from './enquiryService';

/**
 * The active enquiry service. Set `VITE_ENQUIRY_ENDPOINT` once a backend exists;
 * without it the site stays in demo mode and nothing is sent.
 */
const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;

export const enquiryService: EnquiryService = endpoint ? createHttpEnquiryService(endpoint) : demoEnquiryService;
export type { EnquiryService };
