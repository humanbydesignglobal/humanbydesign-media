// The 12 profiles in depth (1 Dec 2026). angle: personal, fixed or transpersonal life theme.
// work, love, live: how the two lines play out together. try: one experiment. EN + Lebanese AR.
type Lang = 'en' | 'ar';
export type Angle = 'right' | 'juxta' | 'left';
export interface ProfileDeep { work: string; love: string; live: string; try: string }

export const PROFILE_ANGLE: Record<string, Angle> = {
  '1/3': 'right', '1/4': 'right', '2/4': 'right', '2/5': 'right', '3/5': 'right', '3/6': 'right', '4/6': 'right',
  '4/1': 'juxta', '5/1': 'left', '5/2': 'left', '6/2': 'left', '6/3': 'left',
};

export const ANGLE_TEXT: Record<Lang, Record<Angle, { name: string; text: string }>> = {
  en: {
    right: { name: 'Personal destiny (Right Angle)', text: 'Seven of the twelve profiles are personal. Your life is mostly about your own process and your own experiences. The people you meet matter, but you are not here to fulfil a shared karma with them; you are here to live your own path fully.' },
    juxta: { name: 'Fixed fate (Juxtaposition)', text: 'The 4/1 is the only profile of its kind. It sits between personal and transpersonal: your life follows a fixed, specific track, and you are at your best when you stay true to it rather than bending to every new direction.' },
    left: { name: 'Transpersonal karma (Left Angle)', text: 'Four profiles are transpersonal. Your life is deeply tied to the people you meet: relationships and encounters shape your path, and part of your purpose is fulfilled through others.' },
  },
  ar: {
    right: { name: 'قدر شخصي (Right Angle)', text: 'سبعة من الـ 12 profile شخصيّين. حياتك بأغلبها عن مسارك وتجاربك إنت. الناس اللي بتلتقيهم مهمّين، بس مش جايي تكمّل معهم قدر مشترك، جايي تعيش طريقك إنت عالآخر.' },
    juxta: { name: 'قدر ثابت (Juxtaposition)', text: 'الـ 4/1 هوّي الـ profile الوحيد من نوعه. واقف بين الشخصي والجماعي: حياتك ماشية على سكّة ثابتة ومحدّدة، وبتكون بأحسن حالك لما تضلّك وفي إلها بدل ما تنحني مع كل اتجاه جديد.' },
    left: { name: 'قدر مع الناس (Left Angle)', text: 'أربعة profiles بيتخطّوا الشخصي. حياتك مربوطة كتير بالناس اللي بتلتقيهم: العلاقات واللقاءات بتشكّل طريقك، وجزء من هدفك بيكمل عبر غيرك.' },
  },
};

