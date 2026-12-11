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
    right: { name: 'قدر شخصي (Right Angle)', text: 'سبعة من البروفايلات الاثني عشر شخصية. حياتك في معظمها تدور حول مسارك وتجاربك أنت. والأشخاص الذين تلتقيهم مهمّون، لكنك لم تأتِ لتُكمل معهم قدرًا مشتركًا، بل لتعيش طريقك أنت بكامله.' },
    juxta: { name: 'قدر ثابت (Juxtaposition)', text: 'البروفايل 4/1 وحيد من نوعه. يقف بين الشخصي والجماعي: تسير حياتك على سكّة ثابتة ومحدّدة، وتكون في أفضل حالاتك حين تبقى وفيًّا لها بدل أن تنحني مع كل اتجاه جديد.' },
    left: { name: 'قدر مع الآخرين (Left Angle)', text: 'أربعة بروفايلات تتجاوز الشخصي. حياتك مرتبطة بعمق بمن تلتقيهم: العلاقات واللقاءات تشكّل طريقك، وجزء من غايتك يكتمل عبر الآخرين.' },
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
      work: 'تقدّم أفضل أعمالك بعد أن تدرس الأرض جيدًا ثم تختبرها عمليًا. فتصبح الشخص الذي يعرف ما ينجح فعلًا.',
      love: 'تحتاج إلى علاقة تستطيع الوثوق بها، وتتعلّم ما تريده بالتجربة. بعض العلاقات لن تدوم، وكل واحدة منها تعلّمك شيئًا حقيقيًا.',
      live: 'امنح نفسك وقتًا للبحث قبل الخطوات الكبيرة، وتعامل مع كل خطأ بوصفه معلومة. فالأمان يأتي من المعرفة مع التجربة.',
      try: 'اختر شيئًا لم تكن متأكدًا منه، واقرأ عنه جيدًا، وجرّبه مرة، ثم اكتب ما تعلّمته.',
    },
    '1/4': {
      work: 'تبني أساسًا صلبًا من المعرفة ثم تشاركه عبر شبكتك. والفرص تأتي عبر أشخاص يعرفونك ويثقون بك.',
      love: 'الصداقة والأمان أولًا. غالبًا ما تحبّ أشخاصًا تعرفهم أصلًا، وتحتاج إلى أرض ثابتة قبل أن تنفتح.',
      live: 'واصل التعلّم بعمق، وابقَ على تواصل مع أهلك ومعارفك. خطوتك التالية غالبًا تأتي عبر شخص تعرفه، لا عبر غريب.',
      try: 'شارك شيئًا تعرفه جيدًا مع ثلاثة أشخاص من شبكتك هذا الأسبوع، ولاحظ ما يعود إليك.',
    },
    '2/4': {
      work: 'لديك مواهب طبيعية لا ترى معظمها، وشبكتك تظل تناديك لتستعملها. والعمل المناسب غالبًا يأتي عبر شخص يعرفك.',
      love: 'تحتاج إلى شريك يكون صديقًا أيضًا، ويحترم حاجتك إلى الانسحاب إلى مساحتك. والعلاقات تنمو من أشخاص في دائرتك أصلًا.',
      live: 'احمِ وقتك الخاص، ففيه تنمو مواهبك. ثم قل «نعم» للنداءات المناسبة من أشخاص تثق بهم.',
      try: 'لاحظ من ناداك مؤخرًا من أجل موهبة، واستجب لنداء واحد منها هذا الأسبوع.',
    },
    '2/5': {
      work: 'لديك مواهب طبيعية، ويُسقط عليك الغرباء الحلول: «أنت قادر على إصلاح هذا». وحين يكون النداء صحيحًا، تقدّم أجوبة عملية.',
      love: 'تحتاج إلى خصوصية ومساحة في العلاقة. قد يرى الناس فيك أكثر ممّا أنت، فينمو القرب الحقيقي حين يعرفونك فعلًا.',
      live: 'استجب فقط للنداءات التي تشعر أنها صحيحة، واحفظ سمعتك بتقديم مساعدة عملية ثم التراجع.',
      try: 'قبل أن تقول «نعم» لشخص يريدك أن تُصلح له شيئًا، اسأل: ما المتوقّع منّي بالضبط؟',
    },
    '3/5': {
      work: 'تتعلّم بالتجربة والخطأ، ويفترض الناس أنك قادر على حلّ مشكلاتهم. وخبرتك فيما لا ينجح تصبح اختصاصك.',
      love: 'العلاقات جزء من تجاربك. قد تُعقد روابط وتنكسر، وكل واحدة تمنحك حكمة عملية فيما تريده.',
      live: 'انظر إلى الأخطاء بوصفها بحثًا، ولا تقدّم إلا حلولًا اختبرتها بنفسك. هكذا تحمي سمعتك.',
      try: 'اكتب ثلاثة أشياء «فشلت» معك، وما علّمك كلٌّ منها وتستعمله الآن.',
    },
    '3/6': {
      work: 'بداية حياتك مليئة بالتجارب، ثم تصبح مرشدًا موضوعيًا رأى كل شيء. وغالبًا يغيّر طريقك اتجاهه عدّة مرات قبل أن يستقرّ.',
      love: 'قد تمرّ بعدّة علاقات وأنت تتعلّم ما تريده. ومع الوقت تبحث عن رابط عميق تثق به.',
      live: 'اصبر على سنوات التجربة والخطأ، فالنظرة التي تكتسبها تصير حكمة تشاركها لاحقًا.',
      try: 'انظر إلى السنوات العشر الماضية، وسمِّ اللحظة التي بدأت فيها ترى تجاربك من مسافة أهدأ.',
    },
    '4/6': {
      work: 'شبكتك هي كل شيء: الفرص تأتي عبر أشخاص تعرفهم. ومع الوقت تصبح قدوة يتطلّع إليها الناس في طريقة العيش.',
      love: 'غالبًا ما تجد الحب عبر الأصدقاء، وتبحث عن الشريك المثالي. والصداقة أساس أي علاقة تدوم.',
      live: 'استثمر في أهلك ومعارفك، وامنح نفسك وقتًا. فأنت تنمو من التجربة إلى المراقبة إلى أن تصبح مثالًا.',
      try: 'تواصل هذا الأسبوع مع صديق قديم، دون أن تحتاج منه شيئًا.',
    },
    '4/1': {
      work: 'تتبع طريقًا محدّدًا مبنيًا على معرفة صلبة، وتشاركه عبر شبكتك. وتكون في أفضل حالاتك حين لا تحني اتجاهك لإرضاء الآخرين.',
      love: 'تحتاج إلى شريك يقبلك كما أنت. والصداقة والوفاء أهمّ من الحماس.',
      live: 'اعرف أساسك وابقَ عليه، فثباتك يُلهم من حولك.',
      try: 'اكتب الاتجاه الوحيد الذي تعود إليه دائمًا، وانظر إن كانت خططك الحالية تدعمه.',
    },
    '5/1': {
      work: 'يفترض الناس أنك قادر على إنقاذ الموقف، وحين تكون قد أنجزت بحثك، فأنت قادر فعلًا. تقدّم حلولًا عملية تنفع الجميع.',
      love: 'قد يُسقط عليك الشركاء صورًا مثالية، فتحتاج إلى من يرى ما وراء هذه الصورة، أنت الحقيقي.',
      live: 'ابحث قبل أن تتقدّم، وكن واضحًا فيما تستطيع تقديمه وما لا تستطيع. ثم تراجع حين ينتهي العمل.',
      try: 'في المرة القادمة التي يتوقّع منك أحد أن تُصلح شيئًا، اسأل نفسك: هل أملك المعرفة التي تدعم هذا؟',
    },
    '5/2': {
      work: 'يراك الناس حلّالًا للمشكلات بالفطرة، وتحتاج إلى وقت وحدك لتطوير مواهبك. وكثيرًا ما يُطلب منك تقديم حلول عملية.',
      love: 'تحتاج إلى خصوصية ومساحة، وإلى شريك لا يحبسك في خيال عمّن تكون.',
      live: 'استجب للنداءات الصحيحة، وقدّم حلًّا عمليًا، واحمِ وقت انسحابك كي ترتاح موهبتك.',
      try: 'احجز وقتًا لنفسك هذا الأسبوع قبل أن تتولّى مشكلة شخص آخر.',
    },
    '6/2': {
      work: 'تمرّ بثلاث مراحل: تجربة وخطأ حتى نحو الثلاثين، ثم تراجع ومراقبة حتى نحو الخمسين، ثم تعيش قدوةً. وتُطلب مواهبك الطبيعية على امتداد الطريق.',
      love: 'تبحث عن توأم الروح، وتحتاج إلى شريك يحترم حاجتك إلى المساحة وبحثك عن شيء حقيقي.',
      live: 'ثق بأن توقيتك طويل، وأن كل مرحلة تُعدّك للتي تليها.',
      try: 'سمِّ المرحلة التي أنت فيها الآن من المراحل الثلاث، وما الذي تطلبه منك.',
    },
    '6/3': {
      work: 'طريقك مليء بالتجارب، ثم المراقبة، ثم الحكمة. وحتى في مراحل لاحقة من حياتك تظل تختبر ما ينجح، وهذا ما يجعل مثالك صادقًا.',
      love: 'قد تمرّ العلاقات بتغيّرات وأنت تتعلّم. وتبحث عن رابط يستطيع أن يحمل تجاربك وبحثك عن المثالي.',
      live: 'كن لطيفًا مع التعثّرات، فمرحلة القدوة لديك مبنية على كل ما جرّبته.',
      try: 'اكتب قناعة واحدة غيّرتها بعد أن أرتك التجربة أنها خطأ.',
    },
  },
};
