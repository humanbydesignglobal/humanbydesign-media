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
    generated: { name: 'مُولَّدة (Generated)', text: 'تسير على طاقة المركز العجزي: مستدامة، وفي أفضل حالاتها حين تستجيب لما يأتيك.' },
    mg: { name: 'مُولَّدة مُبادِرة (Manifesting Generated)', text: 'طاقة المركز العجزي تذهب مباشرة إلى مركز الحلق: استجابة أولًا، ثم فعل سريع.' },
    manifested: { name: 'مُبادِرة (Manifested)', text: 'هناك محرّك متّصل بمركز الحلق، فتستطيع هذه الطاقة أن تتصرّف أو تتكلّم بمبادرة منها. وإعلام الآخرين أولًا يُبقي الطريق مفتوحًا.' },
    projected: { name: 'مُوجَّهة (Projected)', text: 'لا يصل عبرها محرّك إلى مركز الحلق. موهبتها التوجيه والاعتراف، وهي في أفضل حالاتها حين تُدعى.' },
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
    Individual: 'الدائرة الفردية: طاقة أن تكون مختلفًا. تُمكّن غيرك عبر تميّزك، وتجلب التغيير على نبضات، وكثيرًا ما تعرف دون أن تستطيع الشرح.',
    Integration: 'التكامل (Integration): قنوات تمكين الذات. طاقة للبقاء ولأن تكون نفسك تمامًا، دون أن تحتاج إلى أحد.',
    Logic: 'المنطق الجماعي: الفهم عبر الأنماط. يختبر ما ينجح ويشاركه كي يستطيع الجميع الاعتماد عليه في المستقبل.',
    Abstract: 'التجريد الجماعي: الفهم عبر التجربة. يعيش الأشياء، ويتأمّل فيها، ويشارك القصص كي يتعلّم غيره.',
    Ego: 'دائرة الأنا القبلية (Ego): الدعم، والموارد، والاتفاقات. العائلة، والعمل، والصفقات التي تُبقي الجماعة مكتفية ومتماسكة.',
    Defense: 'دائرة الدفاع القبلية: الرعاية، والحماية، والقرب. الاهتمام بمن ينتمون إليك.',
  },
};

export const ALL_CHANNEL_KEYS = CHANNELS.map(([a, b]) => `${a}-${b}`);
