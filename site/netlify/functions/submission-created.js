// Netlify runs this automatically after every verified form submission.
// For the newsletter sign-up ("signup") and the free chart ("chart-guide"),
// it adds the person to the Beehiiv newsletter, so nobody has to be added by hand.
// Needs BEEHIIV_API_KEY in Netlify's environment variables (pasted by Cici).
const PUB_ID = process.env.BEEHIIV_PUB_ID || 'pub_c8ad582e-ecf2-4e73-b34d-31d42a6e811e';
const FORMS = ['signup', 'chart-guide', 'app-signup'];

exports.handler = async (event) => {
  let payload = {};
  try { payload = JSON.parse(event.body || '{}').payload || {}; } catch (e) { return { statusCode: 200, body: '' }; }
  const form = payload.form_name;
  const data = payload.data || {};
  const email = String(data.email || '').trim().toLowerCase();
  if (!FORMS.includes(form) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { statusCode: 200, body: '' };
  // App sign-ups join the newsletter only when they left "Send me Cici's emails" ticked.
  if (form === 'app-signup' && data.newsletter !== 'yes') return { statusCode: 200, body: '' };
  if (!process.env.BEEHIIV_API_KEY) { console.log('beehiiv: BEEHIIV_API_KEY not set'); return { statusCode: 200, body: '' }; }

  try {
    const r = await fetch(`https://api.beehiiv.com/v2/publications/${PUB_ID}/subscriptions`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.BEEHIIV_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        reactivate_existing: false, // never re-subscribe someone who left
        send_welcome_email: false,
        utm_source: 'humanbydesign.global',
        utm_medium: form,
      }),
    });
    console.log('beehiiv:', form, r.status);
  } catch (e) {
    console.log('beehiiv error:', e.message);
  }
  return { statusCode: 200, body: '' };
};
