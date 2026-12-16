// Starts a Ziina payment for a shop pre-order and returns Ziina's payment page.
// The bag is priced on the server from shop-catalog.json. The order is saved first (status "pending").
const crypto = require('crypto');
const { connectLambda } = require('@netlify/blobs');
const { PREFIX, priceBag, store } = require('../lib/shop');
const SITE = process.env.SITE_URL || 'https://humanbydesign.global';
const EMIRATES = ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];
const json = (code, o) => ({ statusCode: code, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(o) });
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'post_only' });
  if (!process.env.ZIINA_API_KEY) return json(503, { error: 'not_configured' });
  connectLambda(event);
  let b; try { b = JSON.parse(event.body || '{}'); } catch (e) { return json(400, { error: 'bad_json' }); }
  const lang = b.lang === 'ar' ? 'ar' : 'en';
  const bag = priceBag(b.items);
  const c = b.contact || {};
  const contact = {
    name: clean(c.name, 80), email: clean(c.email, 120).toLowerCase(), phone: clean(c.phone, 30),
    emirate: clean(c.emirate, 40), area: clean(c.area, 80), address: clean(c.address, 200), note: clean(c.note, 300)
  };
  if (!bag) return json(400, { error: 'bad_bag' });
  if (!contact.name || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(contact.email) || !/^[+0-9 ()-]{7,30}$/.test(contact.phone)
    || !EMIRATES.includes(contact.emirate) || !contact.area || !contact.address) return json(400, { error: 'bad_contact' });

  const ref = crypto.randomBytes(5).toString('hex');
  await store().setJSON('order/' + ref, { ref, status: 'pending', lang, lines: bag.lines, total: bag.total, contact, createdAt: new Date().toISOString() });

  const back = SITE + '/shop-thanks.html?lang=' + lang + '&o=' + ref;
  const res = await fetch('https://api-v2.ziina.com/api/payment_intent', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + process.env.ZIINA_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount: bag.total * 100, currency_code: 'AED',
      message: PREFIX + ref + ' · ' + contact.email,
      success_url: back + '&pi={PAYMENT_INTENT_ID}',
      cancel_url: SITE + '/shop.html?lang=' + lang + '#bag', failure_url: SITE + '/shop.html?lang=' + lang + '#bag',
      test: process.env.ZIINA_TEST === 'true'
    })
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.redirect_url) return json(502, { error: 'payment_unavailable' });
  return json(200, { redirect_url: j.redirect_url, ref });
};
