// "Life theme" (incarnation cross) and "How you work best" (the four variables + sense).
// Standard Human Design terms; every explanation is written for Human by Design.
// English in Cici's voice; Arabic in casual Lebanese.

type Lang = 'en' | 'ar';
type Side = 'left' | 'right';

export const PURPOSE_UI: Record<Lang, {
  tabDesign: string; tabTheme: string; tabWork: string;
  crossLabel: string; crossIntro: string;
  angle: Record<'right' | 'left' | 'jux', { name: (x: string) => string; tag: string; text: string }>;
  fourGates: string; roles: [string, string][];
  workIntro: string; workNote: string;
  digestion: string; digestionSub: string; sense: string; senseSub: string;
  environment: string; environmentSub: string; perspective: string; perspectiveSub: string;
  motivation: string; motivationSub: string;
}> = {
  en: {
    tabDesign: 'Your design', tabTheme: 'Life theme', tabWork: 'How you work best',
    crossLabel: 'Your incarnation cross',
    crossIntro: 'Your life theme comes from four gates: where the Sun and Earth were when you were born, and about three months before. It isn’t a job to finish. It’s what unfolds on its own when you live by your strategy and authority, and it often comes into focus later in life.',
    angle: {
      right: { name: (x) => `Right Angle Cross of ${x}`, tag: '', text: 'A personal path. Your purpose unfolds through your own life and experiences. You don’t have to save anyone: living your design is the contribution.' },
      left: { name: (x) => `Left Angle Cross of ${x}`, tag: '', text: 'A path woven with other people. Your purpose unfolds through relationships and encounters. The people who cross your path are part of the path.' },
      jux: { name: (x) => `Juxtaposition Cross of ${x}`, tag: '', text: 'A fixed, steady path. One clear theme, lived fully and consistently, rather than many directions.' },
    },
    fourGates: 'The four gates of your cross',
    roles: [
      ['Conscious Sun', 'The light you put out. The part of you people feel most.'],
      ['Conscious Earth', 'What grounds you and brings you back to yourself.'],
      ['Unconscious Sun', 'Your body’s purpose, often clearer to others than to you.'],
      ['Unconscious Earth', 'The quiet foundation you stand on.'],
    ],
    workIntro: 'These are the finer details of your chart: how your body likes to eat, where you feel at home, how your mind takes things in and what really drives you.',
    workNote: 'They’re subtle and advanced. Try them gently, one at a time, once your strategy and authority feel natural.',
    digestion: 'Digestion', digestionSub: 'How your body likes to take things in',
    sense: 'Your strongest sense', senseSub: 'How you naturally pick up what’s true',
    environment: 'Environment', environmentSub: 'The kind of place where you feel most yourself',
    perspective: 'Perspective', perspectiveSub: 'What your mind naturally pays attention to',
    motivation: 'Motivation', motivationSub: 'What really moves you, underneath the reasons',
  },
  ar: {
    tabDesign: 'تصميمك', tabTheme: 'موضوع حياتك', tabWork: 'كيف ترتاح',
    crossLabel: 'موضوع حياتك',
    crossIntro: 'يأتي موضوع حياتك من أربع بوابات: موضع الشمس والأرض لحظة ولادتك، وقبلها بنحو ثلاثة أشهر. ليس مهمّة عليك إنجازها، بل هو ما يحدث من تلقاء نفسه حين تعيش وفق استراتيجيتك وسلطتك الداخلية، وكثيرًا ما يتّضح أكثر مع العمر.',
    angle: {
      right: { name: (x) => x, tag: 'Incarnation Cross · Right Angle', text: 'طريق شخصي. يظهر هدفك عبر حياتك وتجاربك أنت. لست مطالبًا بإنقاذ أحد: أن تعيش تصميمك هو مساهمتك.' },
      left: { name: (x) => x, tag: 'Incarnation Cross · Left Angle', text: 'طريق منسوج مع الآخرين. يظهر هدفك عبر العلاقات واللقاءات، ومن يمرّون في حياتك جزء من الطريق.' },
      jux: { name: (x) => x, tag: 'Incarnation Cross · Juxtaposition', text: 'طريق ثابت. موضوع واحد واضح تعيشه بكامله وبثبات، بدل اتجاهات متعدّدة.' },
    },
    fourGates: 'البوابات الأربع',
    roles: [
      ['شمس الشخصية الواعية', 'النور الذي تشعّه: الجزء منك الذي يشعر به الناس أكثر من غيره.'],
      ['أرض الشخصية الواعية', 'ما يثبّتك ويعيدك إلى نفسك.'],
      ['شمس التصميم اللاواعي', 'هدف جسدك، وكثيرًا ما يراه الناس قبلك.'],
      ['أرض التصميم اللاواعي', 'الأساس الهادئ الذي تقف عليه.'],
    ],
    workIntro: 'هذه التفاصيل الأدقّ في خريطتك: كيف يحبّ جسدك أن يأكل، وأين تشعر أنك في بيتك، وكيف يلتقط عقلك الأشياء، وما الذي يحرّكك فعلًا.',
    workNote: 'هذه أمور دقيقة ومتقدّمة. جرّبها برفق، واحدة تلو الأخرى، بعد أن تصبح استراتيجيتك وسلطتك الداخلية طبيعية لديك.',
    digestion: 'الهضم', digestionSub: 'كيف يحبّ جسدك أن يستقبل الطعام والأشياء',
    sense: 'أقوى حواسّك', senseSub: 'كيف تلتقط الحقيقة بطبيعتك',
    environment: 'المحيط', environmentSub: 'نوع المكان الذي تشعر فيه أنك نفسك أكثر',
    perspective: 'المنظور', perspectiveSub: 'ما ينتبه إليه عقلك بطبيعته',
    motivation: 'الدافع', motivationSub: 'ما يحرّكك فعلًا، تحت كل الأسباب',
  },
};

