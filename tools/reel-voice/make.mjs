// Turns Cici's own recordings into her ElevenLabs voice (voice changer, speech to speech).
// For every reels/voice/raw/<slug>.<m4a|mp3|wav|ogg|aac> without reels/voice/<slug>.mp3, calls ElevenLabs and writes the mp3.
// Also: every reels/voice/<slug>.txt without <slug>.mp3 -> text to speech with model eleven_v4
// (Cici, 30 Nov 2026: eleven_multilingual_v2 was "not my voice not my accent"; eleven_v4 sounds like her).
import fs from 'node:fs';
import path from 'node:path';
const KEY = process.env.ELEVENLABS_API_KEY;
const DIR = 'reels/voice', RAW = 'reels/voice/raw';
fs.mkdirSync(RAW, { recursive: true });
const status = [];
if (!KEY) { fs.writeFileSync(`${DIR}/status.txt`, 'ERROR: no ELEVENLABS_API_KEY secret\n'); process.exit(0); }
const H = { 'xi-api-key': KEY };
const vr = await fetch('https://api.elevenlabs.io/v1/voices', { headers: H });
if (!vr.ok) { fs.writeFileSync(`${DIR}/status.txt`, `ERROR: voices ${vr.status}\n`); process.exit(0); }
const voices = (await vr.json()).voices || [];
const want = (process.env.REEL_VOICE_NAME || 'Cici').trim().toLowerCase();
const voice = voices.find(v => v.name.trim().toLowerCase() === want) || voices.find(v => v.category === 'cloned');
if (!voice) { fs.writeFileSync(`${DIR}/status.txt`, `ERROR: no voice named "${want}"\n`); process.exit(0); }
const mr = await fetch('https://api.elevenlabs.io/v1/models', { headers: H });
if (mr.ok) fs.writeFileSync(`${DIR}/models.txt`, (await mr.json()).map(m => `${m.model_id}\t${m.can_do_text_to_speech ? 'tts' : ''}`).join('\n') + '\n');
const ttsModel = process.env.REEL_VOICE_MODEL || 'eleven_v4';
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.txt') && !['status.txt', 'models.txt'].includes(f))) {
  const slug = f.slice(0, -4), out = path.join(DIR, `${slug}.mp3`);
  if (fs.existsSync(out)) continue;
  const text = fs.readFileSync(path.join(DIR, f), 'utf8').trim();
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice.voice_id}?output_format=mp3_44100_192`, { method: 'POST', headers: { ...H, 'content-type': 'application/json' }, body: JSON.stringify({ text, model_id: ttsModel }) });
  if (!r.ok) { status.push(`ERROR ${slug}: ${r.status} ${(await r.text()).slice(0, 300)}`); continue; }
  fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  status.push(`OK ${slug} voice="${voice.name}" model=${ttsModel}`);
}
const model = process.env.REEL_STS_MODEL || 'eleven_multilingual_sts_v2';
const MIME = { m4a: 'audio/mp4', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', aac: 'audio/aac', opus: 'audio/ogg' };
for (const f of fs.readdirSync(RAW)) {
  const ext = f.split('.').pop().toLowerCase(); if (!MIME[ext]) continue;
  const slug = f.slice(0, -(ext.length + 1));
  const out = path.join(DIR, `${slug}.mp3`);
  if (fs.existsSync(out)) continue;
  const fd = new FormData();
  fd.append('audio', new Blob([fs.readFileSync(path.join(RAW, f))], { type: MIME[ext] }), f);
  fd.append('model_id', model);
  fd.append('remove_background_noise', 'true');
  fd.append('voice_settings', JSON.stringify({ stability: 0.5, similarity_boost: 0.85 }));
  const r = await fetch(`https://api.elevenlabs.io/v1/speech-to-speech/${voice.voice_id}?output_format=mp3_44100_192`, { method: 'POST', headers: H, body: fd });
  if (!r.ok) { status.push(`ERROR ${slug}: ${r.status} ${(await r.text()).slice(0, 300)}`); continue; }
  fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  status.push(`OK ${slug} voice="${voice.name}" model=${model}`);
}
fs.writeFileSync(`${DIR}/status.txt`, (status.join('\n') || `OK nothing new, voice="${voice.name}"`) + '\n');
