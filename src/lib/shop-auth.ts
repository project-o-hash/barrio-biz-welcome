import { createMiddleware } from '@tanstack/react-start';
import { getRequestHeader } from '@tanstack/react-start/server';
let browserToken = '';
export function setOwnerToken(token: string) { browserToken = token; }
export const ownerAuth = createMiddleware({ type: 'function' })
  .client(async ({ next }) => next({ headers: { Authorization: `Bearer ${browserToken}` } }))
  .server(async ({ next }) => {
    const { verifyOwner } = await import('./shops.server');
    const token = getRequestHeader('Authorization')?.replace(/^Bearer /, '') ?? '';
    const owner = await verifyOwner(token);
    return next({ context: { owner } });
  });