type Item = { name: string; text: string; sides?: Record<Side, { name: string; text: string }> };

export const DIGESTION: Record<Lang, Record<number, Item>> = {
  en: {
    1: { name: 'Appetite', text: 'Your body does best when eating follows its own rhythm rather than the clock.', sides: { left: { name: 'Consecutive', text: 'One thing at a time: a single type of food per meal, eaten in sequence.' }, right: { name: 'Alternating', text: 'Swing between eating more and eating less, depending on the day.' } } },
    2: { name: 'Taste', text: 'Your body reads food through taste and knows what suits it.', sides: { left: { name: 'Open', text: 'Variety and curiosity: let your taste explore.' }, right: { name: 'Closed', text: 'A small set of foods you trust, repeated.' } } },
    3: { name: 'Thirst', text: 'Temperature matters to how you digest.', sides: { left: { name: 'Hot', text: 'Warm foods and drinks settle you best.' }, right: { name: 'Cold', text: 'Cool or room-temperature foods and drinks suit you best.' } } },
    4: { name: 'Touch', text: 'How calm or alert you are while eating changes how well you digest.', sides: { left: { name: 'Calm', text: 'Eat somewhere quiet and settled, without rushing.' }, right: { name: 'Nervous', text: 'You can digest well on the move or with some activity around you.' } } },
    5: { name: 'Sound', text: 'The sound around you affects your digestion.', sides: { left: { name: 'High sound', text: 'Lively, noisy places can actually help you eat well.' }, right: { name: 'Low sound', text: 'Quiet surroundings help your body take things in.' } } },
    6: { name: 'Light', text: 'Light affects how you digest.', sides: { left: { name: 'Direct', text: 'Daylight and eating during the day suit you.' }, right: { name: 'Indirect', text: 'Soft light and evening meals suit you.' } } },
  },
  ar: {
    1: { name: 'الشهية', text: 'يرتاح جسدك حين يسير الطعام على إيقاعه هو، لا على الساعة.', sides: { left: { name: 'متتالٍ', text: 'شيء واحد في كل مرة: نوع واحد من الطعام في كل وجبة، صنفًا بعد صنف.' }, right: { name: 'متناوب', text: 'تتناوب بين الإكثار من الطعام والإقلال منه، بحسب اليوم.' } } },
    2: { name: 'الذوق', text: 'يقرأ جسدك الطعام من طعمه، ويعرف ما يناسبه.', sides: { left: { name: 'مفتوح', text: 'تنوّع وفضول: دع ذوقك يستكشف.' }, right: { name: 'مغلق', text: 'أطباق قليلة تثق بها وتكرّرها.' } } },
    3: { name: 'العطش', text: 'للحرارة أثر في طريقة هضمك.', sides: { left: { name: 'ساخن', text: 'الطعام والشراب الدافئان يريحانك أكثر.' }, right: { name: 'بارد', text: 'الطعام والشراب الباردان أو بحرارة الغرفة يناسبانك أكثر.' } } },
    4: { name: 'اللمس', text: 'مدى هدوئك أو يقظتك أثناء الأكل يغيّر طريقة هضمك.', sides: { left: { name: 'هادئ', text: 'كُل في مكان هادئ ومستقرّ، دون استعجال.' }, right: { name: 'متوتّر', text: 'تستطيع أن تهضم جيدًا وأنت تتحرّك أو حولك حركة.' } } },
    5: { name: 'الصوت', text: 'الصوت من حولك يؤثّر في هضمك.', sides: { left: { name: 'صوت مرتفع', text: 'الأماكن الصاخبة والحيوية قد تساعدك على الأكل جيدًا.' }, right: { name: 'صوت منخفض', text: 'الهدوء يساعد جسدك على استقبال الأشياء.' } } },
    6: { name: 'الضوء', text: 'الضوء يؤثّر في طريقة هضمك.', sides: { left: { name: 'مباشر', text: 'ضوء النهار والأكل نهارًا يناسبانك.' }, right: { name: 'غير مباشر', text: 'الضوء الخافت ووجبات المساء تناسبك.' } } },
  },
};

