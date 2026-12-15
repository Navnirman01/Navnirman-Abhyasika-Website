/**
 * POST /api/contact  – Vercel serverless function.
 * Secrets come ONLY from environment variables (see .env.example). Nothing here ships to the browser.
 */
import { z } from 'zod';

interface Req {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}
interface Res {
  status(code: number): Res;
  setHeader(k: string, v: string): unknown;
  json(data: unknown): unknown;
}

const BRANCHES = ['Shakha 1', 'Shakha 2', 'No preference'] as const;
const INTERESTS = ['Seat booking', 'Fees information', 'Event enquiry', 'Girls hall', 'Other'] as const;

/** Strip HTML tags and control chars, collapse whitespace, cap length. */
const clean = (max: number) =>
  z.string().transform((s) => s.replace(/<[^>]*>/g, '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max));

const schema = z.object({
  name: clean(80).pipe(z.string().min(2)),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/),
  email: z.union([z.literal(''), z.string().trim().email().max(120)]).default(''),
  branch: z.enum(BRANCHES),
  interest: z.enum(INTERESTS),
  message: clean(800).default(''),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
  elapsedMs: z.number().optional(),
  page: z.string().max(300).optional(),
  turnstileToken: z.string().max(2048).optional(),
});
type Enquiry = z.infer<typeof schema>;

// ---------- rate limit (in-memory; per warm instance. Use Vercel KV for stricter global limits) ----------
const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW = 60 * 60 * 1000;
function limited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (arr.length >= LIMIT) { hits.set(ip, arr); return true; }
  arr.push(now);
  hits.set(ip, arr);
  return false;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export function buildEmail(d: Enquiry, whenIst: string) {
  const subject = `New Enquiry – ${d.name} – ${d.interest} – ${d.branch}`.replace(/[\r\n]/g, ' ');
  const waText = `Namaskar ${d.name}, thank you for your enquiry at Navnirman Abhyasika regarding "${d.interest}". How can we help you?`;
  const waHref = `https://wa.me/91${d.mobile}?text=${encodeURIComponent(waText)}`;
  const row = (k: string, v: string) =>
    `<tr><td style="padding:10px 14px;border-bottom:1px solid #e6ebf5;width:34%;color:#5b6b8c;font-size:13px;font-weight:600;vertical-align:top">${k}</td><td style="padding:10px 14px;border-bottom:1px solid #e6ebf5;color:#14284B;font-size:15px;vertical-align:top">${v}</td></tr>`;
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#F5F7FC;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F7FC;padding:20px 10px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#14284B;padding:22px 24px"><div style="color:#ffffff;font-size:20px;font-weight:700">नवनिर्माण अभ्यासिका</div><div style="color:#E99A32;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin-top:4px">Navnirman Abhyasika</div></td></tr>
<tr><td style="padding:24px 24px 8px"><h1 style="margin:0;font-size:22px;color:#14284B">New website enquiry</h1></td></tr>
<tr><td style="padding:8px 10px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6ebf5;border-radius:10px">
${row('Name', esc(d.name))}
${row('Mobile', `<a href="tel:+91${d.mobile}" style="color:#3767C8;text-decoration:none">+91 ${d.mobile}</a>`)}
${row('Email', d.email ? `<a href="mailto:${esc(d.email)}" style="color:#3767C8;text-decoration:none">${esc(d.email)}</a>` : '—')}
${row('Branch', esc(d.branch))}
${row('Interest', esc(d.interest))}
${row('Message', d.message ? esc(d.message).replace(/\n/g, '<br>') : '—')}
</table></td></tr>
<tr><td align="center" style="padding:24px"><a href="${waHref}" style="display:inline-block;background:#159B68;color:#ffffff;font-weight:700;font-size:15px;text-decoration:none;padding:13px 26px;border-radius:999px">Reply on WhatsApp</a></td></tr>
<tr><td style="padding:0 24px 20px;color:#5b6b8c;font-size:12px;line-height:1.6">Submitted: ${esc(whenIst)} (IST)<br>Page: ${esc(d.page ?? 'n/a')}</td></tr>
<tr><td style="background:#F5F7FC;padding:14px 24px;color:#5b6b8c;font-size:12px;text-align:center">Sent from the Navnirman Abhyasika website</td></tr>
</table></td></tr></table></body></html>`;
  const text = [
    'New website enquiry', '',
    `Name: ${d.name}`, `Mobile: +91 ${d.mobile}`, `Email: ${d.email || '—'}`, `Branch: ${d.branch}`, `Interest: ${d.interest}`, `Message: ${d.message || '—'}`, '',
    `Reply on WhatsApp: ${waHref}`, `Submitted: ${whenIst} (IST)`, `Page: ${d.page ?? 'n/a'}`, '', 'Sent from the Navnirman Abhyasika website',
  ].join('\n');
  return { subject, html, text };
}

type Mail = ReturnType<typeof buildEmail> & { to: string; from: string; replyTo?: string };

async function sendResend(m: Mail): Promise<void> {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: m.from, to: [m.to], subject: m.subject, html: m.html, text: m.text, ...(m.replyTo ? { reply_to: m.replyTo } : {}) }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
}

async function sendGmail(m: Mail): Promise<void> {
  const nodemailer = await import('nodemailer');
  const tx = nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD } });
  await tx.sendMail({ from: m.from, to: m.to, subject: m.subject, html: m.html, text: m.text, replyTo: m.replyTo });
}

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true; // feature off
  if (!token) return false;
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const j = (await r.json()) as { success?: boolean };
  return !!j.success;
}

export default async function handler(req: Req, res: Res): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); res.status(405).json({ ok: false }); return; }

  const fwd = req.headers['x-forwarded-for'];
  const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';

  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) { res.status(400).json({ ok: false, error: 'Invalid input' }); return; }
    const d = parsed.data;

    // Honeypot / too-fast submissions: pretend success so bots learn nothing.
    if (d.website || (typeof d.elapsedMs === 'number' && d.elapsedMs < 3000)) { res.status(200).json({ ok: true }); return; }
    if (limited(ip)) { res.status(429).json({ ok: false, error: 'Too many requests' }); return; }
    if (!(await verifyTurnstile(d.turnstileToken, ip))) { res.status(400).json({ ok: false, error: 'Verification failed' }); return; }

    const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
    const email = buildEmail(d, when);
    const provider = (process.env.MAIL_PROVIDER || 'resend').toLowerCase();
    const to = process.env.CONTACT_TO_EMAIL || 'navnirmanabhyasika01@gmail.com';
    const from = provider === 'gmail'
      ? `Navnirman Website <${process.env.GMAIL_USER ?? ''}>`
      : process.env.CONTACT_FROM_EMAIL || 'Navnirman Website <onboarding@resend.dev>';
    const configured = provider === 'gmail' ? !!(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) : !!process.env.RESEND_API_KEY;

    if (!configured) {
      if (process.env.VERCEL) { console.error('[contact] mail provider not configured'); res.status(500).json({ ok: false, error: 'Server error' }); return; }
      // Local dev mode: log instead of sending.
      console.log('\n[contact:dev] No mail credentials set — email NOT sent. Preview below.\n');
      console.log(`To: ${to}\nSubject: ${email.subject}\nReply-To: ${d.email || '(none)'}\n\n--- TEXT ---\n${email.text}\n\n--- HTML ---\n${email.html}\n`);
      res.status(200).json({ ok: true, dev: true });
      return;
    }

    const mail: Mail = { ...email, to, from, replyTo: d.email || undefined };
    if (provider === 'gmail') await sendGmail(mail); else await sendResend(mail);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] send failed:', err instanceof Error ? err.message : err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
}
