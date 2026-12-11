// Hand-written app copy. English in Cici's voice; Arabic in casual Lebanese,
// with Human Design terms kept in English (written in Arabic letters).
import type { TypeId, AuthorityId, CentreId, ConnectionKind } from '../engine/hd';

type Lang = 'en' | 'ar';

export const TYPE_LABELS: Record<Lang, Record<TypeId, { name: string; strategy: string; signature: string; notSelf: string; gift: string }>> = {
  en: {
    Generator: { name: 'Generator', strategy: 'Wait to respond', signature: 'Satisfaction', notSelf: 'Frustration', gift: 'Steady, renewable life force' },
    'Manifesting Generator': { name: 'Manifesting Generator', strategy: 'Respond, then inform', signature: 'Satisfaction', notSelf: 'Frustration and anger', gift: 'Energy with speed' },
    Projector: { name: 'Projector', strategy: 'Wait for the invitation', signature: 'Success', notSelf: 'Bitterness', gift: 'Seeing people clearly' },
    Manifestor: { name: 'Manifestor', strategy: 'Inform before you act', signature: 'Peace', notSelf: 'Anger', gift: 'Starting things' },
    Reflector: { name: 'Reflector', strategy: 'Wait a lunar cycle', signature: 'Surprise', notSelf: 'Disappointment', gift: 'Mirroring what is true' },
  },
  ar: {
    Generator: { name: 'المُولِّد (Generator)', strategy: 'انتظر لتستجيب', signature: 'الرضا', notSelf: 'الإحباط', gift: 'طاقة حياة ثابتة تتجدّد' },
    'Manifesting Generator': { name: 'المُولِّد المُبادِر (Manifesting Generator)', strategy: 'استجب، ثم أَعلِم', signature: 'الرضا', notSelf: 'الإحباط والغضب', gift: 'طاقة مع سرعة' },
    Projector: { name: 'المُوجِّه (Projector)', strategy: 'انتظر الدعوة', signature: 'النجاح', notSelf: 'المرارة', gift: 'رؤية الناس على حقيقتهم' },
    Manifestor: { name: 'المُبادِر (Manifestor)', strategy: 'أَعلِم قبل أن تتحرّك', signature: 'السلام', notSelf: 'الغضب', gift: 'إطلاق البدايات' },
    Reflector: { name: 'العاكس (Reflector)', strategy: 'انتظر دورة قمرية', signature: 'الدهشة', notSelf: 'خيبة الأمل', gift: 'عكس ما هو حقيقي' },
  },
};

export const AUTH_LABELS: Record<Lang, Record<AuthorityId, string>> = {
  en: {
    Emotional: 'Emotional', Sacral: 'Sacral', Splenic: 'Splenic', 'Ego Manifested': 'Ego Manifested',
    'Ego Projected': 'Ego Projected', 'Self-Projected': 'Self-Projected', Mental: 'Mental (environmental)', Lunar: 'Lunar',
  },
  ar: {
    Emotional: 'عاطفية (Emotional)', Sacral: 'عجزية (Sacral)', Splenic: 'حدسية (Splenic)', 'Ego Manifested': 'قلبية مُعلَنة (Ego Manifested)',
    'Ego Projected': 'قلبية مُوجَّهة (Ego Projected)', 'Self-Projected': 'ذاتية (Self-Projected)', Mental: 'ذهنية، من المحيط (Mental)', Lunar: 'قمرية (Lunar)',
  },
};

export const CENTRE_LABELS: Record<Lang, Record<CentreId, string>> = {
  en: { Head: 'Head', Ajna: 'Ajna', Throat: 'Throat', G: 'G Centre', Heart: 'Heart', Spleen: 'Spleen', SolarPlexus: 'Solar Plexus', Sacral: 'Sacral', Root: 'Root' },
  ar: { Head: 'مركز الرأس', Ajna: 'مركز الأجنا', Throat: 'مركز الحلق', G: 'مركز الهوية (G)', Heart: 'مركز القلب', Spleen: 'مركز الحدس (Spleen)', SolarPlexus: 'الضفيرة الشمسية', Sacral: 'المركز العجزي (Sacral)', Root: 'مركز الجذر' },
};

