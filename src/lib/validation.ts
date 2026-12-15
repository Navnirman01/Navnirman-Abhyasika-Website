import { z } from 'zod';

export const BRANCH_OPTIONS = ['Shakha 1', 'Shakha 2', 'No preference'] as const;
export const INTEREST_OPTIONS = ['Seat booking', 'Fees information', 'Event enquiry', 'Girls hall', 'Other'] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'nameReq').max(80),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, 'mobileInvalid'),
  email: z.union([z.literal(''), z.string().trim().email('emailInvalid').max(120)]),
  branch: z.enum(BRANCH_OPTIONS),
  interest: z.enum(INTEREST_OPTIONS),
  message: z.string().trim().max(800, 'msgLong'),
  consent: z.literal(true, { message: 'consentReq' }),
  website: z.string().max(0).optional(), // honeypot
});

export type ContactValues = z.infer<typeof contactSchema>;
