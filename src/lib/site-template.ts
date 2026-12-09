import type { WebsiteCopy } from "./shop-schema";
export type Plan = "basic" | "premium";
export interface SiteInput {
  name: string; industry: string; staff: string; reviews: string; photos: string[]; email: string; plan: Plan; copy?: WebsiteCopy;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

export function parseList(s: string, sep: RegExp) {
  return s.split(sep).map((x) => x.trim()).filter(Boolean);
}

const DIFY = `<script>
window.difyChatbotConfig = { token: '0xDPowF89VsLiF9B', baseUrl: 'https://udify.app', inputs: {}, systemVariables: {}, userVariables: {} }
</script>
<script src="https://udify.app/embed.min.js" id="0xDPowF89VsLiF9B" defer></script>
<style>
#dify-chatbot-bubble-button { background-color: #1C64F2 !important; }
#dify-chatbot-bubble-window { width: 24rem !important; height: 40rem !important; }
</style>`;

export function buildSiteHtml(i: SiteInput): string {
  const name = esc(i.name || "Your Business");
  const industry = esc(i.industry || "Local Services");
  const services = parseList(i.industry, /&|,| and /i).slice(0, 4);
  const staff = parseList(i.staff, /,/);
  const reviews = parseList(i.reviews, /\n\s*\n|\n/).slice(0, 3);
  const photos = i.photos.length ? i.photos : [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800",
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800",
  ];
  const svc = (i.copy?.services ?? (services.length ? services : ["Service Calls"]).map(name => ({ name, description: "Contact our team to discuss your needs." })))
    .map(s => `<div class="card"><div class="ic">★</div><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p></div>`).join("");
  const team = (staff.length ? staff : ["Our Team"])
    .map((s) => `<div class="card t"><div class="av">${esc(s.charAt(0).toUpperCase())}</div><h3>${esc(s)}</h3><p>Team Member</p></div>`).join("");
  const rev = (reviews.length ? reviews : ["Amazing service, highly recommend!"])
    .map((r) => `<div class="card"><div class="stars">★★★★★</div><p>“${esc(r)}”</p></div>`).join("");
  const gal = photos.map((p) => `<img src="${esc(p)}" alt="${name} photo" loading="lazy"/>`).join("");
  const premium = i.plan === "premium";
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title>
<style>
*{box-sizing:border-box;margin:0}body{font-family:system-ui,-apple-system,sans-serif;color:#0f172a;background:#fff}
.w{max-width:1040px;margin:0 auto;padding:0 24px}nav{display:flex;justify-content:space-between;align-items:center;padding:18px 0}
.logo{font-weight:800;font-size:20px;color:#1C64F2}.btn{background:#1C64F2;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:600;display:inline-block}
.hero{background:linear-gradient(135deg,#eff6ff,#ecfeff);padding:72px 0}.hero h1{font-size:44px;line-height:1.1;margin-bottom:14px}.hero p{font-size:18px;color:#475569;margin-bottom:26px;max-width:560px}
.badge{display:inline-block;background:#dbeafe;color:#1e40af;padding:6px 12px;border-radius:99px;font-size:13px;font-weight:600;margin-bottom:16px}
section{padding:60px 0}h2{font-size:30px;margin-bottom:24px}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}
.card{border:1px solid #e2e8f0;border-radius:14px;padding:22px}.card h3{margin:8px 0}.card p{color:#475569;font-size:15px;line-height:1.5}
.ic{font-size:22px;color:#1C64F2}.t{text-align:center}.av{width:64px;height:64px;border-radius:50%;background:#1C64F2;color:#fff;display:grid;place-items:center;font-size:26px;font-weight:700;margin:0 auto}
.stars{color:#f59e0b}.alt{background:#f8fafc}.gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}.gal img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px}
footer{background:#0f172a;color:#cbd5e1;padding:36px 0;text-align:center}
</style>${premium ? DIFY : ""}</head><body>
<div class="w"><nav><div class="logo">${name}</div><a class="btn" href="#contact">Book Now</a></nav></div>
<div class="hero"><div class="w"><span class="badge">${premium ? "24/7 · Hablamos Español" : "Locally owned & operated"}</span><h1>${esc(i.copy?.headline ?? i.name)}</h1><p>${industry}</p><a class="btn" href="#contact">Get a Free Quote</a></div></div>
<section><div class="w"><h2>About Us</h2><p>${esc(i.copy?.about ?? "Contact our team to learn more.")}</p></div></section>
<section><div class="w"><h2>Our Services</h2><div class="g">${svc}</div></div></section>
<section class="alt"><div class="w"><h2>Meet the Team</h2><div class="g">${team}</div></div></section>
<section><div class="w"><h2>What Customers Say</h2><div class="g">${rev}</div></div></section>
<section class="alt"><div class="w"><h2>Gallery</h2><div class="gal">${gal}</div></div></section>
<footer id="contact"><div class="w"><p><b>${name}</b> · ${industry}</p><p style="margin-top:8px">${premium ? "Chat with our AI receptionist anytime — English or Español." : "Contact us to book your appointment."}</p></div></footer>
</body></html>`;
}

export function injectEditMode(html: string): string {
  return html.replace("</body>", `<script>
(function(){
  var s=document.createElement('style');
  s.textContent='[contenteditable]{outline:1px dashed #1C64F2;outline-offset:2px;cursor:text}[contenteditable]:hover{outline:2px solid #1C64F2}[contenteditable]:focus{outline:2px solid #1C64F2;background:#eff6ff}body.editmode *{pointer-events:auto}';
  document.head.appendChild(s);
  document.body.classList.add('editmode');
  var targets=document.querySelectorAll('h1,h2,h3,p,span,a,li,b');
  targets.forEach(function(el){
    if(el.closest('.no-edit'))return;
    if(el.querySelector('img,script'))return;
    if(!el.textContent || !el.textContent.trim())return;
    el.setAttribute('contenteditable','plaintext-only');
    el.setAttribute('spellcheck','false');
  });
  document.querySelectorAll('nav a.btn').forEach(function(el){el.removeAttribute('contenteditable')});
})();
</script></body>`);
}
