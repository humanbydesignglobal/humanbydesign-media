// Called by guide.html when someone gets their free chart: schedules the five welcome emails, each built from their own chart
// (netlify/lib/welcome.js). With refresh:true and since (when they got their chart, within the last 10 days) it swaps any
// welcome emails still waiting for this person's personal ones and only schedules the steps not yet sent.
const { scheduleWelcome, fromRequest } = require('../lib/welcome');
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: '' };
  if (!process.env.RESEND_API_KEY) return { statusCode: 200, body: JSON.stringify({ ok: false, reason: 'not_configured' }) };
  let b = {};
  try { b = JSON.parse(event.body || '{}'); } catch (e) { return { statusCode: 400, body: '' }; }
  const v = fromRequest(b);
  if (!v) return { statusCode: 400, body: JSON.stringify({ ok: false }) };
  const opts = {};
  if (b.refresh) {
    const since = new Date(b.since);
    const age = Date.now() - since.getTime();
    if (isNaN(age) || age < 0 || age > 10 * 864e5) return { statusCode: 400, body: JSON.stringify({ ok: false, reason: 'since' }) };
    opts.refresh = true; opts.base = since; opts.tag = 'refresh';
  }
  const out = await scheduleWelcome(v, opts);
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: out.steps.every(x => x.ok), personal: v.tags.includes('haschart'), cancelled: out.cancelled, alreadySent: out.alreadySent.length, steps: out.steps.map(x => ({ n: x.n, ok: x.ok, at: x.at, error: x.error })) }) };
};
