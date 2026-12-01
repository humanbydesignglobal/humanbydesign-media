// The 36 channels in depth (1 Dec 2026): what it is, how it plays out with other people,
// one thing to try. Plus what each circuit means and what kind of energy a channel carries.
import { CHANNELS, GATE_CENTRE, type CentreId } from '../engine/hd';
import { CH1 } from './channel-guide-1';
import { CH2 } from './channel-guide-2';

type Lang = 'en' | 'ar';
export interface ChannelText { about: string; together: string; try: string }
export interface ChannelGuide { en: ChannelText; ar: ChannelText }
export const CHANNEL_GUIDE: Record<string, ChannelGuide> = { ...CH1, ...CH2 };

export type Energy = 'generated' | 'mg' | 'manifested' | 'projected';
const MOTOR: CentreId[] = ['Heart', 'SolarPlexus', 'Root', 'Sacral'];
/** Generated: Sacral, not to the Throat. MG: Sacral to Throat. Manifested: a motor to the Throat. Projected: the rest. */
export function channelEnergy(key: string): Energy {
  const [a, b] = key.split('-').map(Number);
  const cs = [GATE_CENTRE[a], GATE_CENTRE[b]];
  const throat = cs.includes('Throat'), sacral = cs.includes('Sacral');
  if (sacral && throat) return 'mg';
  if (sacral) return 'generated';
  if (throat && cs.some((c) => MOTOR.includes(c))) return 'manifested';
  return 'projected';
}

export const ENERGY_TEXT: Record<Lang, Record<Energy, { name: string; text: string }>> = {
  en: {
    generated: { name: 'Generated', text: 'It runs on Sacral energy: sustainable, and at its best when it responds to what comes to you.' },
    mg: { name: 'Manifesting Generated', text: 'Sacral energy goes straight to the Throat: response first, then fast action.' },
    manifested: { name: 'Manifested', text: 'A motor connects to the Throat, so this energy can act or speak on its own initiative. Informing others first keeps the path clear.' },
    projected: { name: 'Projected', text: 'No motor reaches the Throat through it. Its gift is guidance and recognition, and it is at its best when it is invited.' },
  },
  ar: {
    generated: { name: 'Generated', text: 'ماشية على طاقة الـ Sacral: مستدامة، وبأحسن حالها لما تجاوب عاللي بيجيك.' },
    mg: { name: 'Manifesting Generated', text: 'طاقة الـ Sacral رايحة مباشرة عالـ Throat: جواب أوّل، وبعدين فعل سريع.' },
    manifested: { name: 'Manifested', text: 'في محرّك موصول بالـ Throat، فهالطاقة بتقدر تتصرّف أو تحكي بمبادرة منها. إنك تخبّر غيرك أوّل بيخلّي الطريق فاضي.' },
    projected: { name: 'Projected', text: 'ما في محرّك واصل للـ Throat عبرها. موهبتها التوجيه والاعتراف، وبأحسن حالها لما تنعزم.' },
  },
};

export const CIRCUIT_TEXT: Record<Lang, Record<string, string>> = {
  en: {
    Individual: 'Individual circuit: energy for being different. It empowers others through your uniqueness, brings change in pulses, and often knows without being able to explain.',
    Integration: 'Integration: the channels of self-empowerment. Energy for your own survival and for being fully yourself, without needing anyone else.',
    Logic: 'Collective Logic: understanding through patterns. It tests what works and shares it so everyone can rely on it in the future.',
    Abstract: 'Collective Abstract (Sensing): understanding through experience. It lives things, reflects on them, and shares the stories so others can learn.',
    Ego: 'Tribal Ego circuit: support, resources and agreements. Family, work and the bargains that keep a community fed and together.',
    Defense: 'Tribal Defense circuit: nurturing, protection and closeness. Caring for the people who belong to you.',
  },
  ar: {
    Individual: 'الدايرة الفرديّة: طاقة إنك تكون مختلف. بتقوّي غيرك عبر تميّزك، بتجيب التغيير بنبضات، وكتير مرّات بتعرف من دون ما تقدر تشرح.',
    Integration: 'الـ Integration: channels تقوية الذات. طاقة لبقائك وإنك تكون إنت عالآخر، من دون ما تحتاج حدا.',
    Logic: 'المنطق الجماعي: الفهم عبر الأنماط. بيجرّب شو بيمشي وبيشاركه لحتى الكل يقدر يعتمد عليه بالمستقبل.',
    Abstract: 'التجريد الجماعي: الفهم عبر التجربة. بيعيش الشغلات، بيتأمّل فيها، وبيشارك القصص لحتى غيره يتعلّم.',
    Ego: 'دايرة الـ Ego القبليّة: الدعم، الموارد والاتّفاقات. العيلة، الشغل والصفقات اللي بتخلّي الجماعة شبعانة وسوا.',
    Defense: 'دايرة الدفاع القبليّة: الرعاية، الحماية والقرب. الاهتمام بالناس اللي بينتموا إلك.',
  },
};

export const ALL_CHANNEL_KEYS = CHANNELS.map(([a, b]) => `${a}-${b}`);
