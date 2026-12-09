import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type ChangeEvent } from "react";
import { buildSiteHtml, type Plan } from "../lib/site-template";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "OmniCrew AI — Your 24/7 Bilingual AI Employee" }, { name: "description", content: "Instant AI websites and a 24/7 English & Spanish AI receptionist for local businesses." }] }),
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

  const scroll = () => genRef.current?.scrollIntoView({ behavior: "smooth" });
  const up = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files ?? []).forEach((file) => {
      const r = new FileReader();
      r.onload = () => setUploads((u) => [...u, String(r.result)]);
      r.readAsDataURL(file);
    });
  };
  const generate = () => {
    const photos = [...f.photoUrls.split(/[\s,]+/).filter((u) => /^https?:\/\//.test(u)), ...uploads];
    setHtml(buildSiteHtml({ name: f.name, industry: f.industry, staff: f.staff, reviews: f.reviews, photos, email: f.email, plan }));
    setGenPlan(plan);
    setEmail(null);
  };
  const simulate = () => {
    const d = new Date(Date.now() + 86400000);
    setEmail(`To: ${f.email || "owner@example.com"}
From: OmniCrew AI Receptionist <bookings@omnicrew.ai>
Subject: ✅ New Booking Confirmed — ${f.name}

Hi ${f.name} team,

Your AI receptionist just booked a new appointment:

  Customer:  Maria Gonzalez (spoke in Spanish 🇲🇽)
  Phone:     (512) 555-0147
  Service:   ${f.industry || "Service call"}
  When:      ${d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}, 10:00 AM
  Assigned:  ${f.staff.split(",")[0]?.trim() || "Next available"}

A confirmation was also sent to the customer in their language.

— OmniCrew AI, working 24/7 for you`);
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
              <button onClick={generate} className="bg-gradient-brand shadow-glow w-full rounded-xl py-3.5 font-semibold text-primary-foreground hover:opacity-90">Generate Live Website</button>
            </div>

            <div className="min-w-0 space-y-4">
              {html ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm text-muted-foreground">{genPlan === "premium" ? "Premium preview · AI receptionist active (bottom-right)" : "Basic preview"}</span>
                    {genPlan === "premium" && (
                      <button onClick={simulate} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:opacity-90">Simulate Booking Email</button>
                    )}
                  </div>
                  {email && <pre className="overflow-auto whitespace-pre-wrap rounded-xl border border-accent/40 bg-background p-5 text-sm">{email}</pre>}
                  <div className="overflow-hidden rounded-2xl border border-border shadow-glow">
                    <div className="flex items-center gap-1.5 bg-muted px-4 py-2.5"><i className="size-3 rounded-full bg-destructive" /><i className="size-3 rounded-full bg-chart-4" /><i className="size-3 rounded-full bg-accent" /></div>
                    <iframe key={html} title="Generated website preview" srcDoc={html} className="h-[760px] w-full bg-background" sandbox="allow-scripts allow-same-origin allow-popups allow-forms" />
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
