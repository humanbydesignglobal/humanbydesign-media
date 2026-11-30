// Welcome sequence: five teaching emails after the free chart, scheduled through Resend (see content/welcome-emails.md).
// Cici's rules: teach, never pitch (the report is only a quiet P.S. link); every email speaks to the reader's OWN design,
// never a list of every design; branded like the rest of Human by Design (espresso, paper, serif, red pen, wax seal).
const crypto = require('crypto');
const EMAILS = require('./welcome-content.json');
const PERS = require('./welcome-personal.json');
const FROM = process.env.MAIL_FROM || 'Cici · Human by Design <cici@humanbydesign.global>';
const REPLY = process.env.MAIL_REPLY_TO || 'cici@humanbydesign.global';
const SITE = process.env.SITE_URL || 'https://humanbydesign.global';
const TYPES = ['Manifestor', 'Generator', 'Manifesting Generator', 'Projector', 'Reflector'];
const CENTRES = ['Head', 'Ajna', 'Throat', 'G', 'Heart', 'Spleen', 'SolarPlexus', 'Sacral', 'Root'];
const TYPE_AR = { 'Manifestor': 'مانفستر', 'Generator': 'جنريتر', 'Manifesting Generator': 'مانفستنج جنريتر', 'Projector': 'بروجكتور', 'Reflector': 'رفلكتور' };
const AUTH = { 'Emotional': 'Emotional', 'Sacral': 'Sacral', 'Splenic': 'Splenic', 'Ego Manifested': 'Ego', 'Ego Projected': 'Ego', 'Ego': 'Ego',
  'Self-Projected': 'Self-Projected', 'Mental': 'Mental/Environmental', 'Mental/Environmental': 'Mental/Environmental', 'Lunar': 'Lunar' };
const AUTH_EN = { 'Emotional': 'Emotional', 'Sacral': 'Sacral', 'Splenic': 'Splenic', 'Ego': 'Ego', 'Self-Projected': 'Self-Projected', 'Mental/Environmental': 'Mental (Environmental)', 'Lunar': 'Lunar' };
const AUTH_AR = { 'Emotional': 'السلطة العاطفية', 'Sacral': 'سلطة السكرال', 'Splenic': 'سلطة السبلين', 'Ego': 'سلطة الإيغو', 'Self-Projected': 'سلطة الجي سنتر',
  'Mental/Environmental': 'السلطة الذهنية أو البيئية', 'Lunar': 'السلطة القمرية' };
const AR_NUM = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

// Brand
const C = { espresso: '#1C1511', paper: '#FBF7F1', card: '#FFFDF9', edge: '#F1E9DE', line: '#E6DCCF', ink: '#1A1410', body: '#3A322C', muted: '#7A6E64', cream: '#F4EEE6', red: '#B8231B', redBright: '#E2402F' };
const SERIF = "'Instrument Serif',Georgia,'Times New Roman',serif", SANS = "Inter,Helvetica,Arial,sans-serif";
const SERIF_AR = "Amiri,'Times New Roman',serif", SANS_AR = "'IBM Plex Sans Arabic',Tahoma,Arial,sans-serif";
const PEN = "'Reenie Beanie','Bradley Hand','Comic Sans MS',cursive", PEN_AR = "'Aref Ruqaa',Amiri,serif";
const NOTES = { en: ['(start here)', '(trust the gut. or the wave.)', '(look at your chart)', '(two numbers, one you)', '(see you thursday)'],
  ar: ['(بلّش من هون)', '(اسمع لجسمك)', '(افتح خريطتك)', '(رقمين، وإنت واحد)', '(منشوفك الخميس)'] };

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function secret() { return process.env.WELCOME_SECRET || process.env.RESEND_API_KEY || ''; }
function sign(s) { return crypto.createHmac('sha256', secret()).update(s).digest('base64url').slice(0, 22); }
const keep = (b, v) => !b.only || v.tags.includes(b.only);
const list = (arr, lang) => arr.map(k => PERS.centre_names[lang][k]).join(lang === 'ar' ? '، ' : ', ');

function vars(text, v, lang) {
  return text.replace(/\{name\}/g, v.name).replace(/\{type\}/g, v.type).replace(/\{type_ar\}/g, TYPE_AR[v.type] || v.type)
    .replace(/\{authority\}/g, AUTH_EN[v.auth] || v.auth).replace(/\{authority_ar\}/g, AUTH_AR[v.auth] || v.auth)
    .replace(/\{profile\}/g, v.profile ? (lang === 'ar' ? AR_NUM(v.profile) : v.profile) : '')
    .replace(/\{open_list\}/g, list(v.open || [], lang)).replace(/\{defined_list\}/g, list(v.defined || [], lang));
}
function fill(text, v, lang) {
  let t = esc(vars(text, v, lang)).replace(/&lt;br&gt;/g, '<br>');
  t = t.replace(/\*\*(.+?)\*\*/g, `<strong style="font-weight:500;color:${C.ink}">$1</strong>`);
  t = t.replace(/\[([^\]]+)\]\(\{report_link\}\)/g, (m, a) => `<a href="${esc(v.reportUrl)}" style="color:${C.red};text-decoration:underline">${a}</a>`);
  return lang === 'ar' ? '&#8207;' + t + '&#8207;' : t;
}

