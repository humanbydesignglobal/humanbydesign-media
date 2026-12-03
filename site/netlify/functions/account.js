// App accounts (Cici, 3 Dec 2026: "they can download and enter without signing in ... we need to fix it").
// One function, several actions (POST JSON {action, ...}):
//   email-start  {email, lang}            -> emails a 6-digit code (Resend)
//   email-verify {email, code, newsletter, lang} -> signs in / creates the account, returns {token, user}
//   apple        {identityToken, name, newsletter, lang} -> verifies Apple's token, signs in / creates, returns {token, user}
//   get          (Bearer token)           -> {user}
//   save         (Bearer) {profile, lang, newsletter} -> stores the chart, people and settings
//   signout      (Bearer)
//   delete       (Bearer)                 -> deletes the account and everything stored (Apple requires this in-app)
// Storage: Netlify Blobs store "accounts". Sessions are random tokens; only their sha256 is stored.
// New accounts are posted to the Netlify form "app-signup" (Cici sees them in Netlify, and
// submission-created.js adds newsletter yes to Beehiiv). The first saved chart is posted to "app-chart"
// and, with newsletter yes, schedules the same five welcome emails as the website.
const crypto = require('crypto');
const { getStore, connectLambda } = require('@netlify/blobs');
const { scheduleWelcome, fromRequest } = require('../lib/welcome');

const BUNDLE_ID = 'global.humanbydesign.app';
const SITE = process.env.URL || 'https://humanbydesign.global';
const FROM = process.env.MAIL_FROM || 'Cici · Human by Design <cici@humanbydesign.global>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const json = (code, body) => ({ statusCode: code, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const now = () => Date.now();

