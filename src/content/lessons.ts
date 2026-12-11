// "Start here": the basics, in the order of content/curriculum.md (Stage 1).
// For dummies but deep: plain words, then something real, then one thing to try.
// English in Cici's voice; Arabic in casual Lebanese with HD terms in English.

type Lang = 'en' | 'ar';
export interface Lesson { id: string; title: string; minutes: number; body: string[]; tryThis: string; note: string }

export const LESSONS: Record<Lang, Lesson[]> = {
  en: [
    {
      id: 'what', title: 'What Human Design is', minutes: 2, note: 'start here :)',
      body: [
        'Human Design is a map of how you’re built to use your energy, make decisions and connect with people. It’s calculated from your birth date, time and place.',
        'It doesn’t tell you who to be. It shows you where you’ve been trying to be someone else, so you can stop.',
        'Most of us were raised to work the same way, decide the same way and rest the same way. Human Design says there are five very different ways to be a human, and yours might not be the one you were taught.',
      ],
      tryThis: 'Read your type on My chart, then notice one moment today where it feels true.',
    },
    {
      id: 'two', title: 'Your chart holds two moments', minutes: 2, note: '(this is the good part)',
      body: [
        'Your chart is two calculations laid on top of each other. One is the moment you were born. The other is about three months before, when the Sun was 88 degrees earlier.',
        'The birth moment is your Personality, drawn in black: the part of you that you know and recognise. The earlier moment is your Design, drawn in red: your body’s side, which works on its own and is often clearer to other people than to you.',
        'That’s why your birth time matters. A few minutes can change a line, and sometimes more.',
      ],
      tryThis: 'Look at the Design and Personality columns beside your chart. Red is what others may see in you first.',
    },
    {
      id: 'centres', title: 'The nine shapes', minutes: 3, note: '(coloured or white?)',
      body: [
        'The shapes on your chart are the nine centres. Each one is a kind of energy: thinking, speaking, identity, willpower, emotions, life force, instinct, pressure.',
        'Coloured centres are defined. They work the same way every day: that energy is reliably yours.',
        'White centres are open. They take in the energy of the people around you and amplify it. Open isn’t empty: it’s where you learn the most about other people, and where you grow wise over time.',
      ],
      tryThis: 'Find one white centre on your chart. Next time you feel that energy strongly, ask: is this mine, or am I feeling someone else’s?',
    },
    {
      id: 'types', title: 'The five types', minutes: 3, note: '(5 types. that’s it.)',
      body: [
        'Generators (about 37%) have steady, renewable energy for what lights them up. Manifesting Generators (about 33%) have the same energy, with speed and many passions.',
        'Projectors (about 20%) are here to see people and systems clearly and guide them. Manifestors (about 9%) are here to start things. Reflectors (about 1%) mirror the health of the people and places around them.',
        'Your type comes from two simple questions: is your Sacral (the square low in the middle) coloured, and is a motor connected to your Throat?',
      ],
      tryThis: 'Think of three people you love. Which type do you guess they are? Add one in My people and check.',
    },
    {
      id: 'strategy', title: 'Strategy: how life comes to you', minutes: 2, note: '(it’s about your aura)',
      body: [
        'Each type has a strategy: the way that creates the least resistance for you. Generators wait to respond. Manifesting Generators respond, then inform. Projectors wait for the invitation. Manifestors inform before they act. Reflectors wait a lunar cycle for big decisions.',
        'Waiting doesn’t mean sitting still. It means letting life bring you something to answer, instead of pushing from your head.',
        'Your strategy works through your aura, the energy field people feel before you say a word.',
      ],
      tryThis: 'For one day, notice what comes to you without you chasing it.',
    },
    {
      id: 'authority', title: 'Authority: your inner yes', minutes: 3, note: '(not your head)',
      body: [
        'Your authority is where your reliable decisions come from. It’s never your mind. Your mind is brilliant for thinking, sharing and understanding, but it can argue both sides forever.',
        'There’s an order: if your Solar Plexus is coloured, your authority is Emotional and clarity comes in waves over time. If not, the Sacral, then the Spleen, then the Heart, then the G centre. Projectors with none of these talk it out, and Reflectors wait a lunar cycle.',
        'Strategy tells you when something is right to consider. Authority tells you whether it’s a yes.',
      ],
      tryThis: 'Take one small decision today and make it with your authority instead of a pros and cons list.',
    },
    {
      id: 'signature', title: 'The signals that guide you', minutes: 2, note: '(your inner compass)',
      body: [
        'Each type has a signature, the feeling that tells you you’re on track: satisfaction for Generators and Manifesting Generators, success for Projectors, peace for Manifestors, surprise for Reflectors.',
        'And each has a not-self signal, the feeling that tells you something’s off: frustration, bitterness, anger or disappointment.',
        'The not-self feeling isn’t a failure. It’s information, a gentle alarm that you’ve drifted from your design.',
      ],
      tryThis: 'Tonight, ask yourself: when did I feel my signature today, and when did I feel my not-self?',
    },
    {
      id: 'profile', title: 'Your profile: your costume', minutes: 2, note: '(two numbers)',
      body: [
        'Your profile is the two numbers on your chart, like 2/4 or 5/1. The first comes from your Personality Sun, the second from your Design Sun.',
        'Together they describe the role you play in life: the Investigator who needs foundations, the Hermit with natural gifts, the Martyr who learns by trying, the Opportunist who lives through their network, the Heretic people project onto, the Role Model who lives in three phases.',
        'It’s less what you do and more how you naturally go about it.',
      ],
      tryThis: 'Read your profile on My chart. Which line feels most like you, and which one surprises you?',
    },
    {
      id: 'conditioning', title: 'Conditioning: becoming yourself again', minutes: 3, note: '(it takes time, be gentle)',
      body: [
        'From childhood we take in the energy and expectations of the people around us, especially through our open centres. That’s conditioning, and it’s completely normal.',
        'The not-self mind uses those open centres to make decisions: trying to prove itself, avoid conflict, keep up, hold on. Over time that can lead us far from who we are.',
        'Deconditioning is the slow, kind process of coming home. People often talk about a seven-year cycle, because that’s how long it takes the body’s cells to renew.',
      ],
      tryThis: 'Read the question for one of your white centres in My chart, and carry it with you this week.',
    },
    {
      id: 'experiment', title: 'Living it: an experiment, not a rule', minutes: 2, note: '(try it, don’t believe it)',
      body: [
        'Human Design isn’t something to believe. It’s something to try.',
        'Start with your strategy and authority, nothing else, for a few weeks. Notice what changes in your energy, your relationships and your decisions.',
        'Keep what feels true and leave what doesn’t. Your body is the one that knows.',
      ],
      tryThis: 'Pick your experiment from the Try this card on My chart and give it two weeks.',
    },
  ],
  ar: [
    {
      id: 'what', title: 'ما التصميم البشري؟', minutes: 2, note: 'ابدأ من هنا :)',
      body: [
        'التصميم البشري (Human Design) خريطة تُريك كيف صُمّمت لتستعمل طاقتك، وتتّخذ قراراتك، وتتواصل مع الناس. تُحسب من تاريخ ولادتك ووقتها ومكانها.',
        'لا تقول لك من يجب أن تكون، بل تُريك أين تحاول أن تكون شخصًا آخر، كي تتوقّف.',
        'تربّى أغلبنا على أن يعمل ويقرّر ويرتاح بالطريقة نفسها. ويقول التصميم البشري إن هناك خمس طرق مختلفة جدًّا لتكون إنسانًا، وقد لا تكون طريقتك هي التي تعلّمتها.',
      ],
      tryThis: 'اقرأ نوعك في «خريطتي»، ثم لاحظ لحظة واحدة اليوم تشعر فيها أنه صحيح.',
    },
    {
      id: 'two', title: 'في خريطتك لحظتان', minutes: 2, note: '(وهنا الجميل)',
      body: [
        'خريطتك حسابان فوق بعضهما. الأول لحظة ولادتك، والثاني قبلها بنحو ثلاثة أشهر، حين كانت الشمس قبل موضعها بـ88 درجة.',
        'لحظة الولادة هي الشخصية الواعية (Personality)، بالأسود: الجزء الذي تعرفه وتراه من نفسك. واللحظة الأولى هي التصميم اللاواعي (Design)، بالأحمر: جانب جسدك، يعمل وحده، وكثيرًا ما يراه الناس أوضح منك.',
        'لهذا يهمّ وقت الولادة. بضع دقائق قد تغيّر خطًّا، وأحيانًا أكثر.',
      ],
      tryThis: 'انظر إلى العمودين بجانب خريطتك. الأحمر هو ما قد يراه الناس فيك أولًا.',
    },
    {
      id: 'centres', title: 'الأشكال التسعة', minutes: 3, note: '(ملوّن أم أبيض؟)',
      body: [
        'الأشكال في خريطتك هي المراكز التسعة. كلٌّ منها نوع من الطاقة: التفكير، والكلام، والهوية، والإرادة، والمشاعر، وطاقة الحياة، والغريزة، والضغط.',
        'المراكز الملوّنة مُحدَّدة، تعمل بالطريقة نفسها كل يوم: هذه الطاقة لك، ويمكنك الاعتماد عليها.',
        'المراكز البيضاء مفتوحة، تستقبل طاقة من حولك وتضخّمها. والمفتوح ليس فارغًا: فيه تتعلّم عن الناس أكثر من أي مكان، وفيه تصبح حكيمًا مع الوقت.',
      ],
      tryThis: 'ابحث عن مركز أبيض في خريطتك. وفي المرة القادمة التي تشعر فيها بهذه الطاقة بقوة، اسأل نفسك: هل هي لي، أم أنني أشعر بطاقة شخص آخر؟',
    },
    {
      id: 'types', title: 'الأنواع الخمسة', minutes: 3, note: '(٥ أنواع فقط)',
      body: [
        'المُولِّد (Generator، نحو ٣٧٪) لديه طاقة ثابتة تتجدّد للأشياء التي تُشعله. والمُولِّد المُبادِر (Manifesting Generator، نحو ٣٣٪) لديه الطاقة نفسها، ومعها سرعة وأكثر من شغف.',
        'المُوجِّه (Projector، نحو ٢٠٪) هنا ليرى الناس والأنظمة بوضوح ويرشدهم. والمُبادِر (Manifestor، نحو ٩٪) هنا ليبدأ الأشياء. والعاكس (Reflector، نحو ١٪) يعكس صحة الناس والأماكن من حوله.',
        'يتحدّد نوعك بسؤالين بسيطين: هل المركز العجزي (المربّع السفلي في الوسط) ملوّن؟ وهل هناك محرّك متّصل بمركز الحلق؟',
      ],
      tryThis: 'فكّر في ثلاثة أشخاص تحبّهم. ما النوع الذي تخمّنه لكلٍّ منهم؟ أضف أحدهم في «أحبّائي» وتحقّق.',
    },
    {
      id: 'strategy', title: 'الاستراتيجية: كيف تأتيك الحياة', minutes: 2, note: '(الأمر كله في الهالة)',
      body: [
        'لكل نوع استراتيجية: الطريقة التي تلقى فيها أقل مقاومة. المُولِّد ينتظر ليستجيب. والمُولِّد المُبادِر يستجيب ثم يُعلِم. والمُوجِّه ينتظر الدعوة. والمُبادِر يُعلِم قبل أن يتحرّك. والعاكس ينتظر دورة قمرية للقرارات الكبرى.',
        'الانتظار لا يعني الجلوس صامتًا، بل أن تدع الحياة تحمل إليك شيئًا تستجيب له، بدل أن تدفع من عقلك.',
        'تعمل استراتيجيتك عبر هالتك، الطاقة التي يشعر بها الناس قبل أن تقول كلمة واحدة.',
      ],
      tryThis: 'ليوم واحد، لاحظ ما يأتيك دون أن تلاحقه.',
    },
    {
      id: 'authority', title: 'السلطة الداخلية: «نعم» الخاصة بك', minutes: 3, note: '(ليس عقلك)',
      body: [
        'سلطتك الداخلية هي مصدر القرارات التي يمكنك الاعتماد عليها، وهي ليست عقلك أبدًا. عقلك رائع للتفكير والمشاركة والفهم، لكنه قادر على الدفاع عن الجهتين إلى الأبد.',
        'هناك ترتيب: إن كانت الضفيرة الشمسية ملوّنة، فسلطتك عاطفية ويأتي الوضوح على موجات مع الوقت. وإن لم تكن، فالمركز العجزي، ثم مركز الحدس، ثم مركز القلب، ثم مركز الهوية. والمُوجِّه الذي لا يملك أيًّا منها يتحدّث عن القرار بصوت عالٍ، والعاكس ينتظر دورة قمرية.',
        'الاستراتيجية تخبرك متى يكون الشيء جديرًا بأن تفكّر فيه، والسلطة تخبرك إن كان «نعم».',
      ],
      tryThis: 'اتّخذ اليوم قرارًا صغيرًا بسلطتك الداخلية، بدل قائمة بالإيجابيات والسلبيات.',
    },
    {
      id: 'signature', title: 'الإشارات التي ترشدك', minutes: 2, note: '(بوصلتك الداخلية)',
      body: [
        'لكل نوع إشارة تخبره أنه على الطريق الصحيح: الرضا للمُولِّد والمُولِّد المُبادِر، والنجاح للمُوجِّه، والسلام للمُبادِر، والدهشة للعاكس.',
        'ولكل نوع إشارة تخبره أن شيئًا لا يسير كما ينبغي: الإحباط، أو المرارة، أو الغضب، أو خيبة الأمل.',
        'هذا الإحساس ليس فشلًا، بل معلومة: جرس لطيف بأنك ابتعدت عن تصميمك.',
      ],
      tryThis: 'اسأل نفسك الليلة: متى شعرت بإشارتي الجميلة اليوم، ومتى شعرت بالأخرى؟',
    },
    {
      id: 'profile', title: 'البروفايل: الدور الذي تؤدّيه', minutes: 2, note: '(رقمان)',
      body: [
        'البروفايل هو الرقمان في خريطتك، مثل 2/4 أو 5/1. الأول من شمس الشخصية الواعية، والثاني من شمس التصميم اللاواعي.',
        'معًا يصفان الدور الذي تؤدّيه في الحياة: الباحث الذي يحتاج إلى أساس، والناسك صاحب المواهب الطبيعية، والمُجرِّب الذي يتعلّم بالتجربة، وصانع العلاقات الذي يعيش عبر شبكته، والمُخالِف الذي يعلّق عليه الناس آمالهم، والقدوة الذي يعيش حياته على ثلاث مراحل.',
        'إنه لا يتعلّق بما تفعله بقدر ما يتعلّق بالطريقة التي تفعل بها الأشياء بطبيعتك.',
      ],
      tryThis: 'اقرأ بروفايلك في «خريطتي». أيّ خط يشبهك أكثر، وأيّها يفاجئك؟',
    },
    {
      id: 'conditioning', title: 'التكييف: العودة إلى نفسك', minutes: 3, note: '(يحتاج وقتًا، فترفّق بنفسك)',
      body: [
        'منذ الصغر نلتقط طاقة من حولنا وتوقّعاتهم، خاصة عبر مراكزنا المفتوحة. يُسمّى هذا التكييف (Conditioning)، وهو طبيعي تمامًا.',
        'ويستعمل العقلُ هذه المراكز المفتوحة ليقرّر: ليُثبت نفسه، وليتجنّب المشكلات، وليجاري، وليتمسّك. ومع الوقت قد يُبعدنا ذلك كثيرًا عن أنفسنا.',
        'العودة إلى نفسك عملية بطيئة ولطيفة. ويتحدّث كثيرون عن دورة من سبع سنوات، وهي المدة التي يُقال إن خلايا الجسد تحتاجها لتتجدّد.',
      ],
      tryThis: 'اقرأ سؤال أحد مراكزك البيضاء في «خريطتي»، واحمله معك هذا الأسبوع.',
    },
    {
      id: 'experiment', title: 'أن تعيشه: تجربة لا قاعدة', minutes: 2, note: '(جرّبه، لا تصدّقه)',
      body: [
        'التصميم البشري ليس شيئًا عليك أن تصدّقه، بل شيء عليك أن تجرّبه.',
        'ابدأ باستراتيجيتك وسلطتك الداخلية فقط، لبضعة أسابيع. ولاحظ ما يتغيّر في طاقتك، وعلاقاتك، وقراراتك.',
        'احتفظ بما تشعر أنه صحيح، ودع ما ليس كذلك. جسدك هو من يعرف.',
      ],
      tryThis: 'اختر تجربتك من بطاقة «جرّب هذا» في «خريطتي»، وامنحها أسبوعين.',
    },
  ],
};
