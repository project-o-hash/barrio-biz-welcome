import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type ChangeEvent } from "react";
import { buildSiteHtml, type Plan } from "../lib/site-template";

import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { generateShop, requestOwnerCode, verifyOwnerCode, testBooking } from "../lib/shops.functions";
import { siteSchema } from "../lib/shop-schema";
import { setOwnerToken } from "../lib/shop-auth";
import setupSql from "../../setup/external-supabase.sql?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "OmniCrew AI — Your 24/7 Bilingual AI Employee" }, { name: "description", content: "Instant AI websites and a 24/7 English & Spanish AI receptionist for local businesses." }, { property: "og:title", content: "OmniCrew AI" }, { property: "og:description", content: "Generate and share an AI business website." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Index,
});

const field = "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-hidden focus:ring-2 focus:ring-ring";

function Index() {
  const genRef = useRef<HTMLElement>(null);
  const [plan, setPlan] = useState<Plan>("premium");
  const [f, setF] = useState({
    name: "Austin Rapid Plumbing",
    industry: "24/7 Emergency Plumbing & Pipe Repair",
    staff: "Mike, Carlos, Sarah",
    reviews: "Mike showed up in 30 minutes at 2am and fixed our burst pipe. Lifesavers!\nCarlos explained everything in Spanish for my mom. Super professional.\nFair price, clean work, will call again.",
    photoUrls: "",
    email: "owner@austinrapidplumbing.com",
  });
  const [uploads, setUploads] = useState<string[]>([]);
  const [html, setHtml] = useState<string | null>(null);
  const [genPlan, setGenPlan] = useState<Plan>("basic");
  const [email, setEmail] = useState<string | null>(null);
  const [shopId, setShopId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [verified, setVerified] = useState("");
  const [error, setError] = useState("");
  const queryClient = useQueryClient();
  const generateCall = useServerFn(generateShop);
  const codeCall = useServerFn(requestOwnerCode);
  const verifyCall = useServerFn(verifyOwnerCode);
  const testCall = useServerFn(testBooking);
  const fail = (e: unknown) => setError(e instanceof Error ? e.message : "The request failed. Please check setup and try again.");
  const codeMutation = useMutation({ mutationFn: codeCall, onSuccess: () => { setError(""); setEmail("Check your owner inbox for the verification code. If your Supabase email template sends a link instead, set it to include {{ .Token }}."); }, onError: fail });
  const verifyMutation = useMutation({ mutationFn: verifyCall, onSuccess: (token) => { setOwnerToken(token); setVerified(f.email); setError(""); setEmail("Owner email verified for this session."); }, onError: fail });
  const generation = useMutation({ mutationFn: generateCall, onSuccess: (shop) => { setHtml(buildSiteHtml(shop)); setShopId(shop.id); setGenPlan(shop.plan); setEmail(null); setError(""); queryClient.invalidateQueries({ queryKey: ["shop", shop.id] }); }, onError: fail });
  const test = useMutation({ mutationFn: testCall, onSuccess: (result) => { setEmail(result.message); setError(""); }, onError: fail });

  const scroll = () => genRef.current?.scrollIntoView({ behavior: "smooth" });
  const up = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files ?? []).slice(0, 6 - uploads.length).forEach((file) => {
      if (file.size > 1000000 || !["image/png", "image/jpeg", "image/webp"].includes(file.type)) { setError("Use PNG, JPEG or WebP photos under 1 MB (up to 6)."); return; }
      const r = new FileReader();
      r.onload = () => setUploads((u) => [...u, String(r.result)]);
      r.readAsDataURL(file);
    });
  };
  const generate = () => {
    setError("");
    const parsed = siteSchema.safeParse({ name: f.name, industry: f.industry, staff: f.staff, reviews: f.reviews, photos: [...f.photoUrls.split(/[\s,]+/).filter(Boolean), ...uploads], email: f.email, plan });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check your business details."); return; }
    generation.mutate({ data: parsed.data });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold">Omni<span className="text-gradient">Crew</span> AI</span>
          <button onClick={scroll} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Try Demo Generator</button>
        </div>
      </header>

      <section className="bg-grid relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-28 text-center">
          <span className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground">Built for US local small businesses · English & Español</span>
          <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Your 24/7 Bilingual <span className="text-gradient">AI Employee</span> & Instant Website Builder
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">Launch a high-converting website in seconds, and let an AI receptionist answer customers and book jobs around the clock — in English and Spanish.</p>
          <div className="mt-10 flex justify-center gap-3">
            <button onClick={scroll} className="bg-gradient-brand shadow-glow rounded-xl px-7 py-3.5 font-semibold text-primary-foreground hover:opacity-90">Try Demo Generator</button>
            <a href="#pricing" className="rounded-xl border border-border px-7 py-3.5 font-semibold hover:bg-secondary">See Pricing</a>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-center text-4xl font-bold">Simple, transparent pricing</h2>
        <p className="mt-3 text-center text-muted-foreground">Pick the crew your business needs.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <PlanCard title="Basic" price="$99" items={["Instant AI-generated custom website", "Services, team, reviews & gallery", "Mobile-ready design"]} onClick={() => { setPlan("basic"); scroll(); }} />
          <PlanCard featured title="All-in-One Premium" price="$1,099" items={["Everything in Basic", "24/7 English & Spanish AI Receptionist", "Automated email booking confirmations", "Never miss a lead again"]} onClick={() => { setPlan("premium"); scroll(); }} />
        </div>
      </section>

      <section ref={genRef} id="generator" className="scroll-mt-20 border-t border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-4xl font-bold">AI Website Generator</h2>
          <p className="mt-2 text-muted-foreground">Fill in your details and generate a live preview.</p>
          <details className="mt-5 rounded-xl border border-border bg-card p-4">
            <summary className="cursor-pointer font-medium">First-time Supabase & email setup</summary>
            <p className="mt-3 text-sm text-muted-foreground">Before your first generation, run the SQL below in your Supabase SQL Editor. It keeps existing shops and adds copy storage and private booking delivery. Run it once only. In Authentication → Email Templates → Magic Link, include {"{{ .Token }}"} for owner verification codes.</p>
            <p className="mt-3 text-sm text-muted-foreground">The current Resend testing sender only emails your Resend account owner. Verify your own domain in Resend before emailing other business owners, then update BOOKING_FROM_EMAIL in Project Settings → Secrets.</p>
            <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap text-xs">{setupSql}</pre>
            <button className="mt-3 rounded-lg border border-border px-3 py-2 text-sm" onClick={() => navigator.clipboard.writeText(setupSql).then(() => setEmail("Setup SQL copied.")).catch(() => setError("Select and copy the SQL above."))}>Copy Setup SQL</button>
          </details>
          <div className="mt-10 grid gap-8 lg:grid-cols-[400px_minmax(0,1fr)]">
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
                {(["basic", "premium"] as const).map((p) => (
                  <button key={p} onClick={() => setPlan(p)} className={`rounded-md py-2 text-sm font-semibold ${plan === p ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                    {p === "basic" ? "Basic ($99)" : "Premium ($1,099)"}
                  </button>
                ))}
              </div>
              <L label="Business Name"><input className={field} value={f.name} onChange={up("name")} placeholder="Austin Rapid Plumbing" /></L>
              <L label="Industry / Service Type"><input className={field} value={f.industry} onChange={up("industry")} /></L>
              <L label="Staff Names (comma-separated)"><input className={field} value={f.staff} onChange={up("staff")} /></L>
              <L label="Customer Reviews (one per line)"><textarea rows={4} className={field} value={f.reviews} onChange={up("reviews")} /></L>
              <L label="Photo URLs (optional)"><textarea rows={2} className={field} value={f.photoUrls} onChange={up("photoUrls")} placeholder="https://..." /></L>
              <L label={`Or upload photos${uploads.length ? ` (${uploads.length} added)` : ""}`}><input type="file" accept="image/*" multiple onChange={onFiles} className="text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-foreground" /></L>
              <L label="Owner Email"><input type="email" className={field} value={f.email} onChange={up("email")} /></L>
              <p className="text-xs text-muted-foreground">Verify the owner inbox before saving a website. Verification lasts for this session.</p>
              <button onClick={() => { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) { setError("Enter a valid owner email address."); return; } codeMutation.mutate({ data: { email: f.email } }); }} disabled={codeMutation.isPending} className="rounded-lg border border-border px-3 py-2 text-sm">{codeMutation.isPending ? "Sending code…" : "Send Verification Code"}</button>
              <L label="Verification Code"><input className={field} value={code} onChange={e => setCode(e.target.value)} inputMode="numeric" /></L>
              <button onClick={() => { if (!/^\d{6,8}$/.test(code)) { setError("Enter the 6–8 digit code from your owner inbox."); return; } verifyMutation.mutate({ data: { email: f.email, code } }); }} disabled={verifyMutation.isPending} className="rounded-lg border border-border px-3 py-2 text-sm">Verify Owner Email</button>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              {email && !html && <p role="status" className="text-sm text-muted-foreground">{email}</p>}
              <button onClick={generate} disabled={generation.isPending || verified !== f.email} className="bg-gradient-brand shadow-glow w-full rounded-xl py-3.5 font-semibold text-primary-foreground hover:opacity-90">{generation.isPending ? "Writing and saving website…" : "Generate Live Website"}</button>
            </div>

            <div className="min-w-0 space-y-4">
              {html ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm text-muted-foreground">{genPlan === "premium" ? "Premium preview · AI receptionist active (bottom-right)" : "Basic preview"}</span>
                    {genPlan === "premium" && (
                      <button disabled={test.isPending} onClick={() => shopId && test.mutate({ data: { shopId, requestId: crypto.randomUUID() } })} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:opacity-90">{test.isPending ? "Sending…" : "Send Test Booking Email"}</button>
                    )}
                  </div>
                  {shopId && <div className="flex flex-wrap gap-3 text-sm"><Link to="/demo/$shopId" params={{ shopId }} className="text-accent underline">Open Shareable Website</Link><button onClick={() => navigator.clipboard.writeText(`${window.location.origin}/demo/${shopId}`).then(() => setEmail("Share link copied.")).catch(() => setError("Copy the link from the shareable website address bar."))} className="text-accent underline">Copy Share Link</button></div>}
                  {email && <pre className="overflow-auto whitespace-pre-wrap rounded-xl border border-accent/40 bg-background p-5 text-sm">{email}</pre>}
                  <div className="overflow-hidden rounded-2xl border border-border shadow-glow">
                    <div className="flex items-center gap-1.5 bg-muted px-4 py-2.5"><i className="size-3 rounded-full bg-destructive" /><i className="size-3 rounded-full bg-chart-4" /><i className="size-3 rounded-full bg-accent" /></div>
                    <iframe key={html} title="Generated website preview" srcDoc={html} className="h-[760px] w-full bg-background" sandbox="allow-scripts allow-popups" />
                  </div>
                </>
              ) : (
                <div className="grid h-full min-h-[500px] place-items-center rounded-2xl border border-dashed border-border text-muted-foreground">Your generated website will appear here.</div>
              )}
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 OmniCrew AI</footer>
    </div>
  );
}

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block space-y-1.5"><span className="text-sm font-medium">{label}</span>{children}</label>;
}

function PlanCard({ title, price, items, featured, onClick }: { title: string; price: string; items: string[]; featured?: boolean; onClick: () => void }) {
  return (
    <div className={`relative rounded-2xl border p-8 ${featured ? "border-primary bg-card shadow-glow" : "border-border bg-card/60"}`}>
      {featured && <span className="bg-gradient-brand absolute -top-3 right-6 rounded-full px-3 py-1 text-xs font-bold text-primary-foreground">MOST POPULAR</span>}
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-4 text-5xl font-extrabold">{price}<span className="text-base font-normal text-muted-foreground">/mo</span></p>
      <ul className="mt-6 space-y-3">{items.map((i) => <li key={i} className="flex gap-2 text-sm"><span className="text-accent">✓</span>{i}</li>)}</ul>
      <button onClick={onClick} className={`mt-8 w-full rounded-xl py-3 font-semibold ${featured ? "bg-primary text-primary-foreground" : "border border-border hover:bg-secondary"}`}>Try this plan</button>
    </div>
  );
}
