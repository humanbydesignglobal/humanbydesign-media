// Morning messages: one short, loving nudge a day, sent by the phone itself at 8am.
// Rotates through the person's type, their authority and a shared set, so it never
// feels like the same note twice in a row. No em dashes. All types treated equally.
import type { AuthorityId, TypeId } from '../engine/hd';
import type { Lang } from '../i18n/strings';

type ByType = Record<TypeId, string[]>;
type ByAuth = Record<AuthorityId, string[]>;

export const MORNING_TITLE: Record<Lang, (name: string) => string> = {
  en: (n) => (n ? `Good morning, ${n}` : 'Good morning'),
  ar: (n) => (n ? `صباح الخير ${n}` : 'صباح الخير'),
};

export const MORNING_TYPE: Record<Lang, ByType> = {
  en: {
    Generator: [
      'Nothing to chase today. Let life ask first, then notice what your gut lights up for.',
      'A "meh" is a no. You are allowed to save your energy for what you love.',
      'Frustration is a signpost, not a failure. Where is it pointing this morning?',
      'Try answering with your body before your head today. Uh-huh or unh-unh.',
      'Small yeses count. Satisfaction is built one honest response at a time.',
      'Your energy renews itself when it goes to what you love.',
    ],
    'Manifesting Generator': [
      'Skipping steps is your gift. Just give people a heads-up before you leap.',
      'Respond first, then move fast. Both are you.',
      'Changing your mind is not flaky. It is how you find the shortcut.',
      'Many passions is the design. You do not have to pick one today.',
      'If something feels heavy, ask your gut again. Your answer is allowed to change.',
      'Speed is a gift. So is pausing long enough to feel the yes.',
    ],
    Projector: [
      'You do not have to prove your worth today. The right people will see you.',
      'Save your best insight for someone who asks. It lands so much better.',
      'Rest is part of your work. Lie down before you are exhausted, not after.',
      'You see people so clearly. Turn that same kindness inward this morning.',
      'Recognition comes. You do not have to push the door.',
      'If bitterness shows up, be gentle. It is only telling you where you gave too much.',
    ],
    Manifestor: [
      'Your spark does not need permission. A quick heads-up keeps the path clear.',
      'Inform, then go. Peace is what it feels like when nobody is in your way.',
      'You are allowed to start things and let others finish them.',
      'If anger rises today, ask: who did I forget to tell?',
      'Your energy comes in waves. Rest when the wave ends, no guilt.',
      'You were built to begin. The world needs your first move.',
    ],
    Reflector: [
      'You mirror the room. Notice where you feel good today, and go back there.',
      'No big decision needs an answer this morning. Let it come round in its own time.',
      'Feeling different from yesterday is your design, not a problem.',
      'Your environment is everything. Choose one place today that feels like you.',
      'Surprise is your sign. What delighted you lately?',
      'You are not "too sensitive". You are reading the room for all of us.',
    ],
  },
  ar: {
    Generator: [
      'ما في شي لازم تلحقه اليوم. خلّي الحياة تسألك أول، وشوف شو بيحمّسك من جوّا.',
      'الـ"مش عارف" يعني لأ. مسموح تخلّي طاقتك للشي يلّي بتحبّه.',
      'الإحباط إشارة، مش فشل. لوين عم يأشّر هالصبح؟',
      'جرّب اليوم تجاوب بجسمك قبل راسك. "اهه" أو "إمم إمم".',
      'الـ"إيه" الصغيرة بتحسب. الرضا بينبنى جواب صادق ورا جواب.',
      'طاقتك بتتجدّد لما تروح عالشي يلّي بتحبّه.',
    ],
    'Manifesting Generator': [
      'إنك تنطّ عن خطوات هيدي موهبتك. بس خبّر الناس قبل ما تنطّ.',
      'تجاوب أول، وبعدين تتحرّك بسرعة. التنين إنت.',
      'إنك تغيّر رأيك مش قلّة ثبات. هيك بتلاقي الطريق الأقصر.',
      'كتر الشغفات هوّي التصميم. مش لازم تختار واحد اليوم.',
      'إذا في شي حاسس فيه تقيل، اسأل حدسك مرّة تانية. مسموح جوابك يتغيّر.',
      'السرعة موهبة. وكمان إنك توقف شوي لتحسّ بالـ"إيه".',
    ],
    Projector: [
      'مش لازم تبرهن قيمتك اليوم. الناس الصح رح يشوفوك.',
      'خلّي أحلى نصيحة عندك لحدا يسألك. بتوصل أحلى بكتير.',
      'الراحة جزء من شغلك. استريح قبل ما تتعب، مش بعد.',
      'إنت بتشوف الناس بوضوح كبير. وجّه هالحنيّة لحالك هالصبح.',
      'التقدير جايي. مش لازم تدفش الباب.',
      'إذا طلعت المرارة، كون حنون مع حالك. هيي بس عم تقلّك وين عطيت زيادة.',
    ],
    Manifestor: [
      'شرارتك ما بدها إذن. بس خبرة صغيرة بتخلّي الطريق فاضي.',
      'خبّر، وبعدين روح. السلام هوّي لما ما حدا يوقف بطريقك.',
      'مسموح تبلّش شغلات وتخلّي غيرك يكمّلها.',
      'إذا طلع معك الغضب اليوم، اسأل حالك: مين نسيت خبّر؟',
      'طاقتك بتجي موجات. استريح لما تخلص الموجة، بلا ذنب.',
      'إنت مخلوق لتبلّش. العالم بحاجة لأوّل خطوة منّك.',
    ],
    Reflector: [
      'إنت مراية للمكان. انتبه وين بترتاح اليوم، وارجع لهونيك.',
      'ما في قرار كبير بدّه جواب هالصبح. خلّيه ياخد وقته.',
      'إنك تحسّ غير عن مبارح هيدا تصميمك، مش مشكلة.',
      'المكان يلّي إنت فيه هوّي كل شي. اختار اليوم مطرح بيشبهك.',
      'المفاجأة هيي إشارتك. شو فرّحك مؤخراً؟',
      'إنت مش "حسّاس زيادة". إنت عم تقرا الجوّ عنّا كلّنا.',
    ],
  },
};