export const SENSE: Record<Lang, Record<number, Item>> = {
  en: {
    1: { name: 'Smell', text: 'You “sniff out” what’s right. A first impression, almost physical, tells you a lot.' },
    2: { name: 'Taste', text: 'You know things by tasting them: trying a little, then knowing.' },
    3: { name: 'Outer vision', text: 'You take in truth by watching. What you see around you speaks to you.' },
    4: { name: 'Inner vision', text: 'You see things in your mind’s eye. Images and pictures come before words.' },
    5: { name: 'Feeling', text: 'You pick up the atmosphere of a room or a person, and it’s usually right.' },
    6: { name: 'Touch', text: 'You understand through contact: being physically close, holding, doing.' },
  },
  ar: {
    1: { name: 'الشمّ', text: '«تشمّ» ما هو صحيح. الانطباع الأول، شبه الجسدي، يخبرك بالكثير.' },
    2: { name: 'الذوق', text: 'تعرف الأشياء حين تتذوّقها: تجرّب قليلًا، ثم تعرف.' },
    3: { name: 'النظر إلى الخارج', text: 'تلتقط الحقيقة بالمراقبة؛ ما تراه حولك يحدّثك.' },
    4: { name: 'النظر إلى الداخل', text: 'ترى الأشياء بعين عقلك، وتأتي الصور قبل الكلمات.' },
    5: { name: 'الإحساس', text: 'تلتقط جوّ المكان أو الشخص، وغالبًا ما تكون محقًّا.' },
    6: { name: 'اللمس', text: 'تفهم بالقرب: أن تكون قريبًا جسديًا، أن تمسك، أن تعمل بيديك.' },
  },
};

