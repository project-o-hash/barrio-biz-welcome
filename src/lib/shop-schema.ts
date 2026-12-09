import { z } from 'zod';
const text = (max: number) => z.string().trim().min(1).max(max);
export const copySchema = z.object({ headline: text(180), about: text(1800), services: z.array(z.object({ name: text(100), description: text(600) })).min(1).max(6) });
export const siteSchema = z.object({ name: text(120), industry: text(300), staff: z.string().max(1000), reviews: z.string().max(6000), photos: z.array(z.string().max(1500000).refine(v => /^https:\/\//.test(v) || /^data:image\/(png|jpeg|webp);base64,/.test(v), 'Use HTTPS image URLs or PNG, JPEG, WebP uploads')).max(6), email: z.email().max(254), plan: z.enum(['basic', 'premium']) });
export const bookingSchema = z.object({ shopId: z.uuid(), requestId: z.uuid(), customer: text(100), contact: text(254), service: text(300), when: text(120), test: z.boolean().default(false) });
export type WebsiteCopy = z.infer<typeof copySchema>;
export type Booking = z.infer<typeof bookingSchema>;
export type Shop = z.infer<typeof siteSchema> & { id: string; copy: WebsiteCopy };
export const emailSchema = z.object({ email: z.email().max(254) });
export const otpSchema = emailSchema.extend({ code: z.string().regex(/^\d{6,8}$/) });
export function assertPremium(plan: string) { if (plan !== 'premium') throw new Error('Booking emails are available on Premium only.'); }