// The personal pieces: built from the reader's own chart, never a list of every design.
function personal(b, v, lang) {
  if (b.open) return (v.open || []).map(k => PERS.open[lang][k]);
  if (b.lines) {
    if (!v.p || !v.d) return [];
    const a = lang === 'ar' ? ['رقمك الأول', 'رقمك التاني'] : ['Your first number', 'Your second number'];
    return [`${a[0]}: ${PERS.lines[lang][v.p]}`, `${a[1]}: ${PERS.lines[lang][v.d]}`];
  }
  if (b.signature) return [PERS.signature[lang][v.type]];
  return null;
}

function section(e, lang, v) {
  const ar = lang === 'ar', dir = ar ? 'rtl' : 'ltr', align = ar ? 'right' : 'left';
  const sans = ar ? SANS_AR : SANS, pen = ar ? PEN_AR : PEN;
  const p = `margin:0 0 16px;font-family:${sans};font-weight:300;font-size:16px;line-height:1.75;color:${C.body};text-align:${align}`;
  const head = vars(e[lang].subject, v, lang);
  let h = `<p style="margin:0 0 6px;font-family:${pen};font-size:${ar ? 22 : 26}px;line-height:1.1;color:${C.red};text-align:${align}">${esc(NOTES[lang][e.n - 1])}</p>`;
  h += `<h1 style="margin:0 0 26px;font-family:${ar ? SERIF_AR : SERIF};font-weight:400;font-size:${ar ? 30 : 34}px;line-height:1.12;letter-spacing:${ar ? 0 : '-0.01em'};color:${C.ink};text-align:${align}">${(ar ? '&#8207;' : '') + esc(head)}</h1>`;
  for (const b of e[lang].blocks) {
    if (!keep(b, v)) continue;
    const cards = personal(b, v, lang);
    if (cards) {
      for (const c of cards) h += `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 14px"><tr><td dir="${dir}" style="background:${C.card};border:1px solid ${C.line};border-${ar ? 'right' : 'left'}:3px solid ${C.red};padding:16px 20px;font-family:${sans};font-weight:300;font-size:15px;line-height:1.7;color:${C.body};text-align:${align}">${fill(c, v, lang)}</td></tr></table>`;
      if (cards.length) h += '<div style="height:6px"></div>';
      continue;
    }
    if (b.ul) { h += `<ul dir="${dir}" style="margin:0 0 16px;padding-${ar ? 'right' : 'left'}:20px;font-family:${sans};font-weight:300;font-size:16px;line-height:1.75;color:${C.body};text-align:${align}">` + b.ul.map(l => `<li style="margin:0 0 6px">${fill(l, v, lang)}</li>`).join('') + '</ul>'; continue; }
    if (/^(With love|بكل حب)/.test(b.p)) {
      const [w, n] = b.p.split('<br>');
      h += `<p style="margin:8px 0 2px;${p.replace('margin:0 0 16px;', '')}">${fill(w, v, lang)}</p><p style="margin:0 0 22px;font-family:${pen};font-size:${ar ? 32 : 40}px;line-height:1;color:${C.red};text-align:${align}">${fill(n || '', v, lang)}</p>`;
      continue;
    }
    if (/^(P\.S\.|ملاحظة)/.test(b.p)) { h += `<p style="margin:0 0 8px;font-family:${sans};font-weight:300;font-size:14px;line-height:1.7;color:${C.muted};text-align:${align}">${fill(b.p, v, lang)}</p>`; continue; }
    h += `<p style="${p}">${fill(b.p, v, lang)}</p>`;
  }
  return `<tr><td style="padding:40px 40px 18px" dir="${dir}">${h}</td></tr>`;
}