export const DEF_LABELS: Record<Lang, Record<string, string>> = {
  en: { 'No Definition': 'No Definition', 'Single Definition': 'Single Definition', 'Split Definition': 'Split Definition', 'Triple Split Definition': 'Triple Split', 'Quadruple Split Definition': 'Quadruple Split' },
  ar: { 'No Definition': 'بلا تعريف', 'Single Definition': 'تعريف واحد متّصل', 'Split Definition': 'تعريف منقسم', 'Triple Split Definition': 'تعريف ثلاثي', 'Quadruple Split Definition': 'تعريف رباعي' },
};

// Arabic channel meanings (English comes from the website's guide).
export const CHANNEL_AR: Record<string, string> = {
  '1-8': 'قدوة مبدعة. حين تفعل الأشياء على طريقتك، تُلهم غيرك ليجد طريقته.',
  '2-14': 'أنت حامل المفتاح: تعرف إلى أين يجب أن تذهب الطاقة والمال، وحين تسير في اتجاهك الصحيح تُفتح الأبواب.',
  '3-60': 'طاقة التغيير. الجديد يخرج منك على دفعات لا في خط مستقيم، والصبر على الفترات الهادئة جزء من الموهبة.',
  '4-63': 'عقل منطقي يشكّ ويجد الأجوبة. رائع في فهم الأنماط، لكن الأجوبة تحتاج إلى تجربة قبل أن تصير قواعد.',
  '5-15': 'إيقاع طبيعي كإيقاع الطبيعة. حين تحترم روتينك وتوقيتك، يجد كل ما حولك مجراه.',
  '6-59': 'قرب وحميمية. تعرف كيف تفتح القلوب وتبني علاقات حقيقية، فاختر بعناية من تقترب منه.',
  '7-31': 'قيادة طبيعية. يصغي إليك الناس حين يُطلب رأيك، وهكذا يكون تأثيرك أقوى.',
  '9-52': 'تركيز عميق. تستطيع البقاء مع شيء واحد وقتًا طويلًا، ما دام يعني لك فعلًا.',
  '10-20': 'أن تكون نفسك، الآن. تعيش وتتكلّم من مكان صادق، وهذا يوقظ من حولك.',
  '10-34': 'قوة تتبع قناعاتك. تكون في أفضل حالاتك حين تفعل ما تؤمن به، على طريقتك.',
  '10-57': 'حدس يحميك. جسدك يعرف ما يناسبك بالضبط، حتى قبل أن تفهم السبب.',
  '11-56': 'راوٍ بالفطرة. لديك أفكار وقصص تحرّك الناس، وتمنح تجاربهم معنى.',
  '12-22': 'تعبير ينبع من القلب. تأثيرك كبير حين يكون مزاجك صافيًا، فتكلّم في الوقت المناسب.',
  '13-33': 'الشاهد. تصغي إلى قصص الناس وتحفظ الذكريات، وحين تأخذ وقتك لمراجعتها تخرج منها بالحكمة.',
  '16-48': 'موهبة تتعمّق بالتمرين. كلما كرّرت وأتقنت، صارت خبرتك عميقة لا تُنسى.',
  '17-62': 'ترى الأنماط وتشرحها بالتفصيل. رأيك ثمين حين يُطلب.',
  '18-58': 'عين ترى ما يحتاج إلى إصلاح. فرحتك في تحسين الأشياء، فضع نقدك في مكانه الصحيح.',
  '19-49': 'حساسية للحاجات الحقيقية. تعرف ما يحتاجه الناس، وتحرص على المبادئ التي تجمعهم.',
  '20-34': 'انشغال وإنتاج دائمان. تنجز كثيرًا وبسرعة، والسرّ أن تختار ما قال له جسدك نعم.',
  '20-57': 'حدس يتكلّم في اللحظة. تلتقط الأشياء قبل الجميع، فثق بإحساسك الأول.',
  '21-45': 'إدارة وموارد. تعرف كيف تمسك المال والقرارات وتدبّر الجميع، على أن يُطلب منك ذلك.',
  '23-43': 'عبقرية ترى الجديد. أفكارك تسبق وقتها، فاشرحها حين يكون الناس مستعدّين للإصغاء.',
  '24-61': 'عقل يتأمّل الأسئلة الكبرى. الإلهام يأتي فجأة، فلا تضغط على نفسك لإيجاد الجواب.',
  '25-51': 'شجاعة للقفز نحو المجهول. الصدمات تصقلك، وتُعلّم غيرك كيف يكون شجاعًا.',
  '26-44': 'تعرف كيف تُقنع وتبيع، وتتذكّر ما حدث من قبل. استعمل هذه الموهبة بصدق تكسب ثقة الجميع.',
  '27-50': 'تهتمّ بالناس وتحميهم. قيمك قوية، فانتبه ألّا تعطي كل شيء وتنسى نفسك.',
  '28-38': 'تكافح من أجل ما له معنى. تصير الصعوبات حكمة حين تكافح من أجل الشيء الصحيح.',
  '29-46': 'حين تقول نعم لشيء، تمنحه نفسك كلها، فتجد نفسك في المكان الصحيح والوقت الصحيح.',
  '30-41': 'أحلام وتجارب جديدة. تشعر بالأشياء بعمق، ولكل تجربة طعمها.',
  '32-54': 'طموح وتحوّل. تعرف ما يستحق وقتك وجهدك، وتصعد خطوة بعد خطوة.',
  '34-57': 'قوة تستجيب للخطر والفرصة في اللحظة. جسدك يعرف كيف يتصرّف قبل عقلك.',
  '35-36': 'شغف بالتجارب الجديدة. كل تجربة تعلّمك شيئًا، حتى تلك التي لم تنجح.',
  '37-40': 'أنت عمود العائلة والمجتمع. تعطي وتتعب، والتوازن بين ما تعطيه وما تأخذه ضروري.',
  '39-55': 'مزاج وروح. تحرّك مشاعر الناس، ولمزاجك إيقاعه، فلا تحاسب نفسك عليه.',
  '42-53': 'تبدأ وتُكمل حتى النهاية. كل دورة في حياتك تُنضجك، فلا تتوقّف في المنتصف.',
  '47-64': 'عقل يرتّب الصور والذكريات حتى يخرج منها معنى. الوضوح يأتي مع الوقت.',
};