export const MORNING_AUTH: Record<Lang, ByAuth> = {
  en: {
    Emotional: [
      'Big feeling this morning? Let it ride. Clarity comes after the wave, not on top of it.',
      'There is no truth in the now for you. Sleep on anything important.',
    ],
    Sacral: [
      'Your gut answers in sounds, not sentences. Listen for it today.',
      'If you have to talk yourself into it, your gut already said no.',
    ],
    Splenic: [
      'Trust the first quiet hit today. It speaks once, softly.',
      'If something feels off, it is allowed to be off. No reason needed.',
    ],
    'Ego Manifested': [
      'What do you actually want? Your will matters. Say it out loud.',
      'Only promise what your heart truly wants to give.',
    ],
    'Ego Projected': [
      'Ask yourself: what is in this for me? It is not selfish, it is your guidance.',
      'Your heart knows what it wants. Let your words follow it.',
    ],
    'Self-Projected': [
      'Talk it through today and listen to your own voice. The answer is in how you say it.',
      'Find someone who will just listen. You will hear yourself decide.',
    ],
    Mental: [
      'Talk it out with someone you trust, then notice where you feel good.',
      'Your clarity lives in the right place, not in your head. Where are you today?',
    ],
    Lunar: [
      'Give big decisions a full moon cycle. There is no rush in your design.',
      'Notice how a question feels in different places this month. Let the answer gather.',
    ],
  },
  ar: {
    Emotional: [
      'في شعور كبير هالصبح؟ خلّيه يمرق. الوضوح بيجي بعد الموجة، مش فوقها.',
      'ما في حقيقة باللحظة بالنسبة إلك. نام على أي شي مهم.',
    ],
    Sacral: [
      'حدسك بيجاوب بأصوات، مش بجمل. انتبهله اليوم.',
      'إذا لازم تقنع حالك فيه، يعني حدسك أصلاً قال لأ.',
    ],
    Splenic: [
      'ثق بأوّل إحساس هادي اليوم. بيحكي مرّة وحدة، وبهدوء.',
      'إذا في شي مش مريّحك، مسموح ما يكون مريّحك. ما بدّك سبب.',
    ],
    'Ego Manifested': [
      'شو بدّك فعلاً؟ إرادتك مهمّة. قولها بصوت عالي.',
      'ما توعد إلّا بالشي يلّي قلبك بدّه يعطيه.',
    ],
    'Ego Projected': [
      'اسأل حالك: شو إلي بهالشي؟ مش أنانية، هيدا دليلك.',
      'قلبك بيعرف شو بدّه. خلّي حكيك يمشي وراه.',
    ],
    'Self-Projected': [
      'احكي اليوم واسمع صوتك. الجواب بطريقة ما بتقوله.',
      'لاقي حدا بس يسمعك. رح تسمع حالك عم تقرّر.',
    ],
    Mental: [
      'احكي مع حدا بتثق فيه، وبعدين انتبه وين بتحسّ حالك منيح.',
      'الوضوح عندك بالمكان الصح، مش براسك. وين إنت اليوم؟',
    ],
    Lunar: [
      'عطي القرارات الكبيرة دورة قمر كاملة. ما في عجلة بتصميمك.',
      'انتبه كيف السؤال بيتحسّ بأماكن مختلفة هالشهر. خلّي الجواب يتجمّع.',
    ],
  },
};

