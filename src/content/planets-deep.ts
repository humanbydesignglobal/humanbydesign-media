// The 13 planets in depth (1 Dec 2026). Each one tells you WHERE in life a gate shows up.
// rules: what the planet stands for. personality / design: how to read it on the black
// (conscious) and red (unconscious) side. ask: a question to bring it home. EN + Lebanese AR.
type Lang = 'en' | 'ar';
export interface PlanetDeep { rules: string; personality: string; design: string; ask: string }

export const PLANETS_DEEP: Record<Lang, Record<string, PlanetDeep>> = {
  en: {
    Sun: {
      rules: 'The Sun carries about 70% of your design\'s imprint. The gate it sits in is your core theme: what you radiate and what people feel from you first. Together with the Earth, it makes up the heart of your incarnation cross.',
      personality: 'Your Personality Sun is the theme you know and identify with. It is what you would recognise as "so me".',
      design: 'Your Design Sun is the theme your body lives without thinking. People often see it in you before you see it yourself.',
      ask: 'Where do people already feel this theme from you, without you trying?',
    },
    Earth: {
      rules: 'The Earth always sits exactly opposite the Sun. Its gate is what grounds you: when you live it, you feel steady and balanced. The Sun is what you express; the Earth is what holds you up while you do.',
      personality: 'Your Personality Earth is a grounding you can consciously return to when life feels unsteady.',
      design: 'Your Design Earth is a grounding your body finds on its own, often through physical routines and places.',
      ask: 'What brings you back to yourself when you feel scattered?',
    },
    'North Node': {
      rules: 'The Nodes describe your environment and direction: the kind of places, people and experiences you move through. The North Node is read as the direction that becomes more important from around mid-life (often quoted as from about 38 to 40).',
      personality: 'On the black side, it shows the outlook you grow into later in life.',
      design: 'On the red side, it shows the kind of environment your body is drawn to as you get older.',
      ask: 'What kind of setting do you keep finding yourself moving towards?',
    },
    'South Node': {
      rules: 'The South Node is read as the environment and direction that shaped your earlier life, roughly until mid-life. It is the backdrop you grew up through and learned from.',
      personality: 'On the black side, it shows the outlook you knew best in your younger years.',
      design: 'On the red side, it shows the environment your body was most at home in early on.',
      ask: 'What did your early environment teach you that you still use?',
    },
    Moon: {
      rules: 'The Moon is read as your driving force: what moves you and keeps you going. Its gate shows the energy that motivates you, often in a way you feel more than you can explain.',
      personality: 'Your Personality Moon is a drive you are aware of and can name.',
      design: 'Your Design Moon is a drive that runs underneath, and you may only notice it when you look back at your choices.',
      ask: 'What keeps pulling you forward, even when you are tired?',
    },
    Mercury: {
      rules: 'Mercury is read as communication: what you are here to say and how your thinking comes out in words. Its gate colours the topics you keep talking about.',
      personality: 'Your Personality Mercury is what you consciously want to communicate.',
      design: 'Your Design Mercury shows up in how you speak without planning it, and in what people remember from your words.',
      ask: 'What do you find yourself explaining to people again and again?',
    },
    Venus: {
      rules: 'Venus is read as values: your sense of what is right, fair and beautiful, and what you will and will not accept. Its gate shows the values you bring into relationships and society.',
      personality: 'Your Personality Venus is the set of values you consciously stand for.',
      design: 'Your Design Venus is a set of values your body reacts to, sometimes before you can say why.',
      ask: 'Which line do you never cross, and where did it come from?',
    },
    Mars: {
      rules: 'Mars is read as where you start out immature and grow up through experience. Its gate is an energy you may handle clumsily when young and with real power once it matures.',
      personality: 'On the black side, you may be aware of where you used to overreact or rush.',
      design: 'On the red side, the maturing happens in the body, often through repeated experience rather than insight.',
      ask: 'Where have you grown the most since your twenties?',
    },
    Jupiter: {
      rules: 'Jupiter is read as your inner law: the principle that brings you protection and expansion when you honour it, and trouble when you ignore it. Its gate shows what that law is about.',
      personality: 'Your Personality Jupiter is a principle you can consciously choose to live by.',
      design: 'Your Design Jupiter is a principle your body keeps returning to; things go well when you follow it.',
      ask: 'When things went unusually well for you, which principle were you following?',
    },
    Saturn: {
      rules: 'Saturn is read as discipline and consequence: where life tests you, and where you become strong through limits. Its gate shows the theme where you learn, sometimes the hard way, what really matters.',
      personality: 'Your Personality Saturn is a test you are aware of facing.',
      design: 'Your Design Saturn is a lesson the body learns through repetition and consequence.',
      ask: 'Which lesson did life make you learn more than once?',
    },
    Uranus: {
      rules: 'Uranus is read as the unusual: where you are unconventional or ahead of your time. Its gate shows where you naturally break from the norm. It moves slowly, so many people born in the same years share it.',
      personality: 'On the black side, you know you are different here.',
      design: 'On the red side, others notice your unusual side before you do.',
      ask: 'Where have you always done things differently from everyone around you?',
    },
    Neptune: {
      rules: 'Neptune is read as the veiled: where things are subtle, spiritual or hard to see clearly. Its gate shows where you may idealise or be confused, and also where you can be deeply intuitive. It moves very slowly, so it marks a generation.',
      personality: 'On the black side, you may be aware of a theme you find hard to see clearly in yourself.',
      design: 'On the red side, this veiled theme lives in the body and shows itself over time.',
      ask: 'Where do you tend to see things as you wish they were?',
    },
    Pluto: {
      rules: 'Pluto is read as truth and deep transformation: where you change at the root, often through endings. It moves the slowest of all, so it marks a whole generation\'s theme.',
      personality: 'On the black side, you may know the truth you are here to face.',
      design: 'On the red side, transformation happens through life events more than through choice.',
      ask: 'What truth changed you completely once you faced it?',
    },
  },
  ar: {
    Sun: {
      rules: 'تحمل الشمس نحو 70% من بصمة تصميمك. البوابة التي تقع فيها موضوعك الأساسي: ما تشعّه وما يشعر به الناس منك أولًا. ومع الأرض، تشكّل قلب صليب تجسّدك (Incarnation Cross).',
      personality: 'شمس الشخصية الواعية هي الموضوع الذي تعرفه وترى نفسك فيه، وتقول عنه: «هذا أنا».',
      design: 'شمس التصميم اللاواعي هي الموضوع الذي يعيشه جسدك دون تفكير، وكثيرًا ما يراه الناس فيك قبل أن تراه.',
      ask: 'أين يشعر الناس بهذا الموضوع منك أصلًا، دون أن تحاول؟',
    },
    Earth: {
      rules: 'الأرض مقابل الشمس تمامًا دائمًا. بوابتها هي ما يثبّتك: حين تعيشها تشعر بالثبات والتوازن. الشمس ما تعبّر عنه، والأرض ما يحملك وأنت تعبّر.',
      personality: 'أرض الشخصية الواعية ثبات تستطيع العودة إليه بوعي حين تشعر أن الحياة غير مستقرّة.',
      design: 'أرض التصميم اللاواعي ثبات يجده جسدك وحده، غالبًا عبر روتين جسدي وأماكن.',
      ask: 'ما الذي يعيدك إلى نفسك حين تشعر بالتشتّت؟',
    },
    'North Node': {
      rules: 'تصف العقدتان محيطك واتجاهك: نوع الأماكن والأشخاص والتجارب التي تمرّ بها. وتُقرأ العقدة الشمالية بوصفها الاتجاه الذي يزداد أهمية من منتصف العمر فصاعدًا (يُقال غالبًا من نحو 38 إلى 40).',
      personality: 'في الجانب الأسود، تُريك النظرة التي تنمو فيها في مراحل لاحقة من الحياة.',
      design: 'في الجانب الأحمر، تُريك نوع المحيط الذي ينجذب إليه جسدك كلما تقدّمت في العمر.',
      ask: 'أيّ نوع من الأجواء تجد نفسك متّجهًا إليه؟',
    },
    'South Node': {
      rules: 'تُقرأ العقدة الجنوبية بوصفها المحيط والاتجاه اللذين شكّلا بداية حياتك، حتى منتصف العمر تقريبًا. إنها الخلفية التي نشأت فيها وتعلّمت منها.',
      personality: 'في الجانب الأسود، تُريك النظرة التي كنت تعرفها أكثر في صغرك.',
      design: 'في الجانب الأحمر، تُريك المحيط الذي كان جسدك أكثر ارتياحًا فيه في البداية.',
      ask: 'ماذا علّمك محيطك الأول، وما زلت تستعمله؟',
    },
    Moon: {
      rules: 'يُقرأ القمر بوصفه القوة التي تحرّكك: ما يدفعك ويُبقيك مستمرًّا. وتُري بوابته الطاقة التي تحفّزك، غالبًا بطريقة تشعر بها أكثر ممّا تستطيع شرحها.',
      personality: 'قمر الشخصية الواعية دافع واعٍ تستطيع تسميته.',
      design: 'قمر التصميم اللاواعي دافع يعمل في العمق، وقد لا تنتبه إليه إلا حين تنظر إلى خياراتك من بعيد.',
      ask: 'ما الذي يظل يشدّك إلى الأمام، حتى حين تكون متعبًا؟',
    },
    Mercury: {
      rules: 'يُقرأ عطارد بوصفه التواصل: ما جئت لتقوله، وكيف يخرج تفكيرك كلامًا. وتلوّن بوابته المواضيع التي تظل تتحدّث عنها.',
      personality: 'عطارد الشخصية الواعية هو ما تريد إيصاله بوعي.',
      design: 'عطارد التصميم اللاواعي يظهر في كلامك غير المُخطَّط، وفيما يتذكّره الناس من حديثك.',
      ask: 'ما الذي تجد نفسك تشرحه للناس مرة بعد مرة؟',
    },
    Venus: {
      rules: 'تُقرأ الزهرة بوصفها القيم: إحساسك بما هو صحيح وعادل وجميل، وما تقبله وما لا تقبله. وتُري بوابتها القيم التي تجلبها إلى العلاقات والمجتمع.',
      personality: 'زهرة الشخصية الواعية هي القيم التي تقف معها بوعي.',
      design: 'زهرة التصميم اللاواعي قيم يتفاعل معها جسدك، أحيانًا قبل أن تستطيع قول السبب.',
      ask: 'أيّ خطّ لا تتخطّاه أبدًا، ومن أين جاء؟',
    },
    Mars: {
      rules: 'يُقرأ المرّيخ بوصفه المكان الذي تبدأ فيه غير ناضج وتنمو فيه بالتجربة. بوابته طاقة قد تتعامل معها بارتباك في شبابك، وبقوة حقيقية حين تنضج.',
      personality: 'في الجانب الأسود، قد تكون واعيًا بمواضع كنت تبالغ فيها في ردّة فعلك أو تستعجل.',
      design: 'في الجانب الأحمر، يحدث النضج في الجسد، غالبًا بالتجربة المتكرّرة أكثر من الفهم.',
      ask: 'أين نضجت أكثر منذ العشرينات؟',
    },
    Jupiter: {
      rules: 'يُقرأ المشتري بوصفه قانونك الداخلي: المبدأ الذي يجلب لك الحماية والتوسّع حين تحترمه، والمشكلات حين تتجاهله. وتُري بوابته موضوع هذا القانون.',
      personality: 'مشتري الشخصية الواعية مبدأ تستطيع أن تختار العيش به بوعي.',
      design: 'مشتري التصميم اللاواعي مبدأ يعود إليه جسدك دائمًا، وتسير الأمور جيدًا حين تتبعه.',
      ask: 'حين سارت الأمور معك أفضل من المعتاد، أيّ مبدأ كنت تتبع؟',
    },
    Saturn: {
      rules: 'يُقرأ زحل بوصفه الانضباط والنتائج: حيث تمتحنك الحياة، وحيث تقوى عبر الحدود. وتُري بوابته الموضوع الذي تتعلّم فيه، أحيانًا بالطريقة الصعبة، ما يهمّ فعلًا.',
      personality: 'زحل الشخصية الواعية امتحان تعي أنك تواجهه.',
      design: 'زحل التصميم اللاواعي درس يتعلّمه جسدك بالتكرار والنتيجة.',
      ask: 'أيّ درس جعلتك الحياة تتعلّمه أكثر من مرة؟',
    },
    Uranus: {
      rules: 'يُقرأ أورانوس بوصفه غير المألوف: حيث لا تكون تقليديًا أو تسبق وقتك. وتُري بوابته أين تخرج عن المألوف بطبيعتك. ويتحرّك ببطء، فيحمله كثيرون وُلدوا في السنوات نفسها.',
      personality: 'في الجانب الأسود، تعرف أنك مختلف هنا.',
      design: 'في الجانب الأحمر، يلاحظ غيرك جانبك غير المألوف قبلك.',
      ask: 'أين فعلت الأشياء دائمًا على غير ما يفعله من حولك؟',
    },
    Neptune: {
      rules: 'يُقرأ نبتون بوصفه الخفيّ: حيث تكون الأشياء ناعمة أو روحانية أو يصعب رؤيتها بوضوح. وتُري بوابته أين قد تُفرط في المثالية أو ترتبك، وأين قد يكون حدسك عميقًا. ويتحرّك ببطء شديد، فيلوّن جيلًا كاملًا.',
      personality: 'في الجانب الأسود، قد تكون واعيًا بموضوع يصعب أن تراه في نفسك بوضوح.',
      design: 'في الجانب الأحمر، يعيش هذا الموضوع الخفيّ في الجسد ويظهر مع الوقت.',
      ask: 'أين تميل إلى رؤية الأشياء كما تتمنّاها أن تكون؟',
    },
    Pluto: {
      rules: 'يُقرأ بلوتو بوصفه الحقيقة والتحوّل العميق: حيث تتغيّر من الجذور، غالبًا عبر النهايات. وهو أبطأ الكواكب، فيلوّن موضوع جيل كامل.',
      personality: 'في الجانب الأسود، قد تعرف الحقيقة التي جئت لتواجهها.',
      design: 'في الجانب الأحمر، يحدث التحوّل عبر أحداث الحياة أكثر ممّا يحدث بالاختيار.',
      ask: 'أيّ حقيقة غيّرتك تمامًا حين واجهتها؟',
    },
  },
};
