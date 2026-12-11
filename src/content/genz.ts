// Red handwritten Gen Z notes for the app (same voice as the grid and the merch:
// short, lowercase, knowing). Lebanese Arabic, written for the Arabic reader, not translated.
import type { TypeId } from '../engine/hd';

export type NoteKey =
  | 'welcome' | 'signin' | 'birth' | 'today' | 'people' | 'learn' | 'ask'
  | 'paywall' | 'lock' | 'person' | 'sky';

type Pair = { en: string; ar: string };

export const NOTES: Record<NoteKey, Pair> = {
  welcome: { en: "this one's about you", ar: 'هيدا عنّك إنت' },
  signin: { en: 'no spam. pinky promise', ar: 'ما منزعجك، وعد' },
  birth: { en: 'ask mom. seriously', ar: 'اسأل الماما، جدّ' },
  today: { en: 'screenshot this', ar: 'خود سكرين شوت' },
  people: { en: 'add your situationship', ar: 'زيد الحبيب، ولو مش رسمي' },
  learn: { en: 'no homework. promise', ar: 'بلا فروض، وعد' },
  ask: { en: 'ask the weird ones too', ar: 'اسأل حتى الأسئلة الغريبة' },
  paywall: { en: 'the good stuff lives here', ar: 'الحلو كلّو هون' },
  lock: { en: 'trust me, it gets personal', ar: 'صدّقني، بتصير شخصية' },
  person: { en: 'this explains so much', ar: 'هيدا بيفسّر كتير' },
  sky: { en: "today's vibe, decoded", ar: 'مزاج اليوم، مشروح' },
};

// Explainers: what each part of the chart means, in a few plain words
// (Cici, 5 Dec 2026: "add more of the gen z comments to more easily explain,
// e.g. the authority is how you make decisions, the 2/4 is your personality").
export type TermKey =
  | 'type' | 'strategy' | 'authority' | 'profile' | 'definition'
  | 'centres' | 'channels' | 'gates' | 'design' | 'personality';

export const TERM_NOTES: Record<TermKey, Pair> = {
  type: { en: 'your energy type', ar: 'نوع طاقتك' },
  strategy: { en: 'how things flow for you', ar: 'كيف تسير الأمور معك' },
  authority: { en: 'how you make decisions', ar: 'كيف تتّخذ قراراتك' },
  profile: { en: 'your personality, in 2 numbers', ar: 'شخصيتك في رقمين' },
  definition: { en: 'how your energy connects inside', ar: 'كيف تتّصل طاقتك في داخلك' },
  centres: { en: '9 energy hubs. coloured = yours', ar: '٩ مراكز، والملوّن منها لك' },
  channels: { en: 'your built-in talents', ar: 'مواهبك التي وُلدت بها' },
  gates: { en: '64 traits. the planets switch them on', ar: '٦٤ صفة تُشعلها الكواكب' },
  design: { en: 'red = your body, on autopilot', ar: 'الأحمر = جسدك، تلقائيًا' },
  personality: { en: 'black = the you you know', ar: 'الأسود = أنت كما تعرف نفسك' },
};

export const TYPE_NOTES: Record<TypeId, Pair> = {
  Manifestor: { en: 'main character energy', ar: 'بطل القصة، بلا منازع' },
  Generator: { en: 'your gut is never wrong', ar: 'بطنك ما بيغلط' },
  'Manifesting Generator': { en: 'plot twist: you changed your mind', ar: 'غيّرت رأيك؟ عادي' },
  Projector: { en: 'lowkey a genius', ar: 'عبقري، بس عالسكت' },
  Reflector: { en: 'the moon is your manager', ar: 'القمر هوّي المدير' },
};