export const MORNING_ALL: Record<Lang, string[]> = {
  en: [
    'You are not lazy. You are not too much. You might just be living someone else\'s design.',
    'Breathe first. You are still you before the day gets loud.',
    'Notice one thing today that is not yours to carry, and put it down.',
    'Your open centres pick up other people\'s energy. Ask: is this feeling mine?',
    'Be the experiment today, not the judge.',
    'There is no wrong way to be you.',
    'Slow mornings are allowed.',
    'Let your authority have the last word today, not the noise.',
    'You are not behind. You are on your own timing.',
    'Every type is needed. Yours included, exactly as it is.',
  ],
  ar: [
    'إنت مش كسلان. ومش زيادة عن اللزوم. يمكن بس عم تعيش تصميم حدا غيرك.',
    'تنفّس أول. إنت بعدك إنت قبل ما يعلى صوت النهار.',
    'انتبه اليوم لشي واحد مش إلك تحمله، وحطّه عنك.',
    'المراكز المفتوحة عندك بتلقط طاقة غيرك. اسأل: هالشعور إلي؟',
    'كون التجربة اليوم، مش الحَكَم.',
    'ما في طريقة غلط لتكون إنت.',
    'الصبحيّات البطيئة مسموحة.',
    'خلّي الـauthority تبعك تحكي الكلمة الأخيرة اليوم، مش الضجّة.',
    'إنت مش متأخّر. إنت ماشي على توقيتك.',
    'كل type إلو مطرحه. وتبعك كمان، متل ما هوّي.',
  ],
};

/** Picks the message for a given day: type, then authority, then shared, in a 3-day weave. */
export function morningMessage(lang: Lang, type: TypeId, auth: AuthorityId, dayIndex: number): string {
  const pools = [MORNING_TYPE[lang][type], MORNING_AUTH[lang][auth] ?? [], MORNING_ALL[lang]].filter((p) => p.length);
  const pool = pools[dayIndex % pools.length];
  return pool[Math.floor(dayIndex / pools.length) % pool.length];
}