// One short practice a day, rotated, by type.
export const DAILY: Record<Lang, Record<TypeId, string[]>> = {
  en: {
    Generator: [
      'Before you say yes today, check your gut. Did it make a sound before your head made a plan?',
      'Notice one thing that lights you up today and give it a little more of your energy.',
      'Frustration is information, not failure. If it shows up today, ask what you never really said yes to.',
      'Let something come to you today instead of chasing it. A message, an idea, an ask.',
      'Spend your steady energy today on one thing you actually enjoy, and notice how long it lasts.',
      'Try answering one question today with only "uh-huh" or "uh-uh". Your body knows first.',
      'You are allowed to quit what drains you. Satisfaction is the compass, not obligation.',
    ],
    'Manifesting Generator': [
      'Respond first, then tell the people it affects. One sentence is enough.',
      'Skipping steps is your gift. Just go back for the one that matters.',
      'You are allowed to have many passions. Follow the one your gut answers today.',
      'If you feel frustrated or angry today, check: did I respond, and did I inform?',
      'Move your body today. Your energy needs somewhere to go.',
      'Notice when you jump in before anything asked for you. Pause for one breath.',
      'Changing your mind is not failure. It is how you find the fastest path.',
    ],
    Projector: [
      'Rest before you are tired today, not after. Your energy is borrowed, so treat it gently.',
      'Hold your advice until someone asks. Notice how differently it lands.',
      'Recognition matters for you. Spend time today with people who actually see you.',
      'Bitterness is a signal, not a flaw. If it shows up, ask where you were not invited.',
      'Study what fascinates you. Your mastery is what gets you invited.',
      'You do not have to keep up with Generators. Do less, see more.',
      'Lie down before you sleep tonight and let the day leave your body.',
    ],
    Manifestor: [
      'Before your next move, tell the people it affects. Not for permission. Just to inform.',
      'Follow the urge to start something today. You are built to initiate.',
      'Anger is a signal. If it shows up, ask where you felt controlled.',
      'Rest when the urge goes quiet. Your energy comes in bursts.',
      'You do not need anyone to approve your idea. You do need to tell them it is coming.',
      'Give yourself space today. Your aura needs room to breathe.',
      'Peace is the goal. Notice what gives you peace and protect it.',
    ],
    Reflector: [
      'Notice how today feels different from yesterday. That is the moon moving through you.',
      'Where you are matters more than anything. Choose your rooms well today.',
      'Big decision? Give it a full lunar cycle. Talk it out with people you trust.',
      'Disappointment is a signal. If it shows up, ask whose energy you are carrying.',
      'Spend time alone today to feel which feelings are yours.',
      'You are rare. You do not have to be consistent like everyone else.',
      'Surprise is your signature. Look for one small surprise today.',
    ],
  },
  ar: {
    Generator: [
      'قبل أن تقول نعم اليوم، اسأل جسدك أولًا. هل صدر صوت من بطنك قبل أن يضع عقلك خطة؟',
      'لاحظ شيئًا واحدًا يُشعل طاقتك اليوم، وامنحه قليلًا من طاقتك الإضافية.',
      'الإحباط معلومة، لا فشل. إن ظهر اليوم، اسأل نفسك: لأيّ شيء قلت نعم دون أن تعنيها؟',
      'دع شيئًا يأتي إليك اليوم بدل أن تطارده: رسالة، أو فكرة، أو طلب.',
      'اصرف طاقتك اليوم على شيء واحد تحبّه فعلًا، ولاحظ كم تدوم معك.',
      'جرّب اليوم أن تجيب عن سؤال بـ«أهم» أو «أه أه» فقط. جسدك يعرف قبلك.',
      'يحقّ لك أن تترك ما يستنزفك. الرضا هو البوصلة، لا الواجب.',
    ],
    'Manifesting Generator': [
      'استجب أولًا، ثم أَعلِم من سيتأثّر. جملة واحدة تكفي.',
      'قفزك فوق الخطوات موهبة، لكن عُد إلى الخطوة التي تهمّ فعلًا.',
      'يحقّ لك أن تملك أكثر من شغف. اتبع اليوم ما يستجيب له جسدك.',
      'إن شعرت اليوم بإحباط أو غضب، فاسأل: هل استجبت؟ وهل أَعلَمت؟',
      'حرّك جسدك اليوم. طاقتك تحتاج إلى مكان تذهب إليه.',
      'لاحظ حين تندفع إلى شيء قبل أن يُطلب منك. توقّف لنَفَس واحد.',
      'تغيير رأيك ليس فشلًا. هكذا تجد أسرع طريق.',
    ],
    Projector: [
      'استرح قبل أن تتعب اليوم، لا بعده. طاقتك مستعارة، فاعتنِ بها.',
      'احتفظ بنصيحتك حتى يسألك أحد. ولاحظ كم يختلف وقعها.',
      'أن يراك أحد أمر مهمّ لك. اقضِ وقتًا اليوم مع من يراك حقًّا.',
      'المرارة إشارة، لا عيب فيك. إن ظهرت، اسأل نفسك: أين دخلت دون دعوة؟',
      'ادرس ما يسحرك. خبرتك هي ما يجلب لك الدعوات.',
      'لست مضطرًّا لمجاراة المولِّدين. افعل أقل، وانظر أعمق.',
      'تمدّد قليلًا قبل النوم الليلة، ودع النهار يخرج من جسدك.',
    ],
    Manifestor: [
      'قبل خطوتك التالية، أَعلِم من ستؤثّر فيهم. ليس طلبًا للإذن، بل إعلامًا.',
      'اتبع اليوم رغبتك في أن تبدأ شيئًا. أنت مخلوق للمبادرة.',
      'الغضب إشارة. إن ظهر، اسأل نفسك: أين شعرت أن أحدًا يتحكّم بك؟',
      'استرح حين تهدأ الرغبة. طاقتك تأتي على دفعات.',
      'لا تحتاج إلى موافقة أحد على فكرتك. يكفي أن تُعلِمهم أنها قادمة.',
      'امنح نفسك مساحة اليوم. هالتك تحتاج إلى مكان تتنفّس فيه.',
      'السلام هو الهدف. لاحظ ما يمنحك السلام، واحمِه.',
    ],
    Reflector: [
      'لاحظ كم يختلف اليوم عن الأمس. هذا القمر يمرّ بك.',
      'المكان الذي أنت فيه أهمّ من أي شيء. اختر أماكنك اليوم بعناية.',
      'أمامك قرار كبير؟ امنحه دورة قمرية كاملة، وتحدّث عنه مع من تثق بهم.',
      'خيبة الأمل إشارة. إن ظهرت، اسأل نفسك: طاقة من أحمل؟',
      'اقضِ وقتًا وحدك اليوم لتشعر أيّ المشاعر لك.',
      'أنت نادر. لست مضطرًّا لأن تكون ثابتًا مثل الجميع.',
      'الدهشة إشارتك. ابحث عن دهشة صغيرة اليوم.',
    ],
  },
};