export const ENVIRONMENT: Record<Lang, Record<number, Item>> = {
  en: {
    1: { name: 'Caves', text: 'You feel safest with something solid at your back and a clear view of who comes in.', sides: { left: { name: 'Selective', text: 'Choose a few trusted people and spaces.' }, right: { name: 'Blending', text: 'You can settle into many spaces, as long as you feel protected.' } } },
    2: { name: 'Markets', text: 'You come alive where there’s exchange: people, trade, buzz.', sides: { left: { name: 'Internal', text: 'A market of your own: your shop, your studio, your people coming to you.' }, right: { name: 'External', text: 'Out in the world, moving between markets.' } } },
    3: { name: 'Kitchens', text: 'You thrive where things are made, mixed and transformed.', sides: { left: { name: 'Wet', text: 'Moist, warm, close places feel right.' }, right: { name: 'Dry', text: 'Clean, dry, airy places feel right.' } } },
    4: { name: 'Mountains', text: 'You do best with height and perspective: places where you can see far.', sides: { left: { name: 'Active', text: 'Lively heights: busy rooftops, energetic high places.' }, right: { name: 'Passive', text: 'Quiet heights where you can rest and observe.' } } },
    5: { name: 'Valleys', text: 'You feel at home in sheltered places between things, where you can see both sides.', sides: { left: { name: 'Narrow', text: 'Small, focused, intimate spaces.' }, right: { name: 'Wide', text: 'Open, spacious places with room to roam.' } } },
    6: { name: 'Shores', text: 'You belong at the edges: where two worlds meet, like land and water.', sides: { left: { name: 'Natural', text: 'Real nature: the sea, a lake, a riverbank.' }, right: { name: 'Artificial', text: 'Made edges: a terrace, a pool, a window on the city.' } } },
  },
  ar: {
    1: { name: 'الكهوف', text: 'تشعر بالأمان حين يكون خلف ظهرك شيء صلب، وترى من يدخل.', sides: { left: { name: 'انتقائي', text: 'اختر أشخاصًا وأماكن قليلة تثق بها.' }, right: { name: 'مندمج', text: 'تستطيع أن ترتاح في أماكن كثيرة، ما دمت تشعر أنك محمي.' } } },
    2: { name: 'الأسواق', text: 'تتألّق في أماكن الأخذ والعطاء: ناس، وبيع وشراء، وحركة.', sides: { left: { name: 'داخلي', text: 'سوق خاص بك: متجرك، أو مرسمك، ويأتي الناس إليك.' }, right: { name: 'خارجي', text: 'في العالم الخارجي، تتنقّل بين الأسواق.' } } },
    3: { name: 'المطابخ', text: 'تزدهر في الأماكن التي تُصنع فيها الأشياء وتمتزج وتتحوّل.', sides: { left: { name: 'رطب', text: 'الأماكن الدافئة والقريبة تريحك.' }, right: { name: 'جاف', text: 'الأماكن النظيفة والجافة وجيدة التهوية تريحك.' } } },
    4: { name: 'الجبال', text: 'تكون في أفضل حالاتك في الأعالي: أماكن ترى منها بعيدًا.', sides: { left: { name: 'نشِط', text: 'علوّ نابض بالحياة: سطوح مزدحمة، وأماكن مرتفعة فيها طاقة.' }, right: { name: 'هادئ', text: 'علوّ هادئ ترتاح فيه وتراقب.' } } },
    5: { name: 'الوديان', text: 'تشعر أنك في بيتك في الأماكن المحمية بين شيئين، حيث ترى الجهتين.', sides: { left: { name: 'ضيّق', text: 'أماكن صغيرة ومركّزة وحميمة.' }, right: { name: 'واسع', text: 'أماكن مفتوحة وواسعة تستطيع أن تتجوّل فيها.' } } },
    6: { name: 'الشواطئ', text: 'مكانك على الحافّة: حيث يلتقي عالمان، كاليابسة والماء.', sides: { left: { name: 'طبيعي', text: 'طبيعة حقيقية: البحر، أو البحيرة، أو ضفّة النهر.' }, right: { name: 'اصطناعي', text: 'حوافّ مصنوعة: شرفة، أو مسبح، أو نافذة تطلّ على المدينة.' } } },
  },
};

export const PERSPECTIVE: Record<Lang, Record<number, Item>> = {
  en: {
    1: { name: 'Survival', text: 'You notice what keeps people safe and what could go wrong.' },
    2: { name: 'Possibility', text: 'You see what could be: openings, options, other ways.' },
    3: { name: 'Power', text: 'You notice where the energy and influence really sit.' },
    4: { name: 'Wanting', text: 'You notice what people long for, and what’s missing.' },
    5: { name: 'Probability', text: 'You weigh what’s likely: patterns, odds, what tends to happen.' },
    6: { name: 'Personal', text: 'You see through your own experience: what’s true for you, and for this person.' },
  },
  ar: {
    1: { name: 'البقاء', text: 'تنتبه إلى ما يحمي الناس وإلى ما قد يسوء.' },
    2: { name: 'الإمكان', text: 'ترى ما يمكن أن يكون: فرصًا، وخيارات، وطرقًا أخرى.' },
    3: { name: 'القوة', text: 'تنتبه إلى مواضع الطاقة والتأثير الحقيقية.' },
    4: { name: 'الشوق', text: 'تنتبه إلى ما يتوق إليه الناس، وإلى ما ينقص.' },
    5: { name: 'الاحتمال', text: 'تزن ما هو الأرجح: أنماطًا، ونسبًا، وما يحدث عادة.' },
    6: { name: 'شخصي', text: 'ترى من خلال تجربتك: ما هو صحيح لك، ولهذا الشخص بعينه.' },
  },
};

