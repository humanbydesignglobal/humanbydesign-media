// Human by Design shop (pre-orders, 17 Dec 2026).
// Orders are kept in Netlify Blobs, store "shop", key order/<ref>. Prices come only from shop-catalog.json.
// After Ziina confirms a payment, the buyer gets a confirmation email and Cici gets an order email (Resend, once each).
const { getStore } = require('@netlify/blobs');
const CATALOG = require('../../shop-catalog.json');

const FROM = process.env.MAIL_FROM || 'Cici · Human by Design <cici@humanbydesign.global>';
const OWNER = process.env.SHOP_ORDERS_TO || 'cici@humanbydesign.global';
const SITE = process.env.SITE_URL || 'https://humanbydesign.global';
const PREFIX = 'Shop pre-order · ';

const byId = Object.fromEntries(CATALOG.products.map(p => [p.id, p]));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function itemName(p, lang) {
  const t = CATALOG.types[p.type][lang === 'ar' ? 'ar' : 'en'];
  if (lang === 'ar') {
    if (p.kind === 'notebook') return 'دفتر ' + t;
    if (p.kind === 'tee') return 'تيشيرت ' + t + ' · ' + p.line;
    return 'قبّعة ' + t + ' · ' + p.line;
  }
  if (p.kind === 'notebook') return 'The ' + t + ' Notebook';
  if (p.kind === 'tee') return t + ' tee · ' + p.line;
  return t + ' cap · ' + p.line;
}

// Checks the bag sent by the browser against the catalogue and prices it on the server.
function priceBag(items) {
  if (!Array.isArray(items) || !items.length || items.length > 30) return null;
  const lines = []; let total = 0;
  for (const it of items) {
    const p = byId[String(it && it.id)]; const qty = Math.floor(Number(it && it.qty));
    if (!p || !(qty >= 1 && qty <= 10)) return null;
    let size = '';
    if (p.kind === 'tee') { size = String(it.size || ''); if (!CATALOG.sizes.tee.includes(size)) return null; }
    lines.push({ id: p.id, qty, size, price: p.price });
    total += p.price * qty;
  }
  return { lines, total };
}

function store() { return getStore('shop'); }

async function readIntent(pi) {
  const res = await fetch('https://api-v2.ziina.com/api/payment_intent/' + encodeURIComponent(pi), { headers: { 'Authorization': 'Bearer ' + process.env.ZIINA_API_KEY } });
  if (!res.ok) return null;
  return res.json().catch(() => null);
}

function refFromMessage(m) {
  if (typeof m !== 'string' || m.indexOf(PREFIX) !== 0) return '';
  const r = m.slice(PREFIX.length).split(' · ')[0];
  return /^[a-f0-9]{10}$/.test(r) ? r : '';
}

// Confirms an order against Ziina. Safe to call many times (page return + webhook).
async function confirm(ref, pi) {
  if (!/^[a-f0-9]{10}$/.test(ref) || !/^[A-Za-z0-9_-]{6,100}$/.test(pi) || !process.env.ZIINA_API_KEY) return { paid: false };
  const s = store();
  const o = await s.get('order/' + ref, { type: 'json' });
  if (!o) return { paid: false };
  if (o.status === 'paid' && o.pi === pi) return { paid: true, order: summary(o) };
  const j = await readIntent(pi);
  const ok = j && j.status === 'completed' && j.currency_code === 'AED' && Number(j.amount) === o.total * 100 && refFromMessage(j.message) === ref;
  if (!ok) return { paid: false, status: (j && j.status) || '' };
  o.status = 'paid'; o.pi = pi; o.paidAt = new Date().toISOString();
  await s.setJSON('order/' + ref, o);
  await Promise.all([mailBuyer(o).catch(() => {}), mailOwner(o).catch(() => {})]);
  return { paid: true, order: summary(o) };
}

function summary(o) {
  return { ref: o.ref, total: o.total, name: o.contact.name, lines: o.lines.map(l => ({ name: itemName(byId[l.id], o.lang), size: l.size, qty: l.qty })) };
}

async function send(payload, key) {
  if (!process.env.RESEND_API_KEY) return { sent: false };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify(Object.assign({ from: FROM, reply_to: OWNER }, payload))
  });
  return { sent: res.ok };
}

function rows(o, lang) {
  return o.lines.map(l => {
    const p = byId[l.id];
    const sz = l.size ? (lang === 'ar' ? ' · المقاس ' : ' · size ') + l.size : '';
    return `<tr><td style="padding:10px 0;border-bottom:1px solid #EFE3D0;font:300 15px/1.5 Inter,Arial,sans-serif;color:#2E1E1D">${esc(itemName(p, lang))}${esc(sz)} × ${l.qty}</td><td style="padding:10px 0;border-bottom:1px solid #EFE3D0;text-align:${lang === 'ar' ? 'left' : 'right'};font:500 15px Inter,Arial,sans-serif;color:#2E1E1D" dir="ltr">AED ${p.price * l.qty}</td></tr>`;
  }).join('');
}