// How to be with someone of each type (shown on a person's page).
export const WITH_TYPE: Record<Lang, Record<TypeId, string>> = {
  en: {
    Generator: 'Ask them yes-or-no questions and trust the gut answer. Do not ask them to start things from scratch. Bring them something to respond to.',
    'Manifesting Generator': 'Let them move fast and change direction. Ask them to tell you before they leap, and do not take the speed personally.',
    Projector: 'Invite them in and ask what they see. Their insight is a gift when it is asked for. Let them rest without guilt.',
    Manifestor: 'Give them space and do not try to control them. Ask them to keep you informed, and you will both have peace.',
    Reflector: 'Give them time on big decisions, about a month. The places and people you bring them into matter enormously.',
  },
  ar: {
    Generator: 'اطرح عليه أسئلة جوابها نعم أو لا، وثق بجواب جسده. لا تطلب منه أن يبدأ شيئًا من الصفر، بل قدّم له شيئًا يستجيب له.',
    'Manifesting Generator': 'دعه يتحرّك بسرعة ويغيّر اتجاهه. اطلب منه أن يُعلِمك قبل أن يقفز، ولا تأخذ سرعته على محمل شخصي.',
    Projector: 'ادعُه واسأله عمّا يراه. نظرته هدية حين تُطلب. ودعه يسترح دون شعور بالذنب.',
    Manifestor: 'امنحه مساحة ولا تحاول التحكّم به. اطلب منه أن يُعلِمك، فيسود السلام بينكما.',
    Reflector: 'امنحه وقتًا في القرارات الكبيرة، نحو شهر. الأماكن والأشخاص الذين تأخذه إليهم مهمّون جدًّا.',
  },
};

