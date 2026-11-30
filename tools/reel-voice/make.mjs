// Makes Reel voiceovers in Cici's ElevenLabs voice.
// For every reels/voice/<slug>.txt without a matching <slug>.mp3, calls ElevenLabs and writes the mp3.
// Also writes reels/voice/voices.txt (voice names only) so sessions can see which voices exist.
import fs from 'node:fs';
import path from 'node:path';
const KEY = process.env.ELEVENLABS_API_KEY;
const DIR = 'reels/voice';
const status = [];
fs.mkdirSync(DIR, { recursive: true });
if (!KEY) { fs.writeFileSync(`${DIR}/status.txt`, 'ERROR: no ELEVENLABS_API_KEY secret\n'); process.exit(0); }
const H = { 'xi-api-key': KEY };
const vr = await fetch('https://api.elevenlabs.io/v1/voices', { headers: H });
if (!vr.ok) { fs.writeFileSync(`${DIR}/status.txt`, `ERROR: voices ${vr.status} ${await vr.text()}\n`.slice(0, 500)); process.exit(0); }
const voices = (await vr.json()).voices || [];
fs.writeFileSync(`${DIR}/voices.txt`, voices.map(v => `${v.name}\t${v.category}`).join('\n') + '\n');
const want = (process.env.REEL_VOICE_NAME || 'Cici Lebanese').trim().toLowerCase();
const voice = voices.find(v => v.name.trim().toLowerCase() === want)
  || voices.find(v => v.category === 'cloned' && v.name.toLowerCase().includes('cici'));
if (!voice) { fs.writeFileSync(`${DIR}/status.txt`, `ERROR: no voice named "${want}" (see voices.txt)\n`); process.exit(0); }
const model = process.env.REEL_VOICE_MODEL || 'eleven_multilingual_v2';
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.txt') && !['voices.txt', 'status.txt'].includes(f))) {
  const slug = f.slice(0, -4);
  const out = path.join(DIR, `${slug}.mp3`);
  if (fs.existsSync(out)) continue;
  const text = fs.readFileSync(path.join(DIR, f), 'utf8').trim();
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice.voice_id}?output_format=mp3_44100_192`, {
    method: 'POST', headers: { ...H, 'content-type': 'application/json' },
    body: JSON.stringify({ text, model_id: model, voice_settings: { stability: 0.5, similarity_boost: 0.85, style: 0.15, use_speaker_boost: true } }),
  });
  if (!r.ok) { status.push(`ERROR ${slug}: ${r.status} ${(await r.text()).slice(0, 300)}`); continue; }
  fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  status.push(`OK ${slug} voice="${voice.name}" model=${model}`);
}
fs.writeFileSync(`${DIR}/status.txt`, (status.join('\n') || `OK nothing new, voice="${voice.name}"`) + '\n');
