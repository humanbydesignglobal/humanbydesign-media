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
      rules: 'الشمس بتحمل تقريباً 70% من بصمة تصميمك. الـ gate اللي هيّي فيها هيّي الموضوع الأساسي عندك: الشي اللي بتشعّه واللي الناس بيحسّوه منّك أوّل شي. مع الأرض، بتعمل قلب الـ incarnation cross تبعك.',
      personality: 'الشمس بالـ Personality هيّي الموضوع اللي بتعرفه وبتشوف حالك فيه. هوّي اللي بتقول عنّه "هيدا أنا".',
      design: 'الشمس بالـ Design هيّي الموضوع اللي جسمك بيعيشه من دون تفكير. الناس غالباً بيشوفوه فيك قبل ما تشوفه إنت.',
      ask: 'وين الناس أصلاً بيحسّوا هالموضوع منّك، من دون ما تحاول؟',
    },
    Earth: {
      rules: 'الأرض دايماً مقابل الشمس بالزبط. الـ gate تبعها هوّي اللي بيثبّتك: لما تعيشه، بتحسّ حالك ثابت ومتوازن. الشمس هيّي اللي بتعبّر عنّه، والأرض هيّي اللي بتحملك وإنت عم تعبّر.',
      personality: 'الأرض بالـ Personality هيّي ثبات فيك ترجعله بوعي لما تحسّ إنو الحياة مش ثابتة.',
      design: 'الأرض بالـ Design هيّي ثبات جسمك بيلاقيه لحالو، غالباً عبر روتين جسدي ومطارح.',
      ask: 'شو بيرجّعك لحالك لما تحسّ إنك مشتّت؟',
    },
    'North Node': {
      rules: 'الـ Nodes بيوصفوا محيطك واتجاهك: نوع المطارح والناس والتجارب اللي بتمرق فيها. الـ North Node بتنقرا كالاتجاه اللي بيصير أهمّ من نصّ العمر وطالع (بيقولوا غالباً من حوالي 38 لـ 40).',
      personality: 'عالجهة السودا، بتورجي النظرة اللي بتكبر فيها بعدين بالحياة.',
      design: 'عالجهة الحمرا، بتورجي نوع المحيط اللي جسمك بينجذبله كل ما تكبر.',
      ask: 'أي نوع من الأجواء عم تلاقي حالك رايح صوبه؟',
    },
    'South Node': {
      rules: 'الـ South Node بتنقرا كالمحيط والاتجاه اللي شكّلوا أوّل حياتك، تقريباً لنصّ العمر. هيّي الخلفيّة اللي كبرت فيها وتعلّمت منها.',
      personality: 'عالجهة السودا، بتورجي النظرة اللي كنت بتعرفها أكتر وإنت صغير.',
      design: 'عالجهة الحمرا، بتورجي المحيط اللي جسمك كان مرتاح فيه أكتر بالأوّل.',
      ask: 'شو علّمك محيطك الأوّل وبعدك عم تستعمله؟',
    },
    Moon: {
      rules: 'القمر بينقرا كالقوّة اللي بتحرّكك: شو بيدفشك وبيخلّيك تكمّل. الـ gate تبعه بيورجي الطاقة اللي بتحفّزك، غالباً بطريقة بتحسّها أكتر من ما بتعرف تشرحها.',
      personality: 'القمر بالـ Personality هوّي دافع واعي فيه وبتعرف تسمّيه.',
      design: 'القمر بالـ Design هوّي دافع ماشي من تحت، ويمكن ما تنتبهله إلّا لما ترجع تطلّع على خياراتك.',
      ask: 'شو بيضلّ يشدّك لقدّام، حتى لما تكون تعبان؟',
    },
    Mercury: {
      rules: 'عطارد بينقرا كالتواصل: شو إنت هون لتقول، وكيف تفكيرك بيطلع بالكلام. الـ gate تبعه بيلوّن المواضيع اللي بتضلّ تحكي فيها.',
      personality: 'عطارد بالـ Personality هوّي اللي بدّك توصّله بوعي.',
      design: 'عطارد بالـ Design بيبيّن بكيف بتحكي من دون تخطيط، وبالشي اللي الناس بيتذكّروه من حكيك.',
      ask: 'شو بتلاقي حالك عم تشرحه للناس مرّة ورا مرّة؟',
    },
    Venus: {
      rules: 'الزهرة بتنقرا كالقيم: إحساسك بشو صحّ وعادل وحلو، وشو بتقبل وشو ما بتقبل. الـ gate تبعها بيورجي القيم اللي بتجيبها عالعلاقات والمجتمع.',
      personality: 'الزهرة بالـ Personality هيّي القيم اللي واقف معها بوعي.',
      design: 'الزهرة بالـ Design هيّي قيم جسمك بيتفاعل معها، أحياناً قبل ما تعرف تقول ليش.',
      ask: 'أي خطّ عمرك ما بتتخطّاه، ومن وين إجا؟',
    },
    Mars: {
      rules: 'المرّيخ بينقرا كالمطرح اللي بتبلّش فيه مش ناضج وبتكبر فيه بالتجربة. الـ gate تبعه طاقة يمكن تتعامل معها بخربطة وإنت صغير، وبقوّة حقيقيّة لما تنضج.',
      personality: 'عالجهة السودا، يمكن تكون واعي وين كنت تبالغ بردّة فعلك أو تستعجل.',
      design: 'عالجهة الحمرا، النضج بيصير بالجسم، غالباً بالتجربة المتكرّرة أكتر من الفهم.',
      ask: 'وين كبرت أكتر شي من وقت العشرينات؟',
    },
    Jupiter: {
      rules: 'المشتري بينقرا كقانونك الداخلي: المبدأ اللي بيجيبلك حماية وتوسّع لما تحترمه، ومشاكل لما تتجاهله. الـ gate تبعه بيورجي عن شو هالقانون.',
      personality: 'المشتري بالـ Personality هوّي مبدأ فيك تختار تعيش فيه بوعي.',
      design: 'المشتري بالـ Design هوّي مبدأ جسمك بيضلّ يرجعله، والشغلات بتمشي منيح لما تلحقه.',
      ask: 'لما مشيت الشغلات معك أحسن من العادة، أي مبدأ كنت لاحق؟',
    },
    Saturn: {
      rules: 'زحل بينقرا كالانضباط والنتائج: وين الحياة بتمتحنك، ووين بتقوى عبر الحدود. الـ gate تبعه بيورجي الموضوع اللي بتتعلّم فيه، أحياناً عالصعب، شو المهم فعلاً.',
      personality: 'زحل بالـ Personality هوّي امتحان واعي إنك عم تواجهه.',
      design: 'زحل بالـ Design هوّي درس جسمك بيتعلّمه بالتكرار والنتيجة.',
      ask: 'أي درس الحياة خلّتك تتعلّمه أكتر من مرّة؟',
    },
    Uranus: {
      rules: 'أورانوس بينقرا كالغريب: وين إنت مش تقليدي أو سابق وقتك. الـ gate تبعه بيورجي وين بتطلع عن المألوف بشكل طبيعي. بيتحرّك ببطء، فناس كتير مولودين بنفس السنين عندهم ياه.',
      personality: 'عالجهة السودا، بتعرف إنك مختلف هون.',
      design: 'عالجهة الحمرا، غيرك بيلاحظ جهتك الغريبة قبلك.',
      ask: 'وين دايماً عملت الشغلات غير عن كل اللي حواليك؟',
    },
    Neptune: {
      rules: 'نبتون بينقرا كالمخفي: وين الشغلات ناعمة أو روحانيّة أو صعب تنشاف بوضوح. الـ gate تبعه بيورجي وين ممكن تثاليّ أو تتخربط، ووين كمان ممكن يكون حدسك عميق. بيتحرّك ببطء كتير، فبيعلّم جيل كامل.',
      personality: 'عالجهة السودا، يمكن تكون واعي لموضوع صعب تشوفه بوضوح بحالك.',
      design: 'عالجهة الحمرا، هالموضوع المخفي عايش بالجسم وبيبيّن مع الوقت.',
      ask: 'وين بتميل تشوف الشغلات متل ما بتتمنّاها تكون؟',
    },
    Pluto: {
      rules: 'بلوتو بينقرا كالحقيقة والتحوّل العميق: وين بتتغيّر من الجذر، غالباً عبر النهايات. هوّي الأبطأ بين الكل، فبيعلّم موضوع جيل كامل.',
      personality: 'عالجهة السودا، يمكن تعرف الحقيقة اللي إنت هون لتواجهها.',
      design: 'عالجهة الحمرا، التحوّل بيصير بأحداث الحياة أكتر من ما بيصير بالاختيار.',
      ask: 'أي حقيقة غيّرتك كلياً لما واجهتها؟',
    },
  },
};
