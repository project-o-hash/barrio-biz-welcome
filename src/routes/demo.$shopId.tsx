import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { queryOptions, useSuspenseQuery, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { z } from 'zod';
import { getSharedShop, submitBooking } from '../lib/shops.functions';
import { bookingSchema } from '../lib/shop-schema';
import { buildSiteHtml } from '../lib/site-template';
const shopQuery = (id: string) => queryOptions({ queryKey: ['shop', id], queryFn: async () => { const shop = await getSharedShop({ data: { id } }); if (!shop) throw notFound(); return shop; } });
export const Route = createFileRoute('/demo/$shopId')({
  loader: async ({ context, params }) => {
    if (!z.uuid().safeParse(params.shopId).success) throw notFound();
    await context.queryClient.ensureQueryData(shopQuery(params.shopId));
  },
  head: () => ({ meta: [{ title: 'Local Business Demo — OmniCrew AI' }, { name: 'description', content: 'Explore a local business website and request a booking.' }, { property: 'og:title', content: 'Your local business — OmniCrew AI demo' }, { property: 'og:description', content: 'Services, team, customer reviews and booking requests.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  pendingComponent: () => <p className="p-8">Loading website…</p>,
  notFoundComponent: () => <div className="p-8">This demo is unavailable. <Link to="/">Return to OmniCrew AI</Link></div>,
  errorComponent: () => <div className="p-8">The website could not load. Please check the Supabase connection and website setup. <Link to="/">Return home</Link></div>,
  component: Demo,
});
function Demo() {
  const { shopId } = Route.useParams();
  const { data: shop } = useSuspenseQuery(shopQuery(shopId));
  const send = useServerFn(submitBooking);
  const mutation = useMutation({ mutationFn: send });
  const [form, setForm] = useState({ customer: '', contact: '', service: '', when: '' });
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState('');
  const input = 'w-full rounded-lg border border-input bg-background p-3 text-foreground';
  return <main className="min-h-screen bg-background text-foreground">
    <header className="flex items-center justify-between border-b border-border p-4"><span>{shop.name} · Live Demo</span><Link to="/" className="text-accent">Powered by OmniCrew AI</Link></header>
    {shop.plan === 'premium' && <div className="p-4 text-center"><a href="#booking" className="inline-block rounded-lg bg-primary px-5 py-3 text-primary-foreground">Request a Booking</a></div>}
    <iframe title={`${shop.name} website`} srcDoc={buildSiteHtml(shop)} sandbox="allow-scripts allow-popups" className="h-[850px] w-full border-0" />
    {shop.plan === 'premium' && <section id="booking" className="scroll-mt-6 mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">Request a Booking</h1>
      <p className="my-3 text-sm text-muted-foreground">Your request is sent to the business owner. An appointment is not scheduled until the owner confirms availability.</p>
      <form className="space-y-4" onSubmit={e => { e.preventDefault(); const id = requestId || crypto.randomUUID(); setRequestId(id); const parsed = bookingSchema.omit({ test: true }).safeParse({ ...form, shopId, requestId: id }); if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Check your booking details.'); return; } setError(''); mutation.mutate({ data: parsed.data }); }}>
        {(['customer', 'contact', 'service', 'when'] as const).map(key => <label key={key} className="block"><span className="mb-1 block text-sm">{{ customer: 'Your Name', contact: 'Email or Phone', service: 'Requested Service', when: 'Preferred Date & Time' }[key]}</span><input required maxLength={key === 'service' ? 300 : key === 'contact' ? 254 : key === 'when' ? 120 : 100} className={input} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} /></label>)}
        <button disabled={mutation.isPending || !!mutation.data?.stored} className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">{mutation.isPending ? 'Sending request…' : mutation.data?.stored ? 'Request Saved' : 'Submit Booking Request'}</button>
        {mutation.data && <p role="status">{mutation.data.message}</p>}
        {(error || mutation.error) && <p role="alert" className="text-destructive">{error || (mutation.error instanceof Error ? mutation.error.message : 'The request failed.')}</p>}
      </form>
    </section>}
  </main>;
}
