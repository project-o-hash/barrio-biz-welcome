import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { siteSchema, bookingSchema } from './shop-schema';
export const generateShop = createServerFn({ method: 'POST' }).inputValidator(siteSchema).handler(async ({ data }) => {
  const { generateAndSave } = await import('./shops.server'); return generateAndSave(data);
});
export const getSharedShop = createServerFn({ method: 'GET' }).inputValidator(z.object({ id: z.uuid() })).handler(async ({ data }) => {
  const { readPublicShop } = await import('./shops.server'); return readPublicShop(data.id);
});
export const submitBooking = createServerFn({ method: 'POST' }).inputValidator(bookingSchema.omit({ test: true })).handler(async ({ data }) => {
  const { book } = await import('./shops.server'); return book({ ...data, test: false });
});
export const testBooking = createServerFn({ method: 'POST' }).inputValidator(z.object({ shopId: z.uuid(), requestId: z.uuid(), email: z.email() })).handler(async ({ data }) => {
  const { book } = await import('./shops.server');
  return book({ ...data, customer: 'OmniCrew test booking', contact: data.email, service: 'Test appointment (not a real customer)', when: 'Test only — no appointment scheduled', test: true }, { email: data.email });
});