export const PROFILES_DEEP: Record<Lang, Record<string, ProfileDeep>> = {
  en: {
    '1/3': {
      work: 'You do your best work once you have studied the ground properly and then tested it in practice. You become the person who knows what actually works.',
      love: 'You want a relationship you can trust, and you learn what you need by trying. Some relationships will not last, and each one teaches you something real.',
      live: 'Give yourself time to research before big moves, and treat every mistake as information. Security comes from knowledge plus experience.',
      try: 'Pick one thing you have been unsure about, read properly about it, then try it once and write down what you learned.',
    },
    '1/4': {
      work: 'You build a solid base of knowledge and then share it through your network. Opportunities come through people who already know and trust you.',
      love: 'Friendship and security come first. You tend to fall for people you already know, and you need stable ground before you open up.',
      live: 'Keep learning deeply, and stay connected to your people. Your next step usually comes through someone you know, not a stranger.',
      try: 'Share one thing you know well with three people in your network this week, and notice what comes back.',
    },
    '2/4': {
      work: 'You have natural talents you do not fully see, and your network keeps calling you out to use them. The right work usually comes through someone who knows you.',
      love: 'You need a partner who is also a friend, and who respects your need to retreat into your own space. Relationships grow from people already in your circle.',
      live: 'Protect your alone time, because that is where your gifts grow. Then say yes to the right calls from people you trust.',
      try: 'Notice who has called you out for a talent recently. Answer one of those calls this week.',
    },
    '2/5': {
      work: 'You have natural gifts, and strangers tend to project solutions onto you: "you could fix this". When the call is right, you deliver practical answers.',
      love: 'You need privacy and space in a relationship. People may see you as more than you are, so real intimacy grows when they get to know the real you.',
      live: 'Answer only the calls that feel right, and keep your reputation by delivering practical help, then stepping back.',
      try: 'Before saying yes to someone who wants you to fix something, ask what exactly they expect from you.',
    },
    '3/5': {
      work: 'You learn by trial and error, and people project that you can solve their problems. Your experience of what does not work becomes your expertise.',
      love: 'Relationships are part of your experimenting. Bonds may form and break, and each one gives you practical wisdom about what you need.',
      live: 'See mistakes as research, and only offer solutions you have tested yourself. That protects your reputation.',
      try: 'Write down three things that "failed" for you and what each one taught you that you now use.',
    },
    '3/6': {
      work: 'Your early life is full of experiments; later you become an objective guide who has seen it all. Your path often changes direction several times before it settles.',
      love: 'You may go through several relationships while you learn what you need. Over time you look for a deep, trustworthy bond.',
      live: 'Be patient with your trial-and-error years. The perspective you gain becomes wisdom you can share later.',
      try: 'Look back over the last ten years and name the moment you started seeing your experiences from a calmer distance.',
    },
    '4/6': {
      work: 'Your network is everything: opportunities come through people you know. Over time you become a role model others look up to for how to live.',
      love: 'You often find love through friends, and you look for the ideal partner. Friendship is the base of any lasting relationship.',
      live: 'Invest in your people, and give yourself time. You grow from experimenting to observing to being an example.',
      try: 'Reach out to one old friend this week, without needing anything from them.',
    },
    '4/1': {
      work: 'You follow a specific path built on solid knowledge, and you share it through your network. You do best when you do not bend your direction to please others.',
      love: 'You need a partner who accepts that you are who you are. Friendship and loyalty matter more than excitement.',
      live: 'Know your foundation and stay with it. Your stability inspires the people around you.',
      try: 'Write down the one direction you keep returning to, and check if your current plans support it.',
    },
    '5/1': {
      work: 'People project that you can save the day, and when you have done your research, you can. You offer practical, universal solutions.',
      love: 'Partners may project ideals onto you. You need someone who sees past the projection to the real you.',
      live: 'Research before you step in, and be clear about what you can and cannot deliver. Then step back once the job is done.',
      try: 'The next time someone expects you to fix something, ask yourself: do I have the knowledge to back this up?',
    },
    '5/2': {
      work: 'You are seen as a natural problem solver, and you need alone time to develop your gifts. You are often called in for practical solutions.',
      love: 'You need privacy and space, and a partner who does not hold you to a fantasy of who you are.',
      live: 'Answer the right calls, deliver practically, and protect your retreat time so your talent can rest.',
      try: 'Block out time alone this week before taking on anyone else\'s problem.',
    },
    '6/2': {
      work: 'You move through three phases: trial and error until about 30, stepping back and observing until about 50, then living as a role model. Your natural talents get called out along the way.',
      love: 'You look for a soulmate, and you need a partner who respects your need for space and your search for something real.',
      live: 'Trust that your timing is long. Each phase prepares you for the next.',
      try: 'Name which of the three phases you are in now and what it is asking of you.',
    },
    '6/3': {
      work: 'Your path is full of experiments, then observation, then wisdom. Even later in life you keep testing what works, which keeps your example honest.',
      love: 'Relationships may go through changes while you learn. You look for a bond that can hold both your experimenting and your search for the ideal.',
      live: 'Be gentle with the bumps. Your role model phase is built on everything you have tried.',
      try: 'List one belief that you changed after experience proved it wrong.',
    },
  },
  ar: {
    '1/3': {
      work: 'بتعطي أحسن شغل بعد ما تدرس الأرض منيح وبعدين تجرّبها بالعملي. بتصير الشخص اللي بيعرف شو فعلاً بيمشي.',
      love: 'بدّك علاقة فيك تثق فيها، وبتتعلّم شو بدّك بالتجربة. في علاقات ما رح تدوم، وكل وحدة بتعلّمك شي حقيقي.',
      live: 'عطي حالك وقت تبحث قبل الخطوات الكبيرة، وتعامل مع كل غلطة كمعلومة. الأمان بيجي من المعرفة مع التجربة.',
      try: 'اختار شي كنت مش متأكّد منّه، اقرا عنّه منيح، جرّبه مرّة، واكتب شو تعلّمت.',
    },
    '1/4': {
      work: 'بتبني أساس صلب من المعرفة وبعدين بتشاركه عبر شبكتك. الفرص بتجي عبر ناس بيعرفوك وبيثقوا فيك.',
      love: 'الصداقة والأمان أوّل شي. غالباً بتحبّ ناس بتعرفهم أصلاً، وبتحتاج أرض ثابتة قبل ما تنفتح.',
      live: 'ضلّك تعلّم بعمق، وضلّك على تواصل مع ناسك. خطوتك الجاية غالباً بتجي عبر حدا بتعرفه، مش غريب.',
      try: 'شارك شي بتعرفه منيح مع تلات أشخاص من شبكتك هالجمعة، وانتبه شو بيرجعلك.',
    },
    '2/4': {
      work: 'عندك مواهب طبيعيّة ما بتشوفها كلّها، وشبكتك بتضلّ تناديك لتستعملها. الشغل الصح غالباً بيجي عبر حدا بيعرفك.',
      love: 'بدّك شريك يكون كمان صاحب، ويحترم حاجتك تنسحب عمساحتك. العلاقات بتكبر من ناس أصلاً بدايرتك.',
      live: 'احمي وقتك لحالك، لأنو هونيك بتكبر مواهبك. وبعدين قول إيه للنداءات الصح من ناس بتثق فيهم.',
      try: 'انتبه مين ناداك مؤخراً على موهبة. جاوب على نداء واحد منهم هالجمعة.',
    },
    '2/5': {
      work: 'عندك مواهب طبيعيّة، والغرب بيحطّوا عليك حلول: "إنت بتقدر تصلّح هيدا". لما يكون النداء صح، بتعطي أجوبة عمليّة.',
      love: 'بتحتاج خصوصيّة ومساحة بالعلاقة. الناس ممكن يشوفوك أكتر من ما إنت، فالقرب الحقيقي بيكبر لما يتعرّفوا عليك فعلاً.',
      live: 'جاوب بس عالنداءات اللي بتحسّها صح، وحافظ على سمعتك بإنك تعطي مساعدة عمليّة، وبعدين ترجع لورا.',
      try: 'قبل ما تقول إيه لحدا بدّه ياك تصلّحله شي، اسأل شو بالزبط متوقّع منّك.',
    },
    '3/5': {
      work: 'بتتعلّم بالتجربة والغلط، والناس بيفترضوا إنك بتقدر تحلّ مشاكلهم. خبرتك بالشي اللي ما بيمشي بتصير اختصاصك.',
      love: 'العلاقات جزء من تجاربك. ممكن روابط تتعمل وتنكسر، وكل وحدة بتعطيك حكمة عمليّة عن شو بدّك.',
      live: 'شوف الأغلاط كبحث، وما تقدّم إلّا حلول جرّبتها بحالك. هيك بتحمي سمعتك.',
      try: 'اكتب تلات شغلات "فشلت" معك وشو علّمتك كل وحدة وعم تستعمله هلّق.',
    },
    '3/6': {
      work: 'أوّل حياتك مليانة تجارب، وبعدين بتصير مرشد موضوعي شاف كل شي. طريقك غالباً بيغيّر اتجاه كذا مرّة قبل ما يستقرّ.',
      love: 'يمكن تمرق بكذا علاقة وإنت عم تتعلّم شو بدّك. مع الوقت بتدوّر على رابط عميق بتثق فيه.',
      live: 'اصبر على سنين التجربة والغلط. النظرة اللي بتكسبها بتصير حكمة بتشاركها بعدين.',
      try: 'ارجع على آخر عشر سنين وسمّي اللحظة اللي بلّشت فيها تشوف تجاربك من مسافة أهدى.',
    },
    '4/6': {
      work: 'شبكتك هيّي كل شي: الفرص بتجي عبر ناس بتعرفهم. مع الوقت بتصير قدوة الناس بيطلّعوا فيها لكيف يعيشوا.',
      love: 'غالباً بتلاقي الحبّ عبر الأصحاب، وبتدوّر عالشريك المثالي. الصداقة هيّي الأساس لأي علاقة بتدوم.',
      live: 'استثمر بناسك، وعطي حالك وقت. بتكبر من التجربة للمراقبة لإنك تكون مثال.',
      try: 'احكي مع صاحب قديم هالجمعة، من دون ما تحتاج منّه شي.',
    },
    '4/1': {
      work: 'بتلحق طريق محدّد مبني على معرفة صلبة، وبتشاركه عبر شبكتك. بتكون بأحسن حالك لما ما تحني اتجاهك لترضي غيرك.',
      love: 'بدّك شريك بيقبل إنك متل ما إنت. الصداقة والوفا أهمّ من الحماس.',
      live: 'اعرف أساسك وضلّك معه. ثباتك بيلهم اللي حواليك.',
      try: 'اكتب الاتجاه الوحيد اللي بتضلّ ترجعله، وشوف إذا خططك هلّق عم تدعمه.',
    },
    '5/1': {
      work: 'الناس بيفترضوا إنك بتقدر تنقذ الموقف، ولما تكون عامل بحثك، فعلاً بتقدر. بتقدّم حلول عمليّة بتنفع الكل.',
      love: 'الشركاء ممكن يحطّوا عليك مثاليّات. بتحتاج حدا يشوف ورا هالصورة لإنت الحقيقي.',
      live: 'ابحث قبل ما تفوت، وكون واضح شو فيك تقدّم وشو لأ. وبعدين ارجع لورا لما يخلص الشغل.',
      try: 'المرّة الجاية لما حدا يتوقّع منّك تصلّح شي، اسأل حالك: عندي المعرفة اللي بتدعم هالشي؟',
    },
    '5/2': {
      work: 'الناس بيشوفوك حلّال مشاكل بالطبيعة، وبتحتاج وقت لحالك لتطوّر مواهبك. كتير مرّات بيطلبوك لحلول عمليّة.',
      love: 'بتحتاج خصوصيّة ومساحة، وشريك ما يحبسك بخيال عن مين إنت.',
      live: 'جاوب النداءات الصح، اعطي حلّ عملي، واحمي وقت انسحابك لترتاح موهبتك.',
      try: 'احجز وقت لحالك هالجمعة قبل ما تاخد مشكلة حدا تاني.',
    },
    '6/2': {
      work: 'بتمرق بتلات مراحل: تجربة وغلط لحوالي الـ 30، بعدين بترجع لورا وبتراقب لحوالي الـ 50، وبعدين بتعيش كقدوة. مواهبك الطبيعيّة بتنطلب عالطريق.',
      love: 'بتدوّر على توأم روح، وبتحتاج شريك يحترم حاجتك للمساحة وبحثك عن شي حقيقي.',
      live: 'ثق إنو توقيتك طويل. كل مرحلة بتحضّرك للجاية.',
      try: 'سمّي بأي مرحلة من التلاتة إنت هلّق وشو عم تطلب منّك.',
    },
    '6/3': {
      work: 'طريقك مليان تجارب، بعدين مراقبة، بعدين حكمة. حتى بعدين بالحياة بتضلّك تجرّب شو بيمشي، وهيدا بيخلّي مثالك صادق.',
      love: 'العلاقات ممكن تمرق بتغييرات وإنت عم تتعلّم. بتدوّر على رابط بيقدر يحمل تجاربك وبحثك عن المثالي.',
      live: 'كون حنون مع الخبطات. مرحلة القدوة عندك مبنيّة على كل شي جرّبته.',
      try: 'اكتب قناعة وحدة غيّرتها بعد ما التجربة ورجتك إنها غلط.',
    },
  },
};