function render(e, v, unsubUrl) {
  const first = v.lang === 'ar' ? 'ar' : 'en', second = first === 'ar' ? 'en' : 'ar';
  const label = second === 'ar' ? 'النسخة العربية' : 'English version';
  const seal = SITE + '/seal.png';
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;500&family=Reenie+Beanie&family=Amiri:ital@0;1&family=IBM+Plex+Sans+Arabic:wght@300;500&family=Aref+Ruqaa&display=swap" rel="stylesheet"></head>
<body style="margin:0;background:${C.edge};"><span style="display:none;font-size:1px;color:${C.edge};max-height:0;overflow:hidden">${esc(vars(e[first].preview, v, first))}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.edge}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.paper}">
<tr><td style="background:${C.espresso};padding:28px 40px">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="padding-right:14px;vertical-align:middle"><img src="${seal}" width="52" height="51" alt="" style="display:block;border:0"></td>
<td style="vertical-align:middle"><p style="margin:0;font-family:${SERIF};font-size:26px;line-height:1;color:${C.cream}">human <i>by</i> design</p>
<p style="margin:6px 0 0;font-family:${SANS};font-weight:500;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#BFB3A6">Welcome · ${e.n} of 5</p></td>
</tr></table></td></tr>
${section(e, first, v)}
<tr><td style="padding:6px 40px 0"><div style="border-top:1px solid ${C.line};font-size:0;line-height:0">&nbsp;</div>
<p style="margin:14px 0 0;font-family:${second === 'ar' ? SANS_AR : SANS};font-size:12px;letter-spacing:${second === 'ar' ? 0 : '.16em'};text-transform:uppercase;color:${C.muted};text-align:${second === 'ar' ? 'right' : 'left'}">${label}</p></td></tr>
${section(e, second, v)}
<tr><td style="background:${C.espresso};padding:30px 40px 32px">
<p style="margin:0 0 10px;font-family:${SERIF};font-size:21px;line-height:1.2;color:${C.cream}">come home to your <i>own design</i>.</p>
<p style="margin:0 0 8px;font-family:${SANS};font-weight:300;font-size:12px;line-height:1.6;color:#BFB3A6">Human Design is a tool for self-reflection. It is not medical, psychological or financial advice. Human Design was originated by Ra Uru Hu. You're getting this because you asked for your chart at <a href="${SITE}" style="color:${C.cream}">humanbydesign.global</a>. <a href="${esc(unsubUrl)}" style="color:#BFB3A6">Unsubscribe</a></p>
<p dir="rtl" style="margin:0;font-family:${SANS_AR};font-weight:300;font-size:12px;line-height:1.6;color:#BFB3A6;text-align:right">&#8207;الهيومان ديزاين أداة لتتعرّف عحالك أكتر. مش نصيحة طبية أو نفسية أو مالية. <a href="${esc(unsubUrl)}" style="color:#BFB3A6">إلغاء الاشتراك</a>&#8207;</p>
</td></tr>
</table></td></tr></table></body></html>`;
}

function plain(e, v) {
  const strip = s => s.replace(/<br>/g, '\n').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\(\{report_link\}\)/g, '$1: ' + v.reportUrl);
  const one = lang => [vars(e[lang].subject, v, lang)].concat(e[lang].blocks.filter(b => keep(b, v)).map(b => {
    const cards = personal(b, v, lang);
    if (cards) return cards.map(c => vars(c, v, lang)).join('\n\n');
    return b.ul ? b.ul.map(l => '- ' + vars(l, v, lang)).join('\n') : vars(b.p, v, lang);
  })).filter(Boolean).map(strip).join('\n\n');
  const f = v.lang === 'ar' ? ['ar', 'en'] : ['en', 'ar'];
  return one(f[0]) + '\n\n---\n\n' + one(f[1]);
}

// 9:13 am Dubai (05:13 UTC), `day` calendar days after `base` in Dubai.
function sendTime(day, base) {
  const dubai = new Date(base.getTime() + 4 * 3600e3);
  return new Date(Date.UTC(dubai.getUTCFullYear(), dubai.getUTCMonth(), dubai.getUTCDate() + day, 5, 13)).toISOString();
}

const pause = ms => new Promise(r => setTimeout(r, ms));
async function resend(path, init) {
  await pause(550); // Resend allows about 2 requests a second
  const res = await fetch('https://api.resend.com' + path, Object.assign({}, init, { headers: Object.assign({ 'Authorization': 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' }, (init && init.headers) || {}) }));
  const j = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, j };
}

// Welcome emails to this address that Resend has not sent yet (sent ones are left alone).
const WELCOME_SUBJECTS = new Set();
function knownSubject(s) { return /the one habit your design is built around|you're not bad at decisions|the parts of you that aren't actually you|why two people with the same type|from here on, it's a letter a week|العادة وحدة يلي تصميمك|الأجزاء منك يلي مش إنت|ليش اتنين من نفس النوع|من هلّق ورايح|your white shapes|the two numbers on your chart|your compass \(and what comes next\)|الأشكال البيضا عخريطتك|الرقمين عخريطتك|البوصلة تبعك/.test(s || ''); }
async function pendingWelcome(email) {
  const want = email.toLowerCase(), found = [];
  let after = null;
  for (let page = 0; page < 6; page++) {
    const r = await resend('/emails?limit=100' + (after ? '&after=' + after : ''), { method: 'GET' });
    const data = (r.j && r.j.data) || [];
    for (const m of data) {
      const to = [].concat(m.to || []).map(x => String(x).toLowerCase());
      if (to.includes(want) && knownSubject(m.subject)) found.push(m);
    }
    if (!r.j || !r.j.has_more || !data.length) break;
    after = data[data.length - 1].id;
  }
  return found;
}

// Schedules the steps still to come. base = when the person got their chart (defaults to now).
// opts.refresh: first cancel this person's welcome emails that are still waiting, and only send steps not yet sent.
async function scheduleWelcome(v, opts = {}) {
  const base = opts.base || new Date(), now = new Date();
  const report = { cancelled: 0, alreadySent: [], steps: [] };
  let skip = new Set();
  if (opts.refresh) {
    const mine = await pendingWelcome(opts.to || v.email);
    for (const m of mine) {
      if (m.last_event === 'scheduled') { const c = await resend('/emails/' + m.id + '/cancel', { method: 'POST' }); if (c.ok) report.cancelled++; }
      else report.alreadySent.push(m.subject);
    }
    // A step whose send time has already passed counts as sent.
    for (const e of EMAILS) if (new Date(sendTime(e.day, base)) <= now) skip.add(e.n);
  }
  const later = [];
  for (const e of EMAILS.slice().reverse()) {
    if (skip.has(e.n)) continue;
    const ids = later.join('.');
    const unsub = SITE + '/.netlify/functions/welcome-stop?i=' + encodeURIComponent(ids) + '&s=' + sign(ids) + '&lang=' + (v.lang === 'ar' ? 'ar' : 'en');
    const subjLang = v.lang === 'ar' ? 'ar' : 'en';
    const body = {
      from: FROM, to: [opts.to || v.email], reply_to: REPLY,
      subject: vars(e[subjLang].subject, v, subjLang),
      html: render(e, v, unsub), text: plain(e, v),
      headers: { 'List-Unsubscribe': '<' + unsub + '>', 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
      tags: [{ name: 'sequence', value: 'welcome' }, { name: 'step', value: String(e.n) }]
    };
    if (!opts.now_send) body.scheduled_at = sendTime(e.day, base);
    const key = 'welcome2-' + crypto.createHash('sha256').update((opts.to || v.email).toLowerCase() + (opts.tag || '')).digest('hex').slice(0, 24) + '-' + e.n;
    const r = await resend('/emails', { method: 'POST', headers: { 'Idempotency-Key': key }, body: JSON.stringify(body) });
    report.steps.unshift({ n: e.n, ok: r.ok, at: body.scheduled_at || 'now', error: r.ok ? undefined : (r.j.message || r.j.name) });
    if (r.ok && r.j.id) later.unshift(r.j.id);
  }
  return report;
}

// Validates a request. type/authority/profile/open come from the chart; r is the base64url birth data for the report link.
function fromRequest(b) {
  const email = String(b.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return null;
  const type = TYPES.indexOf(b.type) >= 0 ? b.type : null;
  const auth = AUTH[b.authority] || null;
  const r = String(b.r || '');
  if (!type || !auth || !/^[A-Za-z0-9_-]{20,3000}$/.test(r)) return null;
  const lang = b.lang === 'ar' ? 'ar' : 'en';
  const name = String(b.name || '').trim().split(/\s+/)[0].slice(0, 40) || (lang === 'ar' ? 'صديقي' : 'friend');
  const asList = x => (Array.isArray(x) ? x : String(x || '').split(',')).map(s => String(s).trim()).filter(s => CENTRES.includes(s));
  let open = asList(b.open), defined = asList(b.defined);
  if (type === 'Reflector' && !open.length) open = CENTRES.slice();
  if (open.length && !defined.length) defined = CENTRES.filter(k => !open.includes(k));
  const pm = String(b.profile || '').match(/^\s*([1-6])\s*\/\s*([1-6])/);
  const haschart = open.length > 0 && !!pm;
  const v = { email, name, type, auth, lang, reportUrl: SITE + '/report.html?lang=' + lang + '&r=' + r,
    open: CENTRES.filter(k => open.includes(k)), defined: CENTRES.filter(k => defined.includes(k)),
    p: pm ? pm[1] : null, d: pm ? pm[2] : null, profile: pm ? pm[1] + '/' + pm[2] : '' };
  v.tags = [type, auth, haschart ? 'haschart' : 'nochart'];
  return v;
}

module.exports = { scheduleWelcome, fromRequest, sign, render, plain, EMAILS };