export const CONNECTION_TEXT: Record<Lang, Record<ConnectionKind, { title: string; text: string }>> = {
  en: {
    spark: { title: 'Spark', text: 'Each of you brings one half of this channel. Together it switches on. This is attraction and chemistry, and sometimes friction.' },
    shared: { title: 'Common ground', text: 'You both have this whole channel. It feels easy and familiar, like friendship.' },
    teach: { title: 'One leads', text: 'One of you has this whole channel and the other has none of it. One brings the energy, the other learns to follow it.' },
    bend: { title: 'One bends', text: 'One has the whole channel, the other has only half. The half can feel overruled here, so go gently.' },
  },
  ar: {
    spark: { title: 'شرارة', text: 'كلٌّ منكما يحمل نصف هذه القناة، ومعًا تضيء. هذا انجذاب وكيمياء، وأحيانًا شيء من الاحتكاك.' },
    shared: { title: 'أرض مشتركة', text: 'كلاكما يملك هذه القناة كاملة. تبدو سهلة ومألوفة، كالصداقة.' },
    teach: { title: 'أحدكما يقود', text: 'أحدكما يملك القناة كاملة والآخر لا يملك منها شيئًا. واحد يجلب الطاقة، والآخر يتعلّم أن يسير معها.' },
    bend: { title: 'أحدكما يلين', text: 'أحدكما يملك القناة كاملة والآخر نصفها فقط. قد يشعر صاحب النصف هنا أنه غير مسموع، فبلطف.' },
  },
};