function mailBuyer(o) {
  const ar = o.lang === 'ar', dir = ar ? 'rtl' : 'ltr', align = ar ? 'right' : 'left';
  const name = o.contact.name.split(' ')[0] || (ar ? 'صديقي' : 'friend');
  const t = ar ? {
    s: 'وصلنا طلبك المسبق · Human by Design', h: 'شكرًا لك،<br><i>' + esc(name) + '.</i>',
    p1: 'وصلنا طلبك المسبق ودفعتك. سنصنع قطعتك ضمن الدفعة القادمة، ونرسل إليك رسالة حين تُشحن.',
    p2: 'التوصيل داخل الإمارات مجّاني. وإن احتجت إلى تغيير أي شيء، ردّ على هذه الرسالة.', tot: 'المجموع', ref: 'رقم الطلب', love: 'بكل حب، سيسي'
  } : {
    s: 'Your pre-order is in · Human by Design', h: 'Thank you,<br><i>' + esc(name) + '.</i>',
    p1: "Your pre-order and payment came through. We'll make your piece in the next run and email you when it ships.",
    p2: 'Delivery in the UAE is free. If you need to change anything, just reply to this email.', tot: 'Total', ref: 'Order', love: 'With love, Cici'
  };
  const html = `<!doctype html><html lang="${ar ? 'ar' : 'en'}" dir="${dir}"><body style="margin:0;background:#F8F2E8">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F2E8"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E8DCCB">
<tr><td style="background:#5B1323;padding:40px;text-align:${align}" dir="${dir}">
<img src="${SITE}/seal-sm.png" width="44" height="45" alt="" style="display:block;margin-bottom:18px">
<p style="margin:0 0 14px;font:500 11px Inter,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#D9B77E">Human by Design · ${ar ? 'المتجر' : 'Shop'}</p>
<h1 style="margin:0;font:400 40px/1.1 'Instrument Serif',Georgia,serif;color:#F4EBDD">${t.h}</h1></td></tr>
<tr><td style="padding:32px 40px 8px;text-align:${align}" dir="${dir}">
<p style="margin:0 0 14px;font:300 16px/1.7 Inter,Arial,sans-serif;color:#2E1E1D">${t.p1}</p>
<p style="margin:0 0 22px;font:300 16px/1.7 Inter,Arial,sans-serif;color:#2E1E1D">${t.p2}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows(o, o.lang)}
<tr><td style="padding:14px 0;font:500 15px Inter,Arial,sans-serif;color:#5B1323">${t.tot}</td><td style="padding:14px 0;text-align:${ar ? 'left' : 'right'};font:500 15px Inter,Arial,sans-serif;color:#5B1323" dir="ltr">AED ${o.total}</td></tr></table>
<p style="margin:18px 0 26px;font:300 13px Inter,Arial,sans-serif;color:#6E5A52">${t.ref}: <span dir="ltr">${o.ref}</span></p>
<p style="margin:0 0 30px;font:400 30px/1 'Reenie Beanie',cursive;color:#7B1E2B">${t.love}</p></td></tr></table></td></tr></table></body></html>`;
  return send({ to: [o.contact.email], subject: t.s, html }, 'shop-buyer-' + o.ref);
}

function mailOwner(o) {
  const c = o.contact;
  const html = `<div style="font:15px/1.6 Arial,sans-serif;color:#2E1E1D">
<h2 style="font:400 26px Georgia,serif;color:#5B1323;margin:0 0 12px">New pre-order · AED ${o.total}</h2>
<p><b>Order</b> ${o.ref} · paid ${esc(o.paidAt)} · Ziina ${esc(o.pi)} · language ${o.lang}</p>
<table cellpadding="0" cellspacing="0" width="100%" style="max-width:560px">${rows(o, 'en')}</table>
<p style="margin-top:18px"><b>${esc(c.name)}</b><br>${esc(c.email)} · <span dir="ltr">${esc(c.phone)}</span><br>${esc(c.address)}<br>${esc(c.area)}, ${esc(c.emirate)}, United Arab Emirates</p>
${c.note ? '<p><b>Note:</b> ' + esc(c.note) + '</p>' : ''}</div>`;
  return send({ to: [OWNER], reply_to: c.email, subject: 'New shop pre-order · AED ' + o.total + ' · ' + c.name, html }, 'shop-owner-' + o.ref);
}

module.exports = { CATALOG, PREFIX, priceBag, store, confirm, refFromMessage };