export const MOTIVATION: Record<Lang, Record<number, Item>> = {
  en: {
    1: { name: 'Fear', text: 'Underneath it all you’re driven to make things safe. Let that be care, not anxiety.' },
    2: { name: 'Hope', text: 'You’re moved by what could be better. Hope is your fuel.' },
    3: { name: 'Desire', text: 'You’re moved by wanting to lead, to go first, to make your mark.' },
    4: { name: 'Need', text: 'You’re moved by what’s genuinely needed: by you, or by the people around you.' },
    5: { name: 'Guilt', text: 'You’re moved by wanting to make things right. Let it be a compass, not a weight.' },
    6: { name: 'Innocence', text: 'You’re moved by curiosity and simplicity: doing things for their own sake.' },
  },
  ar: {
    1: { name: 'الخوف', text: 'في العمق، يحرّكك أن تجعل الأشياء آمنة. اجعله اهتمامًا لا قلقًا.' },
    2: { name: 'الأمل', text: 'يحرّكك ما يمكن أن يصير أفضل، والأمل وقودك.' },
    3: { name: 'الرغبة', text: 'يحرّكك أن تقود، وأن تكون الأول، وأن تترك أثرًا.' },
    4: { name: 'الحاجة', text: 'يحرّكك ما هو مطلوب فعلًا: لك، أو لمن حولك.' },
    5: { name: 'الذنب', text: 'يحرّكك إصلاح الأشياء. اجعله بوصلة لا عبئًا.' },
    6: { name: 'البراءة', text: 'يحرّكك الفضول والبساطة: أن تفعل الشيء لأجل الشيء نفسه.' },
  },
};

// Right Angle cross themes in Lebanese (the website's Arabic is formal).
export const RAX_THEME_AR: Record<string, string> = {
  'The Sphinx': 'الاتجاه. حياتك تدور حول أن تجد الطريق، وتمسك به، وتدلّ عليه، لنفسك ولغيرك.',
  'Explanation': 'الفهم. أنت هنا لتأخذ ما تعرفه وتشرحه بطريقة تغيّر نظرة الناس إلى الأشياء.',
  'Contagion': 'حماس مُعدٍ. تجاربك وما تقدّمه ينتقلان إلى كل من حولك.',
  'The Sleeping Phoenix': 'الاستيقاظ. حياتك رحلة من طريقة عيش إلى أخرى أكثر حياة ووعيًا.',
  'Planning': 'البناء للغد. أنت هنا لتخطّط وتنظّم وتبني أسسًا تسند الناس.',
  'Consciousness': 'الأنماط والفهم. أنت هنا لتكتشف ما هو ثابت وما ليس كذلك، ولتحمل الوضوح.',
  'Rulership': 'القيادة بالموارد واللطف. حياتك تدور حول الأمانة، وكيف يُقاد الناس.',
  'Eden': 'التعلّم بالتجربة. تترك البراءة خلفك لتجمع حكمة حقيقية، وغالبًا عبر عمق عاطفي.',
  'The Vessel of Love': 'الحب بكل أشكاله: حبّ الذات، وحبّ الجسد، وحبّ الإنسانية، وحبّ الحياة.',
  'Service': 'تحسين العالم. أنت هنا لتصحّح وتصقل وتخدم الأنماط التي تجعل الحياة أفضل.',
  'Tension': 'الكفاح والعمق. حياتك تدور حول التوتّر بين السيطرة والغاية، وما يكشفه.',
  'Penetration': 'الاختراق. حياتك تدور حول الوصول إلى الجوهر، وإيقاظ نفسك وغيرك بالصدمة، وإشعال الطموح بالحدس.',
  'Maya': 'العقل والتفكير. أنت هنا لتكشف أوهام العقل، والحقيقة المختبئة تحتها.',
  'Laws': 'القيم والنظام. أنت هنا لتفهم القوانين والقيم التي تحفظ الحياة، وتحرسها.',
  'The Unexpected': 'مفاجآت الحياة. يتشكّل طريقك ممّا لم تستطع التخطيط له، ومن طريقة تلقّيك له.',
  'The Four Ways': 'الغريزة والذاكرة. تتعلّم من الماضي ومن الناس، وتحوّل ذلك إلى إرشاد.',
};
