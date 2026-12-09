import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { siteSchema, bookingSchema, emailSchema, otpSchema } from './shop-schema';
import { ownerAuth } from './shop-auth';
export const requestOwnerCode = createServerFn({ method: 'POST' }).inputValidator(emailSchema).handler(async ({ data }) => {
  const { requestCode } = await import('./shops.server'); return requestCode(data.email);
});
export const verifyOwnerCode = createServerFn({ method: 'POST' }).inputValidator(otpSchema).handler(async ({ data }) => {
  const { verifyCode } = await import('./shops.server'); return verifyCode(data.email, data.code);
});
export const generateShop = createServerFn({ method: 'POST' }).middleware([ownerAuth]).inputValidator(siteSchema).handler(async ({ data, context }) => {
  const { generateAndSave } = await import('./shops.server'); return generateAndSave(data, context.owner);
});
export const getSharedShop = createServerFn({ method: 'GET' }).inputValidator(z.object({ id: z.uuid() })).handler(async ({ data }) => {
  const { readPublicShop } = await import('./shops.server'); return readPublicShop(data.id);
});
export const submitBooking = createServerFn({ method: 'POST' }).inputValidator(bookingSchema.omit({ test: true })).handler(async ({ data }) => {
  const { book } = await import('./shops.server'); return book({ ...data, test: false });
});
export const testBooking = createServerFn({ method: 'POST' }).middleware([ownerAuth]).inputValidator(z.object({ shopId: z.uuid(), requestId: z.uuid() })).handler(async ({ data, context }) => {
  const { book } = await import('./shops.server'); return book({ ...data, customer: 'OmniCrew test booking', contact: context.owner.email, service: 'Test appointment (not a real customer)', when: 'Test only — no appointment scheduled', test: true }, context.owner);
});
