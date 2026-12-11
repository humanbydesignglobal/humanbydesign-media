// You two: type pairing, profile harmony, where you feel each other (open vs defined centres),
// and how to support each other's decisions. EN + Modern Standard Arabic.
import type { AuthorityId, CentreId, Chart, TypeId } from '../engine/hd';
type Lang = 'en' | 'ar';

const ORDER: TypeId[] = ['Generator', 'Manifesting Generator', 'Projector', 'Manifestor', 'Reflector'];
const PAIR: Record<string, [string, string]> = {
  "Generator|Generator": ["Two steady engines. You can build a lot together, as long as each of you responds for yourself. Ask each other yes-or-no questions, and don't let one person's yes carry both.", "محرّكان ثابتان. تستطيعان أن تبنيا الكثير معًا، ما دام كلّ منكما يستجيب لنفسه. اسألا بعضكما أسئلة جوابها نعم أو لا، ولا تدعا «نعم» شخص واحد تحمل الاثنين."],
  "Generator|Manifesting Generator": ["Similar fuel, different speed. The Manifesting Generator moves faster and skips steps; the Generator likes to go step by step. Informing each other keeps the pace kind.", "وقود متشابه وسرعة مختلفة. المُولِّد المُبادِر أسرع ويقفز فوق الخطوات، والمُولِّد يحبّ أن يمشي خطوة بخطوة. والإعلام المتبادل يُبقي الإيقاع لطيفًا."],
  "Generator|Projector": ["A classic pairing. The Projector can see how to use the Generator's energy wisely; the Generator provides the energy. It works when the Projector is invited and the Generator responds.", "ثنائي كلاسيكي. يرى المُوجِّه كيف تُستعمل طاقة المُولِّد بحكمة، والمُولِّد يقدّم الطاقة. وينجح ذلك حين يُدعى المُوجِّه ويستجيب المُولِّد."],
  "Generator|Manifestor": ["The Manifestor starts, the Generator sustains. Friction comes when the Manifestor does not inform or the Generator says yes without responding.", "المُبادِر يبدأ، والمُولِّد يستمرّ. ويأتي الاحتكاك حين لا يُعلِم المُبادِر، أو حين يقول المُولِّد «نعم» دون استجابة حقيقية."],
  "Generator|Reflector": ["The Reflector mirrors the Generator's energy, so when the Generator is satisfied, the Reflector feels it too. Give the Reflector time for big decisions.", "يعكس العاكس طاقة المُولِّد، فحين يكون المُولِّد راضيًا يشعر العاكس بذلك أيضًا. امنحا العاكس وقتًا للقرارات الكبرى."],
  "Manifesting Generator|Manifesting Generator": ["Fast, busy and full of plans. You understand each other's speed. Agree on what you are both truly responding to, or you will start ten things and finish none.", "سريعان ومشغولان ومليئان بالخطط. تفهمان سرعة بعضكما. اتّفقا على ما تستجيبان له فعلًا، وإلا بدأتما عشرة أشياء ولم تُنهيا شيئًا."],
  "Manifesting Generator|Projector": ["The Projector can guide the Manifesting Generator's many directions into one efficient path, when asked. The Manifesting Generator brings the energy the Projector lacks.", "يستطيع المُوجِّه أن يوجّه اتجاهات المُولِّد المُبادِر الكثيرة إلى طريق واحد فعّال، حين يُطلب منه ذلك. ويقدّم المُولِّد المُبادِر الطاقة التي تنقص المُوجِّه."],
  "Manifesting Generator|Manifestor": ["Two initiators. Both need to inform. When you do, you can move mountains; when you don't, you bump into each other.", "اثنان يبادران. كلاكما يحتاج إلى الإعلام. وحين تفعلان، تحرّكان الجبال، وحين لا تفعلان، تصطدمان ببعضكما."],
  "Manifesting Generator|Reflector": ["The Reflector feels the Manifesting Generator's speed intensely. Slow down for the big decisions, and enjoy the Reflector's surprise at your energy.", "يشعر العاكس بسرعة المُولِّد المُبادِر بقوة. تمهّلا في القرارات الكبرى، واستمتعا بدهشة العاكس من طاقتكما."],
  "Projector|Projector": ["Two guides. You see each other clearly and can recognise each other's gifts deeply. You both need rest, so protect it together rather than pushing each other.", "مُوجِّهان. تريان بعضكما بوضوح، وتستطيعان أن تعترفا بموهبة كلّ منكما بعمق. كلاكما يحتاج إلى الراحة، فاحمياها معًا بدل أن يدفع أحدكما الآخر."],
  "Projector|Manifestor": ["The Manifestor moves; the Projector sees how to move better. It works when the Manifestor informs and the Projector waits to be asked before guiding.", "المُبادِر يتحرّك، والمُوجِّه يرى كيف يتحرّك بشكل أفضل. وينجح ذلك حين يُعلِم المُبادِر، وينتظر المُوجِّه أن يُسأل قبل أن يوجّه."],
  "Projector|Reflector": ["Two non-energy types. You can both feel drained around busy people. Create calm spaces together, and honour each other's need for rest and time.", "نوعان غير طاقيّين. قد تشعران بالاستنزاف قرب الأشخاص المشغولين. اصنعا معًا مساحات هادئة، واحترما حاجة كلّ منكما إلى الراحة والوقت."],
  "Manifestor|Manifestor": ["Two independent forces. You give each other space naturally. Inform each other even more than you would others, or you will feel blocked.", "قوّتان مستقلّتان. تمنحان بعضكما المساحة بشكل طبيعي. أَعلِما بعضكما أكثر ممّا تفعلان مع الآخرين، وإلا ستشعران بأن أحدكما يسدّ طريق الآخر."],
  "Manifestor|Reflector": ["The Reflector feels the Manifestor's impact strongly. It goes best when the Manifestor informs early and gently, and the Reflector has time to respond.", "يشعر العاكس بأثر المُبادِر بقوة. وتسير الأمور أفضل حين يُعلِم المُبادِر باكرًا وبلطف، ويأخذ العاكس وقته في الردّ."],
  "Reflector|Reflector": ["Rare and beautiful. You both reflect your environment, so the place you share matters more than anything. Choose your home and community with care.", "ثنائي نادر وجميل. كلاكما يعكس محيطه، فالمكان الذي تتشاركانه أهمّ من أي شيء. اختارا بيتكما ومجتمعكما بعناية."],
};
export function typePair(a: TypeId, b: TypeId, lang: Lang): string {
  const [x, y] = ORDER.indexOf(a) <= ORDER.indexOf(b) ? [a, b] : [b, a];
  return PAIR[`${x}|${y}`]?.[lang === 'ar' ? 1 : 0] ?? '';
}
const HARM: Record<string, [string, string]> = {
  "same": ["You share a line ({l}). You recognise each other quickly in this part of life.", "تشتركان في الخط {l}، فتتعرّفان على بعضكما بسرعة في هذا الجانب من الحياة."],
  "1-4": ["Line 1 and line 4 are in harmony: foundation meets network. One brings depth, the other brings the people.", "الخط 1 والخط 4 في انسجام: الأساس يلتقي بالشبكة. أحدكما يجلب العمق، والآخر يجلب الناس."],
  "2-5": ["Line 2 and line 5 are in harmony: the natural talent and the one others project onto. One needs to be called out, the other knows how to call.", "الخط 2 والخط 5 في انسجام: الموهبة الطبيعية ومن يُسقط عليه الآخرون توقّعاتهم. أحدكما يحتاج إلى أن يُنادى، والآخر يعرف كيف ينادي."],
  "3-6": ["Line 3 and line 6 are in harmony: trial and error meets the role model. The 6 has already learned what the 3 is discovering.", "الخط 3 والخط 6 في انسجام: التجربة والخطأ يلتقيان بالقدوة. فالخط 6 تعلّم ما يكتشفه الخط 3 الآن."],
  "none": ["Your profile lines are different, so you approach life from different angles. That can be enriching when you stay curious about each other.", "خطوط البروفايل لديكما مختلفة، فتقتربان من الحياة من زوايا مختلفة. وهذا يُغني العلاقة حين تبقيان فضوليَّين تجاه بعضكما."],
};
export function profileHarmony(pa: string, pb: string, lang: Lang): string[] {
  const i = lang === 'ar' ? 1 : 0;
  const A = pa.split('/').map(Number), B = pb.split('/').map(Number);
  const out: string[] = [];
  const same = A.filter((l) => B.includes(l));
  same.forEach((l) => out.push(HARM.same[i].replace('{l}', String(l))));
  const pairs: [number, number][] = [[1, 4], [2, 5], [3, 6]];
  pairs.forEach(([x, y]) => {
    if ((A.includes(x) && B.includes(y)) || (A.includes(y) && B.includes(x))) out.push(HARM[`${x}-${y}`][i]);
  });
  if (!out.length) out.push(HARM.none[i]);
  return out;
}
const CEN: Record<CentreId, [string, string]> = {
  Head: ["their questions and mental pressure", "أسئلته وضغطه الذهني"],
  Ajna: ["their certainty and way of thinking", "يقينه وطريقة تفكيره"],
  Throat: ["their urge to speak and act", "رغبته في الكلام والفعل"],
  G: ["their sense of direction and identity", "إحساسه بالاتجاه والهوية"],
  Heart: ["their willpower and self-worth", "قوة إرادته وقيمته لنفسه"],
  Spleen: ["their sense of safety and wellbeing", "إحساسه بالأمان والعافية"],
  SolarPlexus: ["their emotional waves", "موجاته العاطفية"],
  Sacral: ["their life force and work energy", "طاقة حياته وعمله"],
  Root: ["their pressure and drive to get things done", "ضغطه واندفاعه لإنجاز الأشياء"],
};
/** Centres the other person defines that are open in `me`: where I feel them most. */
export function feelThem(me: Chart, them: Chart, lang: Lang, mine = false): string[] {
  const i = lang === 'ar' ? 1 : 0;
  return (Object.keys(CEN) as CentreId[]).filter((c) => !me.defined[c] && them.defined[c]).map((c) => (mine ? CEN_YOU : CEN)[c][i]);
}
const CEN_YOU: Record<CentreId, [string, string]> = {
  Head: ["your questions and mental pressure", "أسئلتك وضغطك الذهني"],
  Ajna: ["your certainty and way of thinking", "يقينك وطريقة تفكيرك"],
  Throat: ["your urge to speak and act", "رغبتك في الكلام والفعل"],
  G: ["your sense of direction and identity", "إحساسك بالاتجاه والهوية"],
  Heart: ["your willpower and self-worth", "قوة إرادتك وقيمتك لنفسك"],
  Spleen: ["your sense of safety and wellbeing", "إحساسك بالأمان والعافية"],
  SolarPlexus: ["your emotional waves", "موجاتك العاطفية"],
  Sacral: ["your life force and work energy", "طاقة حياتك وعملك"],
  Root: ["your pressure and drive to get things done", "ضغطك واندفاعك لإنجاز الأشياء"],
};
const AUTH: Record<AuthorityId, [string, string]> = {
  "Emotional": ["{n} decides through an emotional wave. Don't push for an answer the same day.", "يقرّر {n} عبر موجة عاطفية. لا تطلب جوابًا في اليوم نفسه."],
  "Sacral": ["{n} decides with the gut. Ask yes-or-no questions and listen to the first sound.", "يقرّر {n} بجسده. اطرح أسئلة جوابها نعم أو لا، وأصغِ إلى أول صوت."],
  "Splenic": ["{n} decides in the moment with instinct. Respect a quiet no, even without a reason.", "يقرّر {n} في اللحظة بالحدس. احترم «لا» الهادئة، حتى بلا سبب."],
  "Ego Manifested": ["{n} decides from the heart and willpower. Ask what they truly want, not what they should do.", "يقرّر {n} من القلب وقوة الإرادة. اسأله ماذا يريد حقًّا، لا ما يجب أن يفعل."],
  "Ego Projected": ["{n} decides from the heart, heard in their own words. Let them talk it out.", "يقرّر {n} من القلب، ويُسمَع ذلك في كلماته. دعه يتحدّث عن الأمر."],
  "Self-Projected": ["{n} finds clarity by talking and hearing their own voice. Listen without advising.", "يجد {n} الوضوح بالكلام وسماع صوته. أصغِ دون أن تنصح."],
  "Mental": ["{n} needs the right place and trusted people to talk things through. Give them both.", "يحتاج {n} إلى المكان المناسب وأشخاص يثق بهم ليتحدّث عن الأمر. امنحه الاثنين."],
  "Lunar": ["{n} needs about a month for big decisions. Be patient; it is not indecision.", "يحتاج {n} إلى نحو شهر للقرارات الكبرى. كن صبورًا، فهذا ليس ترددًا."],
};
export function supportDecision(a: AuthorityId, name: string, lang: Lang): string {
  return (AUTH[a]?.[lang === 'ar' ? 1 : 0] ?? '').replace('{n}', name);
}
const SELF: Record<AuthorityId, [string, string]> = {
  "Emotional": ["You decide through an emotional wave, so ask for time before answering.", "تقرّر أنت عبر موجة عاطفية، فاطلب وقتًا قبل أن تجيب."],
  "Sacral": ["You decide with your gut, so ask to be asked yes-or-no questions.", "تقرّر أنت بجسدك، فاطلب أن تُسأل أسئلة جوابها نعم أو لا."],
  "Splenic": ["You decide in the moment by instinct, so say your quiet no out loud.", "تقرّر أنت في اللحظة بالحدس، فقل «لا» الهادئة بصوت مسموع."],
  "Ego Manifested": ["You decide from the heart, so say what you truly want first.", "تقرّر أنت من القلب، فقل أولًا ما تريده حقًّا."],
  "Ego Projected": ["You decide from the heart through your own words, so ask to talk it out.", "تقرّر أنت من القلب عبر كلماتك، فاطلب أن تتحدّث عن الأمر."],
  "Self-Projected": ["You find clarity by hearing your own voice, so ask to be listened to, not advised.", "تجد أنت الوضوح بسماع صوتك، فاطلب أن يُصغى إليك لا أن تُنصح."],
  "Mental": ["You need the right place and trusted voices, so choose where you talk it through.", "تحتاج أنت إلى المكان المناسب وأصوات تثق بها، فاختر أين تتحدّث عن الأمر."],
  "Lunar": ["You need about a month for big decisions, so share that timeline early.", "تحتاج أنت إلى نحو شهر للقرارات الكبرى، فشارك هذا الموعد باكرًا."],
};
export function supportSelf(a: AuthorityId, lang: Lang): string {
  return SELF[a]?.[lang === 'ar' ? 1 : 0] ?? '';
}