async function sendCode(email, code, lang) {
  if (!process.env.RESEND_API_KEY) throw new Error('mail_not_configured');
  const ar = lang === 'ar';
  const subject = ar ? `رمز الدخول تبعك: ${code}` : `Your sign-in code: ${code}`;
  const text = ar
    ? `أهلا،\n\nرمز الدخول على Human by Design: ${code}\nصالح لعشر دقايق. إذا ما طلبتو، فيك تتجاهل هالإيميل.\n\nسيسي`
    : `Hi,\n\nYour Human by Design sign-in code is ${code}\nIt works for 10 minutes. If you didn't ask for it, you can ignore this email.\n\nCici`;
  const html = `<!doctype html><html dir="${ar ? 'rtl' : 'ltr'}"><body style="margin:0;background:#FBF7F1;font-family:Inter,Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:460px;background:#fff;border:1px solid #E8E0D6">
<tr><td style="background:#1C1511;padding:28px 32px;color:#F4EEE6;font:500 11px Inter,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;text-align:${ar ? 'right' : 'left'}">Human by Design</td></tr>
<tr><td style="padding:32px;text-align:${ar ? 'right' : 'left'};color:#2e2620;font-size:16px;line-height:1.7">
<p style="margin:0 0 12px">${ar ? 'رمز الدخول تبعك:' : 'Your sign-in code:'}</p>
<p style="margin:0 0 18px;font:600 36px/1 Inter,Arial,sans-serif;letter-spacing:.2em;color:#C8281E" dir="ltr">${code}</p>
<p style="margin:0;color:#6b5f55;font-size:14px">${ar ? 'صالح لعشر دقايق. إذا ما طلبتو، فيك تتجاهل هالإيميل.' : 'It works for 10 minutes. If you didn\'t ask for it, you can ignore this email.'}</p>
</td></tr></table></td></tr></table></body></html>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [email], subject, text, html }),
  });
  if (!r.ok) throw new Error('mail_failed_' + r.status);
}

// Posts to a Netlify form on the site, so Cici sees it in Netlify (and submission-created.js runs).
async function postForm(name, fields) {
  try {
    const body = new URLSearchParams({ 'form-name': name, ...Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, String(v ?? '')])) });
    await fetch(SITE + '/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
  } catch (e) { console.log('form post failed', name, e.message); }
}

// Apple identity token check (RS256, Apple's published keys, audience = the app's bundle id).
let appleKeys = null, appleKeysAt = 0;
async function verifyApple(token) {
  const [h, p, s] = String(token || '').split('.');
  if (!h || !p || !s) throw new Error('bad_token');
  const header = JSON.parse(Buffer.from(h, 'base64url').toString());
  const payload = JSON.parse(Buffer.from(p, 'base64url').toString());
  if (!appleKeys || now() - appleKeysAt > 3600e3) {
    appleKeys = (await (await fetch('https://appleid.apple.com/auth/keys')).json()).keys;
    appleKeysAt = now();
  }
  const jwk = appleKeys.find((k) => k.kid === header.kid);
  if (!jwk || header.alg !== 'RS256') throw new Error('bad_key');
  const key = crypto.createPublicKey({ key: jwk, format: 'jwk' });
  const ok = crypto.verify('RSA-SHA256', Buffer.from(h + '.' + p), key, Buffer.from(s, 'base64url'));
  if (!ok) throw new Error('bad_signature');
  if (payload.iss !== 'https://appleid.apple.com') throw new Error('bad_iss');
  if (payload.aud !== BUNDLE_ID) throw new Error('bad_aud');
  if (payload.exp * 1000 < now()) throw new Error('expired');
  return { sub: payload.sub, email: payload.email ? String(payload.email).toLowerCase() : '', relay: payload.is_private_email === 'true' || payload.is_private_email === true };
}

const publicUser = (u) => ({ uid: u.uid, email: u.email, name: u.name || '', method: u.method, newsletter: !!u.newsletter, lang: u.lang, profile: u.profile || null, createdAt: u.createdAt });

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'post_only' });
  connectLambda(event);
  const store = getStore('accounts');
  let b = {};
  try { b = JSON.parse(event.body || '{}'); } catch (e) { return json(400, { error: 'bad_json' }); }
  const lang = b.lang === 'ar' ? 'ar' : 'en';

  async function newSession(u) {
    const token = crypto.randomBytes(32).toString('base64url');
    const h = sha(token);
    await store.setJSON('sess/' + h, { uid: u.uid, at: now() });
    u.sessions = [...(u.sessions || []).slice(-9), h];
    await store.setJSON('user/' + u.uid, u);
    return token;
  }
  async function createUser({ email, appleSub, method, name, newsletter }) {
    const u = { uid: crypto.randomUUID(), email: email || '', appleSub: appleSub || '', method, name: String(name || '').slice(0, 80), newsletter: !!newsletter, lang, createdAt: new Date().toISOString(), sessions: [] };
    if (u.email) await store.set('email/' + u.email, u.uid);
    if (u.appleSub) await store.set('apple/' + u.appleSub, u.uid);
    await postForm('app-signup', { email: u.email, name: u.name, method, newsletter: u.newsletter ? 'yes' : 'no', language: lang, created_at: u.createdAt, uid: u.uid });
    return u;
  }
  async function auth() {
    const m = String(event.headers.authorization || event.headers.Authorization || '').match(/^Bearer\s+(.+)$/);
    if (!m) return null;
    const s = await store.get('sess/' + sha(m[1]), { type: 'json' });
    if (!s) return null;
    const u = await store.get('user/' + s.uid, { type: 'json' });
    return u ? { u, h: sha(m[1]) } : null;
  }

  try {
    if (b.action === 'email-start') {
      const email = String(b.email || '').trim().toLowerCase();
      if (!EMAIL_RE.test(email) || email.length > 200) return json(400, { error: 'bad_email' });
      const prev = await store.get('code/' + email, { type: 'json' });
      if (prev && now() - prev.at < 45e3) return json(429, { error: 'wait' });
      const code = String(crypto.randomInt(0, 1e6)).padStart(6, '0');
      await store.setJSON('code/' + email, { h: sha(email + ':' + code), at: now(), tries: 0 });
      await sendCode(email, code, lang);
      return json(200, { ok: true });
    }

    if (b.action === 'email-verify') {
      const email = String(b.email || '').trim().toLowerCase();
      const code = String(b.code || '').replace(/\D/g, '');
      const rec = await store.get('code/' + email, { type: 'json' });
      if (!rec || now() - rec.at > 10 * 60e3) return json(400, { error: 'expired' });
      if (rec.tries >= 5) return json(400, { error: 'too_many' });
      if (rec.h !== sha(email + ':' + code)) {
        await store.setJSON('code/' + email, { ...rec, tries: rec.tries + 1 });
        return json(400, { error: 'wrong_code' });
      }
      await store.delete('code/' + email);
      const uid = await store.get('email/' + email);
      let u = uid ? await store.get('user/' + uid, { type: 'json' }) : null;
      if (!u) u = await createUser({ email, method: 'email', newsletter: b.newsletter !== false });
      const token = await newSession(u);
      return json(200, { token, user: publicUser(u) });
    }

    if (b.action === 'apple') {
      let a;
      try { a = await verifyApple(b.identityToken); } catch (e) { console.log('apple token', e.message); return json(400, { error: 'apple' }); }
      let uid = await store.get('apple/' + a.sub);
      if (!uid && a.email && !a.relay) uid = await store.get('email/' + a.email);
      let u = uid ? await store.get('user/' + uid, { type: 'json' }) : null;
      if (u && !u.appleSub) { u.appleSub = a.sub; await store.set('apple/' + a.sub, u.uid); }
      if (!u) u = await createUser({ email: a.email, appleSub: a.sub, method: a.relay ? 'apple (private email)' : 'apple', name: b.name, newsletter: b.newsletter !== false });
      const token = await newSession(u);
      return json(200, { token, user: publicUser(u) });
    }

    const who = await auth();
    if (!who) return json(401, { error: 'signed_out' });
    const { u, h } = who;

    if (b.action === 'get') return json(200, { user: publicUser(u) });

    if (b.action === 'save') {
      const p = b.profile && typeof b.profile === 'object' ? b.profile : null;
      const raw = JSON.stringify(p || {});
      if (raw.length > 200e3) return json(413, { error: 'too_big' });
      const hadMe = !!(u.profile && u.profile.me);
      u.profile = p;
      if (typeof b.newsletter === 'boolean') u.newsletter = b.newsletter;
      u.lang = lang;
      if (p && p.me && p.me.name && !u.name) u.name = String(p.me.name).slice(0, 80);
      u.updatedAt = new Date().toISOString();
      await store.setJSON('user/' + u.uid, u);
      // First chart: let Cici see it, and start the welcome emails if they said yes.
      if (!hadMe && p && p.me && b.chart) {
        const c = b.chart;
        await postForm('app-chart', {
          email: u.email, name: p.me.name, birth_date: p.me.date, birth_time: p.me.time, birth_place: p.me.place && p.me.place.name,
          country: p.me.place && p.me.place.country, language: lang, type: c.type, authority: c.authority, profile: c.profile,
          newsletter: u.newsletter ? 'yes' : 'no', uid: u.uid, submitted_at: new Date().toISOString(),
        });
        if (u.newsletter && u.email && !u.welcomed && process.env.RESEND_API_KEY) {
          const r = Buffer.from(JSON.stringify({ n: p.me.name, e: u.email, d: p.me.date, t: p.me.time, z: p.me.place && p.me.place.timezone, p: p.me.place && p.me.place.name })).toString('base64url');
          const v = fromRequest({ email: u.email, name: p.me.name, type: c.type, authority: c.authority, profile: c.profile, open: c.open, defined: c.defined, lang, r });
          if (v) {
            try { await scheduleWelcome(v, {}); u.welcomed = true; await store.setJSON('user/' + u.uid, u); } catch (e) { console.log('welcome failed', e.message); }
          }
        }
      }
      return json(200, { ok: true });
    }

    if (b.action === 'signout') {
      await store.delete('sess/' + h);
      u.sessions = (u.sessions || []).filter((x) => x !== h);
      await store.setJSON('user/' + u.uid, u);
      return json(200, { ok: true });
    }

    if (b.action === 'delete') {
      for (const s of u.sessions || []) await store.delete('sess/' + s);
      if (u.email) await store.delete('email/' + u.email);
      if (u.appleSub) await store.delete('apple/' + u.appleSub);
      await store.delete('user/' + u.uid);
      await postForm('app-signup', { email: u.email, name: u.name, method: 'DELETED ACCOUNT', newsletter: 'no', language: lang, created_at: new Date().toISOString(), uid: u.uid });
      return json(200, { ok: true });
    }

    return json(400, { error: 'unknown_action' });
  } catch (e) {
    console.log('account error', b.action, e.message);
    return json(500, { error: 'server', detail: String(e.message).slice(0, 120) });
  }
};
