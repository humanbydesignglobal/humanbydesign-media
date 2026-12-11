// The 384 gate lines: how YOU live a gate, depending on the line of your activation.
// Human by Design's own words, true to Ra Uru Hu's line keynotes. EN + simple MSA (فصحى).
// Cici, 12 Dec 2026: "go deep and dont be repetitive".
export interface GateLine { en: string; ar: string }
export const GATE_LINES: Record<number, Record<number, GateLine>> = {
 "1": {
  "1": {
   "en": "Your creativity does not wait for the right mood or permission. It comes through you whether or not anyone is watching, so the work is to keep the channel open, not to force it.",
   "ar": "إبداعك لا ينتظر المزاج المناسب ولا الإذن. يمرّ عبرك سواء رآك أحد أم لا، فمهمّتك أن تُبقي القناة مفتوحة، لا أن تُجبرها."
  },
  "2": {
   "en": "Your expression carries warmth. When you create from love for the thing itself, people feel lit up by it, often without knowing why.",
   "ar": "في تعبيرك دفء. حين تبدع حبًّا بالشيء نفسه، يشعر الناس بأنهم أُضيئوا به، غالبًا دون أن يعرفوا السبب."
  },
  "3": {
   "en": "You have the stamina to stay with a creative project through its dull middle. Energy for the long haul is your gift; burning out is the warning sign you stopped resting.",
   "ar": "لديك القدرة على البقاء مع المشروع الإبداعي في منتصفه الممل. طاقة المسافات الطويلة موهبتك، والاحتراق إشارة إلى أنك توقّفت عن الراحة."
  },
  "4": {
   "en": "Your best work is made alone. Solitude is not loneliness for you; it is the room where your originality can hear itself.",
   "ar": "أفضل أعمالك تُصنع في العزلة. الوحدة ليست وحشة بالنسبة إليك، بل الغرفة التي تسمع فيها أصالتك نفسها."
  },
  "5": {
   "en": "People project that your creative vision will lead them somewhere. When your work is practical as well as original, it can change how a whole group sees things.",
   "ar": "يُسقط الناس عليك أن رؤيتك الإبداعية ستقودهم إلى مكان ما. وحين يكون عملك عمليًا وأصيلًا معًا، قد يغيّر نظرة جماعة كاملة."
  },
  "6": {
   "en": "Over time you see your own creativity from a distance, without needing it to be loved. That objectivity is what makes your work trustworthy later in life.",
   "ar": "مع الوقت ترى إبداعك من مسافة، دون أن تحتاج إلى أن يُحَب. هذه الموضوعية هي ما يجعل عملك جديرًا بالثقة في مراحل لاحقة من حياتك."
  }
 },
 "2": {
  "1": {
   "en": "You sense direction through intuition before you can explain it. Trust the first quiet pull; the reasons usually arrive later.",
   "ar": "تستشعر الاتجاه بالحدس قبل أن تستطيع شرحه. ثق بالجذبة الهادئة الأولى، فالأسباب تصل عادة لاحقًا."
  },
  "2": {
   "en": "Your sense of direction works best when you are not trying. Others notice your natural knowing before you do, and call on it.",
   "ar": "يعمل إحساسك بالاتجاه أفضل حين لا تحاول. يلاحظ الآخرون معرفتك الطبيعية قبلك، فينادونها."
  },
  "3": {
   "en": "You find your direction by bumping into what is not it. Detours are not wasted; each one sharpens the compass.",
   "ar": "تجد اتجاهك بالاصطدام بما ليس هو. المنعطفات ليست هدرًا، فكلٌّ منها يشحذ البوصلة."
  },
  "4": {
   "en": "You hold the direction privately and do not need to announce it. Keeping your plans close protects them until they are ready.",
   "ar": "تحمل الاتجاه في سرّك ولا تحتاج إلى إعلانه. إبقاء خططك قريبة منك يحميها حتى تنضج."
  },
  "5": {
   "en": "People look to you to point the way, especially in uncertain times. Give direction only when you genuinely sense it; guessing costs you trust.",
   "ar": "يتطلّع إليك الناس ليدلّهم على الطريق، خاصة في الأوقات الغامضة. لا تُعطِ اتجاهًا إلا حين تستشعره حقًّا، فالتخمين يكلّفك الثقة."
  },
  "6": {
   "en": "With time you become a calm, wise guide for direction, able to see where things are heading without being caught in them.",
   "ar": "مع الوقت تصبح مرشدًا هادئًا حكيمًا في الاتجاه، ترى إلى أين تمضي الأمور دون أن تعلق فيها."
  }
 },
 "3": {
  "1": {
   "en": "You need a framework before you can handle chaos. Learning the basics of something new calms you and lets the new order emerge.",
   "ar": "تحتاج إلى إطار قبل أن تتعامل مع الفوضى. تعلّم أساسيات الجديد يهدّئك ويسمح للنظام الجديد بالظهور."
  },
  "2": {
   "en": "You meet confusion with an innocent, open curiosity. You do not panic in the mess; you wait, and something new takes shape around you.",
   "ar": "تقابل الارتباك بفضول بريء ومنفتح. لا ترتعب في الفوضى، بل تنتظر، فيتشكّل شيء جديد من حولك."
  },
  "3": {
   "en": "You learn how to bring order by trying, failing and trying again. Your chaos-to-order stories become very useful to others.",
   "ar": "تتعلّم كيف تجلب النظام بالمحاولة والفشل والمحاولة من جديد. وقصصك من الفوضى إلى النظام تصبح مفيدة جدًّا لغيرك."
  },
  "4": {
   "en": "You manage new beginnings with charm and timing. You know when to push and when to let the confusion settle on its own.",
   "ar": "تدير البدايات الجديدة بلباقة وحسن توقيت. تعرف متى تدفع ومتى تترك الارتباك يستقرّ وحده."
  },
  "5": {
   "en": "People expect you to sort out their mess. You can, when you stay practical and do not promise to fix what is not yours.",
   "ar": "يتوقّع الناس منك أن ترتّب فوضاهم. وتستطيع ذلك حين تبقى عمليًا ولا تَعِد بإصلاح ما ليس لك."
  },
  "6": {
   "en": "You learn to surrender to change rather than fight it. That acceptance is the wisdom you end up offering others in their chaotic beginnings.",
   "ar": "تتعلّم أن تستسلم للتغيير بدل أن تقاومه. وهذا القبول هو الحكمة التي تقدّمها لاحقًا لغيرك في بداياتهم المضطربة."
  }
 },
 "4": {
  "1": {
   "en": "Your answers come from careful study. You trust a formula only once you understand what it stands on.",
   "ar": "تأتي أجوبتك من دراسة متأنّية. لا تثق بصيغة إلا حين تفهم ما تقوم عليه."
  },
  "2": {
   "en": "Answers come to you easily, almost too easily. Hold them lightly; your natural logic works best when you are asked, not when you lecture.",
   "ar": "تأتيك الأجوبة بسهولة، بل بسهولة زائدة. أمسكها بخفّة، فمنطقك الطبيعي يعمل أفضل حين تُسأل، لا حين تُلقي المحاضرات."
  },
  "3": {
   "en": "You test answers by living them. Some will not hold, and discovering which ones is exactly how you become reliable.",
   "ar": "تختبر الأجوبة بأن تعيشها. بعضها لن يصمد، واكتشاف أيّها بالضبط هو ما يجعلك جديرًا بالثقة."
  },
  "4": {
   "en": "You share answers through the people you know. A theory offered over coffee with a friend lands better than any public argument.",
   "ar": "تشارك الأجوبة عبر من تعرفهم. نظرية تُقدَّم على فنجان قهوة مع صديق تصل أفضل من أي جدال علني."
  },
  "5": {
   "en": "Others look to you to have the explanation. Give answers that are practical and testable, and admit what you do not know.",
   "ar": "يتطلّع إليك الآخرون كي تملك التفسير. قدّم أجوبة عملية قابلة للاختبار، واعترف بما لا تعرفه."
  },
  "6": {
   "en": "With the years, you stop needing to be right and start seeing which answers actually last. Your perspective becomes calmly authoritative.",
   "ar": "مع السنين تتوقّف عن الحاجة إلى أن تكون محقًّا، وتبدأ برؤية الأجوبة التي تدوم فعلًا. فتصبح نظرتك موثوقة بهدوء."
  }
 },
 "5": {
  "1": {
   "en": "You need a steady base before you can relax into rhythm. Simple routines (same wake time, same first meal) are your foundation.",
   "ar": "تحتاج إلى قاعدة ثابتة قبل أن تسترخي في الإيقاع. الروتين البسيط (موعد الاستيقاظ نفسه، الوجبة الأولى نفسها) أساسك."
  },
  "2": {
   "en": "Your rhythm is natural and unforced. You rarely plan it, and others feel calmer around your easy timing.",
   "ar": "إيقاعك طبيعي غير متكلّف. نادرًا ما تخطّط له، ويشعر الآخرون بهدوء أكبر حول توقيتك السلس."
  },
  "3": {
   "en": "Your rhythm keeps getting interrupted, and you learn by finding your way back. Each disruption shows you which habits truly matter.",
   "ar": "يتقطّع إيقاعك كثيرًا، وتتعلّم بالعودة إليه. وكل انقطاع يُريك أيّ العادات تهمّ فعلًا."
  },
  "4": {
   "en": "Your timing is shaped by the people around you. Sharing routines with friends or family keeps you steady.",
   "ar": "يتشكّل توقيتك بمن حولك. ومشاركة الروتين مع الأصدقاء أو العائلة تُبقيك ثابتًا."
  },
  "5": {
   "en": "Others look to your rhythm as a model. Keep it real; a routine you cannot sustain damages trust when it breaks.",
   "ar": "يرى الآخرون إيقاعك نموذجًا. اجعله حقيقيًا، فالروتين الذي لا تستطيع الاستمرار عليه يهزّ الثقة حين ينكسر."
  },
  "6": {
   "en": "You come to trust timing deeply: things happen when they happen. That patience becomes a quiet gift to people who rush.",
   "ar": "تصل إلى ثقة عميقة بالتوقيت: الأشياء تحدث حين يحين وقتها. ويصبح هذا الصبر هدية هادئة لمن يستعجلون."
  }
 },
 "6": {
  "1": {
   "en": "You are sensitive to the first signs of conflict. Naming the friction early keeps closeness from building on a crack.",
   "ar": "أنت حسّاس للعلامات الأولى للخلاف. وتسمية الاحتكاك مبكرًا تمنع القرب من أن يُبنى على شرخ."
  },
  "2": {
   "en": "You protect your emotional boundaries without effort. People feel there is a gate, and they wait to be let in.",
   "ar": "تحمي حدودك العاطفية دون جهد. يشعر الناس أن هناك بابًا، فينتظرون أن تسمح لهم بالدخول."
  },
  "3": {
   "en": "You learn about intimacy through emotional ups and downs. Fallouts teach you exactly who and what is right to let close.",
   "ar": "تتعلّم القرب عبر صعود العاطفة وهبوطها. والخلافات تعلّمك بالضبط من وما الذي يستحق أن تسمح له بالاقتراب."
  },
  "4": {
   "en": "Your emotional boundaries soften with people you already know. Friendship is the safe door to deeper closeness for you.",
   "ar": "تلين حدودك العاطفية مع من تعرفهم أصلًا. فالصداقة هي الباب الآمن إلى قرب أعمق بالنسبة إليك."
  },
  "5": {
   "en": "Strangers especially count on you to settle disputes. You do it best when you wait for your emotional clarity before you speak.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تحلّ الخلافات. وتفعل ذلك أفضل حين تنتظر وضوحك العاطفي قبل أن تتكلّم."
  },
  "6": {
   "en": "You learn to rise above conflict and see it as part of how people get close. Your calm becomes a model for peaceful intimacy.",
   "ar": "تتعلّم أن تعلو فوق الخلاف وتراه جزءًا من طريقة اقتراب الناس. ويصبح هدوءك نموذجًا لقرب يسوده السلام."
  }
 },
 "7": {
  "1": {
   "en": "You lead from a clear sense of what a group needs. Your authority comes from understanding, not from position.",
   "ar": "تقود انطلاقًا من إحساس واضح بما تحتاجه الجماعة. سلطتك تأتي من الفهم، لا من المنصب."
  },
  "2": {
   "en": "You lead quietly, often from second place. Your influence works best through the person at the front, and you know it.",
   "ar": "تقود بهدوء، غالبًا من المرتبة الثانية. يعمل تأثيرك أفضل عبر من يقف في الواجهة، وأنت تعرف ذلك."
  },
  "3": {
   "en": "You learn leadership by trying it and seeing what fails. Your mistakes in leading become the experience others later trust.",
   "ar": "تتعلّم القيادة بتجربتها ورؤية ما يفشل. وأخطاؤك في القيادة تصبح الخبرة التي يثق بها الآخرون لاحقًا."
  },
  "4": {
   "en": "You lead best within your own circle. People who know you give you authority naturally; strangers need time.",
   "ar": "تقود أفضل داخل دائرتك. من يعرفونك يمنحونك السلطة بطبيعتهم، أما الغرباء فيحتاجون إلى وقت."
  },
  "5": {
   "en": "In a crisis, people turn to you to take charge. Step in when called, offer a practical direction, and step back after.",
   "ar": "في الأزمات يلتفت إليك الناس لتتولّى القيادة. تقدّم حين تُنادى، وقدّم اتجاهًا عمليًا، ثم تراجع بعدها."
  },
  "6": {
   "en": "You see leadership from above and become a respected advisor to leaders. Your perspective guides without needing the spotlight.",
   "ar": "ترى القيادة من الأعلى وتصبح مستشارًا محترمًا للقادة. ترشد نظرتك دون أن تحتاج إلى الأضواء."
  }
 },
 "8": {
  "1": {
   "en": "You contribute by being honest about who you are. Your example works because it is real, not polished.",
   "ar": "تساهم بأن تكون صادقًا بشأن من تكون. يعمل مثالك لأنه حقيقي، لا مصقول."
  },
  "2": {
   "en": "Your contribution happens naturally, almost without you noticing. People are touched by you simply doing your thing.",
   "ar": "تحدث مساهمتك بشكل طبيعي، تكاد لا تلاحظها. يتأثّر الناس بك لمجرّد أنك تفعل ما تفعله."
  },
  "3": {
   "en": "You learn what you have to offer by trying many contributions. The ones that do not land teach you where you truly belong.",
   "ar": "تتعلّم ما لديك لتقدّمه بتجربة مساهمات كثيرة. وما لا يصل منها يعلّمك أين تنتمي حقًّا."
  },
  "4": {
   "en": "Your contribution spreads through your network. One friend sharing your work matters more than a big audience.",
   "ar": "تنتشر مساهمتك عبر شبكتك. صديق واحد يشارك عملك أهمّ من جمهور كبير."
  },
  "5": {
   "en": "People see you as a model of individuality. Offer that example in practical ways; it gives others permission to be themselves.",
   "ar": "يراك الناس نموذجًا للتفرّد. قدّم هذا المثال بطرق عملية، فهو يمنح غيرك الإذن بأن يكونوا أنفسهم."
  },
  "6": {
   "en": "Later in life your example becomes a lasting contribution. You show others, simply by how you lived, that being yourself works.",
   "ar": "في مراحل لاحقة يصبح مثالك مساهمة باقية. تُري الآخرين، بطريقة عيشك وحدها، أن تكون نفسك أمر ينجح."
  }
 },
 "9": {
  "1": {
   "en": "You focus best when you understand why the detail matters. Give yourself the bigger picture first, then dig in.",
   "ar": "تركّز أفضل حين تفهم لماذا يهمّ التفصيل. امنح نفسك الصورة الكبرى أولًا، ثم تعمّق."
  },
  "2": {
   "en": "You can lose yourself in a detail for hours. That absorption is a gift when it is the right detail, and a trap when it is avoidance.",
   "ar": "قد تضيع في تفصيل لساعات. هذا الانغماس هبة حين يكون التفصيل صحيحًا، وفخّ حين يكون هروبًا."
  },
  "3": {
   "en": "You learn focus by scattering first. Each time you spread yourself too thin, you find out what deserves your full attention.",
   "ar": "تتعلّم التركيز بالتشتّت أولًا. وكلما وزّعت نفسك أكثر من اللازم، اكتشفت ما يستحق انتباهك كله."
  },
  "4": {
   "en": "You focus well with the support of people around you. Working alongside someone keeps you on the task.",
   "ar": "تركّز جيدًا بدعم من حولك. والعمل بجانب أحدهم يُبقيك على المهمة."
  },
  "5": {
   "en": "People rely on you to finish the detailed work. Agree only to the details you can actually see through.",
   "ar": "يعتمد عليك الناس لإنهاء العمل الدقيق. لا توافق إلا على التفاصيل التي تستطيع فعلًا إتمامها."
  },
  "6": {
   "en": "You develop the patience to let details come together in their own time. Your focus becomes calm and very hard to rattle.",
   "ar": "تكتسب صبرًا يدع التفاصيل تجتمع في وقتها. فيصبح تركيزك هادئًا ويصعب جدًّا زعزعته."
  }
 },
 "10": {
  "1": {
   "en": "You love yourself by knowing yourself. Being modest about your strengths is fine; denying them is not.",
   "ar": "تحبّ نفسك بأن تعرفها. التواضع في نقاط قوّتك لا بأس به، أما إنكارها فلا."
  },
  "2": {
   "en": "You behave like yourself without thinking about it. Your natural ease shows others what self-love looks like.",
   "ar": "تتصرّف كما أنت دون أن تفكّر في ذلك. وسهولتك الطبيعية تُري غيرك كيف يبدو حبّ الذات."
  },
  "3": {
   "en": "You learn who you are by trying on ways of behaving that are not you. Each mismatch makes your true self clearer.",
   "ar": "تتعلّم من تكون بتجربة طرق في التصرّف ليست لك. وكل عدم تطابق يجعل ذاتك الحقيقية أوضح."
  },
  "4": {
   "en": "Your way of being is shaped by your relationships. With the right friends, you act most like yourself.",
   "ar": "تتشكّل طريقة كينونتك بعلاقاتك. ومع الأصدقاء المناسبين تتصرّف كما أنت أكثر من أي وقت."
  },
  "5": {
   "en": "People see you as an example of how to live. Lead by behaviour, not by telling others how to act.",
   "ar": "يراك الناس مثالًا على طريقة العيش. قُد بسلوكك، لا بإخبار الآخرين كيف يتصرّفون."
  },
  "6": {
   "en": "Eventually, you live your truth so naturally that it becomes your teaching. Others learn self-love just by watching you.",
   "ar": "في النهاية، تعيش حقيقتك بطبيعية تجعلها درسك. ويتعلّم الآخرون حبّ الذات بمجرّد مشاهدتك."
  }
 },
 "11": {
  "1": {
   "en": "Your ideas come from your own experiences and reflections. Share them as offerings, not as instructions.",
   "ar": "تأتي أفكارك من تجاربك وتأمّلاتك الخاصة. شاركها عطايا، لا تعليمات."
  },
  "2": {
   "en": "Ideas flow to you easily and you may not value them. Notice which of your casual thoughts others write down.",
   "ar": "تتدفّق إليك الأفكار بسهولة، وقد لا تقدّرها. لاحظ أيّ أفكارك العابرة يدوّنها الآخرون."
  },
  "3": {
   "en": "You test ideas by living them, and many will not survive. That is fine; the ones that do become your best material.",
   "ar": "تختبر الأفكار بأن تعيشها، وكثير منها لن يصمد. لا بأس، فما يصمد يصبح أفضل مادّتك."
  },
  "4": {
   "en": "Your ideas spread best in conversation with friends. Talking them through is how they become clear.",
   "ar": "تنتشر أفكارك أفضل في الحديث مع الأصدقاء، والحديث عنها هو ما يجعلها واضحة."
  },
  "5": {
   "en": "People look to you for the idea that solves things. Offer ideas that are practical, and let others decide whether to use them.",
   "ar": "يتطلّع إليك الناس طلبًا للفكرة التي تحلّ الأمر. قدّم أفكارًا عملية، ودع غيرك يقرّر إن كان سيستعملها."
  },
  "6": {
   "en": "You become someone whose ideas are trusted because they have been lived. Your reflections carry the weight of experience.",
   "ar": "تصبح شخصًا يُوثق بأفكاره لأنها عيشت. وتحمل تأمّلاتك ثقل التجربة."
  }
 },
 "12": {
  "1": {
   "en": "You speak carefully until you are sure of your words. That pause gives what you finally say real weight.",
   "ar": "تتكلّم بحذر حتى تتأكّد من كلماتك. وهذا التمهّل يمنح ما تقوله في النهاية ثقلًا حقيقيًا."
  },
  "2": {
   "en": "You know instinctively when to stay quiet. Your silence is as expressive as your speech.",
   "ar": "تعرف بالفطرة متى تصمت. وصمتك معبّر بقدر كلامك."
  },
  "3": {
   "en": "You learn the cost of speaking at the wrong moment by doing it. Each misstep refines your sense of timing.",
   "ar": "تتعلّم ثمن الكلام في اللحظة الخطأ بأن تقع فيه. وكل زلّة تصقل إحساسك بالتوقيت."
  },
  "4": {
   "en": "You express yourself best among people who know you. Your caution relaxes with trust.",
   "ar": "تعبّر عن نفسك أفضل بين من يعرفونك، ويلين حذرك مع الثقة."
  },
  "5": {
   "en": "People expect your words to carry influence. Choose your moments; when you speak in the right mood, you can move a room.",
   "ar": "يتوقّع الناس أن تحمل كلماتك تأثيرًا. اختر لحظاتك، فحين تتكلّم في المزاج المناسب تستطيع أن تحرّك مكانًا بأكمله."
  },
  "6": {
   "en": "With the years, your caution becomes wisdom about expression: what to say, when, and to whom.",
   "ar": "مع السنين يصبح حذرك حكمة في التعبير: ماذا تقول، ومتى، ولمن."
  }
 },
 "13": {
  "1": {
   "en": "You listen with real empathy. People open up because they feel understood, not judged.",
   "ar": "تصغي بتعاطف حقيقي. ينفتح الناس لأنهم يشعرون بالفهم، لا بالحكم."
  },
  "2": {
   "en": "People share their stories with you without being asked. Protect your energy by not carrying every secret.",
   "ar": "يشاركك الناس قصصهم دون أن تسأل. احمِ طاقتك بألّا تحمل كل سرّ."
  },
  "3": {
   "en": "You learn about life through other people's experiences and your own collisions. Your memory becomes a library of lessons.",
   "ar": "تتعلّم عن الحياة عبر تجارب الآخرين واصطداماتك أنت. وتصبح ذاكرتك مكتبة من الدروس."
  },
  "4": {
   "en": "You are the trusted friend people confide in. Your circle's stories shape your understanding of life.",
   "ar": "أنت الصديق الموثوق الذي يأتمنه الناس على أسرارهم، وقصص دائرتك تشكّل فهمك للحياة."
  },
  "5": {
   "en": "You are often cast as the one who will make sense of their past. Offer the lesson, not the gossip, and your reputation grows.",
   "ar": "كثيرًا ما يُنتظر منك أن تمنح ماضيهم معنى. قدّم الدرس لا القيل والقال، فتكبر سمعتك."
  },
  "6": {
   "en": "Later in life, you hold the long view of human stories. You can see patterns across lives and offer them as guidance.",
   "ar": "في مراحل لاحقة من حياتك، تحمل النظرة البعيدة لقصص البشر، فترى الأنماط عبر الحيوات وتقدّمها إرشادًا."
  }
 },
 "14": {
  "1": {
   "en": "Your resources grow from humble, steady work. Small consistent efforts build more than big gambles.",
   "ar": "تنمو مواردك من عمل متواضع وثابت. والجهود الصغيرة المستمرّة تبني أكثر من المجازفات الكبيرة."
  },
  "2": {
   "en": "You attract resources without trying when you do what you love. Do not chase money; follow the energy.",
   "ar": "تجذب الموارد دون جهد حين تفعل ما تحبّ. لا تلاحق المال، بل اتبع الطاقة."
  },
  "3": {
   "en": "You learn how to handle resources through trial and error. Losses teach you where your energy truly belongs.",
   "ar": "تتعلّم إدارة الموارد بالتجربة والخطأ. والخسائر تعلّمك أين تنتمي طاقتك حقًّا."
  },
  "4": {
   "en": "Your resources come through your network. Opportunities and support arrive via people who know your work.",
   "ar": "تأتي مواردك عبر شبكتك. فالفرص والدعم يصلان عبر من يعرفون عملك."
  },
  "5": {
   "en": "Strangers especially count on you to provide. Give generously, but only from energy your body actually has.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تُعطي. أعطِ بسخاء، لكن فقط من طاقة يملكها جسدك فعلًا."
  },
  "6": {
   "en": "Eventually, you see what true wealth is: energy spent on the right work. You become an example of prosperity with meaning.",
   "ar": "في النهاية، ترى ما الثروة الحقيقية: طاقة تُصرف على العمل الصحيح. فتصبح مثالًا على ازدهار له معنى."
  }
 },
 "15": {
  "1": {
   "en": "You are humble about your own rhythm and accepting of others'. Let your days be uneven without judging them.",
   "ar": "أنت متواضع في إيقاعك ومتقبّل لإيقاع غيرك. دع أيامك تتفاوت دون أن تحكم عليها."
  },
  "2": {
   "en": "You easily include all kinds of people. Your natural acceptance makes others feel they belong.",
   "ar": "تحتضن كل أنواع الناس بسهولة، وقبولك الطبيعي يُشعر غيرك بالانتماء."
  },
  "3": {
   "en": "You learn about humanity through extremes. Swinging too far shows you where the middle really is for you.",
   "ar": "تتعلّم عن الإنسانية عبر الأطراف. والتأرجح البعيد يُريك أين يقع الوسط الحقيقي لك."
  },
  "4": {
   "en": "You bring different people together within your circle. Your friendships are unusually varied.",
   "ar": "تجمع أشخاصًا مختلفين داخل دائرتك، وصداقاتك متنوّعة على نحو لافت."
  },
  "5": {
   "en": "People expect you to bridge their differences. You can, when you keep your own rhythm and do not lose yourself.",
   "ar": "يتوقّع الناس منك أن تجسر خلافاتهم. وتستطيع ذلك حين تحافظ على إيقاعك ولا تضيع."
  },
  "6": {
   "en": "In time you embody acceptance of all rhythms. Your wisdom is that there is no single right way to live.",
   "ar": "مع الوقت تجسّد قبول كل الإيقاعات. وحكمتك أن لا طريقة واحدة صحيحة للعيش."
  }
 },
 "16": {
  "1": {
   "en": "You need to study a skill before you feel confident in it. Research turns your enthusiasm into real ability.",
   "ar": "تحتاج إلى دراسة المهارة قبل أن تثق بها. والبحث يحوّل حماسك إلى قدرة حقيقية."
  },
  "2": {
   "en": "You have natural talent that shines without much practice. Still, practice is what makes it last.",
   "ar": "لديك موهبة طبيعية تتألّق دون تمرين كثير، لكن التمرين هو ما يجعلها تدوم."
  },
  "3": {
   "en": "You learn skills by trying many and dropping some. The ones you keep become deeply yours.",
   "ar": "تتعلّم المهارات بتجربة كثير منها وترك بعضها. وما تحتفظ به يصبح لك بعمق."
  },
  "4": {
   "en": "Your enthusiasm is contagious among friends. Sharing a skill with others keeps you practising.",
   "ar": "حماسك مُعدٍ بين الأصدقاء، ومشاركة المهارة مع الآخرين تُبقيك متمرّنًا."
  },
  "5": {
   "en": "Others look to you to be the expert. Make sure your skill is real before you take the stage.",
   "ar": "يتطلّع إليك الآخرون كي تكون الخبير. تأكّد أن مهارتك حقيقية قبل أن تعتلي المنصّة."
  },
  "6": {
   "en": "With the years, you see which enthusiasms were worth the practice. You become a respected judge of real skill.",
   "ar": "مع السنين ترى أيّ أنواع الحماس استحقّت التمرين، فتصبح حَكَمًا محترمًا في المهارة الحقيقية."
  }
 },
 "17": {
  "1": {
   "en": "Your opinions are built on careful observation. Check the facts first and your view becomes hard to argue with.",
   "ar": "تُبنى آراؤك على ملاحظة متأنّية. تحقّق من الوقائع أولًا، فيصعب الجدال في رأيك."
  },
  "2": {
   "en": "You hold opinions without needing to push them. When someone asks, your view arrives clear and useful.",
   "ar": "تحمل آراءك دون حاجة إلى فرضها. وحين يسألك أحد، يصل رأيك واضحًا ومفيدًا."
  },
  "3": {
   "en": "You learn by sharing opinions and seeing which ones break. Being wrong in public refines your thinking fast.",
   "ar": "تتعلّم بمشاركة الآراء ورؤية أيّها ينكسر. والخطأ أمام الناس يصقل تفكيرك بسرعة."
  },
  "4": {
   "en": "Your opinions are trusted by your circle. Offer them to friends who ask, and they spread from there.",
   "ar": "تثق دائرتك بآرائك. قدّمها للأصدقاء حين يسألون، فتنتشر من هناك."
  },
  "5": {
   "en": "You are often cast as the one who will have the plan for the future. Make sure your opinion is practical before you give it.",
   "ar": "كثيرًا ما يُنتظر منك أن تملك خطة المستقبل. تأكّد أن رأيك عملي قبل أن تقدّمه."
  },
  "6": {
   "en": "Later in life, you hold opinions lightly and see the bigger pattern. Your perspective becomes balanced and fair.",
   "ar": "في مراحل لاحقة من حياتك، تحمل آراءك بخفّة وترى النمط الأكبر، فتصبح نظرتك متوازنة ومنصفة."
  }
 },
 "18": {
  "1": {
   "en": "You correct by understanding the root of the problem. Fix the cause, not just the symptom.",
   "ar": "تصحّح بفهم جذر المشكلة. أصلح السبب، لا العَرَض فقط."
  },
  "2": {
   "en": "You notice what needs fixing without trying. Wait to be asked before you point it out.",
   "ar": "تلاحظ ما يحتاج إلى إصلاح دون أن تحاول. انتظر أن تُسأل قبل أن تشير إليه."
  },
  "3": {
   "en": "You learn correction by getting it wrong first. Your mistakes in fixing things teach you gentle, effective ways.",
   "ar": "تتعلّم التصحيح بالخطأ أولًا. وأخطاؤك في الإصلاح تعلّمك طرقًا لطيفة وفعّالة."
  },
  "4": {
   "en": "You improve things through your relationships. Feedback from a friend lands better than from a stranger.",
   "ar": "تحسّن الأشياء عبر علاقاتك. والملاحظة من صديق تصل أفضل منها من غريب."
  },
  "5": {
   "en": "Strangers especially count on you to fix what is broken. Offer practical solutions, and avoid criticising people themselves.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تُصلح ما انكسر. قدّم حلولًا عملية، وتجنّب انتقاد الأشخاص أنفسهم."
  },
  "6": {
   "en": "Eventually, you see imperfection with compassion. Your corrections become wise and rarely hurt.",
   "ar": "في النهاية، ترى النقص برحمة، فتصبح تصحيحاتك حكيمة ونادرًا ما تجرح."
  }
 },
 "19": {
  "1": {
   "en": "You are sensitive to basic needs: food, shelter, belonging. Take care of your own before others'.",
   "ar": "أنت حسّاس للحاجات الأساسية: الطعام، والمأوى، والانتماء. اعتنِ بحاجاتك قبل حاجات غيرك."
  },
  "2": {
   "en": "You sense others' needs without them speaking. Not every need is yours to meet.",
   "ar": "تستشعر حاجات الآخرين دون أن يتكلّموا، وليست كل حاجة لك أن تلبّيها."
  },
  "3": {
   "en": "You learn about needs by experiencing lack and plenty. Both teach you what truly sustains you.",
   "ar": "تتعلّم الحاجات بتجربة النقص والوفرة، وكلاهما يعلّمك ما يسندك حقًّا."
  },
  "4": {
   "en": "You meet needs within your circle. Your sensitivity strengthens the bonds of your community.",
   "ar": "تلبّي الحاجات داخل دائرتك، وحساسيتك تقوّي روابط جماعتك."
  },
  "5": {
   "en": "People expect you to know what everyone needs. Offer support that is practical and sustainable.",
   "ar": "يتوقّع الناس منك أن تعرف ما يحتاجه الجميع. قدّم دعمًا عمليًا ومستدامًا."
  },
  "6": {
   "en": "In time you see the deeper need beneath surface wants. Your sensitivity becomes wisdom about care.",
   "ar": "مع الوقت ترى الحاجة العميقة تحت الرغبات الظاهرة، فتصبح حساسيتك حكمة في الرعاية."
  }
 },
 "20": {
  "1": {
   "en": "You speak and act from what is happening now. Stay present, and your words carry real power.",
   "ar": "تتكلّم وتتصرّف ممّا يحدث الآن. ابقَ حاضرًا، فتحمل كلماتك قوة حقيقية."
  },
  "2": {
   "en": "Your presence speaks before you do. People feel your awareness simply by being near you.",
   "ar": "يتكلّم حضورك قبلك، ويشعر الناس بوعيك بمجرّد قربهم منك."
  },
  "3": {
   "en": "You learn presence by catching yourself not being present. Each time you return, the habit strengthens.",
   "ar": "تتعلّم الحضور بأن تضبط نفسك غائبًا. وكل عودة تقوّي هذه العادة."
  },
  "4": {
   "en": "You are most present with people you trust. Your awareness deepens through close connection.",
   "ar": "تكون أكثر حضورًا مع من تثق بهم، ويتعمّق وعيك عبر القرب."
  },
  "5": {
   "en": "Others look to you to respond in the moment. Do so when you are genuinely present, not just reacting.",
   "ar": "يتطلّع إليك الآخرون كي تستجيب في اللحظة. افعل ذلك حين تكون حاضرًا حقًّا، لا مجرّد ردّة فعل."
  },
  "6": {
   "en": "With the years, your presence becomes steady and wise. You show others how to live in the now.",
   "ar": "مع السنين يصبح حضورك ثابتًا وحكيمًا، وتُري غيرك كيف يعيشون الآن."
  }
 },
 "21": {
  "1": {
   "en": "You need control over your own resources and space. Clear boundaries let you be generous with others.",
   "ar": "تحتاج إلى التحكّم بمواردك ومساحتك. والحدود الواضحة تتيح لك السخاء مع غيرك."
  },
  "2": {
   "en": "You take charge naturally when it matters. Others accept your control because it feels fair.",
   "ar": "تتولّى زمام الأمور بطبيعتك حين يهمّ الأمر، ويقبل الآخرون تحكّمك لأنه يبدو عادلًا."
  },
  "3": {
   "en": "You learn about control by losing it sometimes. Each time teaches you what is really yours to manage.",
   "ar": "تتعلّم التحكّم بأن تفقده أحيانًا، وكل مرة تعلّمك ما هو لك فعلًا أن تديره."
  },
  "4": {
   "en": "You manage resources well within your circle. People trust you to handle shared things.",
   "ar": "تدير الموارد جيدًا داخل دائرتك، ويثق الناس بك في إدارة ما هو مشترك."
  },
  "5": {
   "en": "You are often cast as the one who will take control in a crisis. Do it practically, and hand control back when it passes.",
   "ar": "كثيرًا ما يُنتظر منك أن تتولّى التحكّم في الأزمة. افعل ذلك عمليًا، وأعِد التحكّم حين تمرّ."
  },
  "6": {
   "en": "Later in life, you see control as stewardship. You manage well because you no longer need to dominate.",
   "ar": "في مراحل لاحقة من حياتك، ترى التحكّم أمانة، فتدير جيدًا لأنك لم تعد تحتاج إلى الهيمنة."
  }
 },
 "22": {
  "1": {
   "en": "Your grace shows when you feel emotionally ready. Wait for your mood before social occasions.",
   "ar": "تظهر نعمتك حين تشعر بالجاهزية العاطفية. انتظر مزاجك قبل المناسبات الاجتماعية."
  },
  "2": {
   "en": "You have natural charm that others notice before you do. Use it when your mood is genuinely open.",
   "ar": "لديك سحر طبيعي يلاحظه غيرك قبلك. استعمله حين يكون مزاجك منفتحًا حقًّا."
  },
  "3": {
   "en": "You learn social grace through awkward moments. Each one teaches you when to open and when to withdraw.",
   "ar": "تتعلّم اللباقة الاجتماعية عبر لحظات محرجة، وكلٌّ منها يعلّمك متى تنفتح ومتى تنسحب."
  },
  "4": {
   "en": "Your openness flows best with people you know. Friends see your warmth most clearly.",
   "ar": "يتدفّق انفتاحك أفضل مع من تعرفهم، والأصدقاء يرون دفأك بأوضح صورة."
  },
  "5": {
   "en": "Strangers especially count on you to be gracious and charming. Honour your low days; forced grace feels cold.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تكون لطيفًا وساحرًا. احترم أيامك المنخفضة، فاللطف المفتعل يبدو باردًا."
  },
  "6": {
   "en": "Eventually, your grace becomes deep and unhurried. You listen with the full patience of emotional clarity.",
   "ar": "في النهاية، تصبح نعمتك عميقة غير مستعجلة، وتصغي بكامل صبر الوضوح العاطفي."
  }
 },
 "23": {
  "1": {
   "en": "You explain new ideas by grounding them in what people already know. Build the bridge first.",
   "ar": "تشرح الأفكار الجديدة بربطها بما يعرفه الناس أصلًا. ابنِ الجسر أولًا."
  },
  "2": {
   "en": "You express insights naturally, but timing matters. Wait for the question before you share.",
   "ar": "تعبّر عن البصائر بطبيعتك، لكن التوقيت مهم. انتظر السؤال قبل أن تشارك."
  },
  "3": {
   "en": "You learn how to explain by being misunderstood. Each confused face teaches you a simpler way.",
   "ar": "تتعلّم كيف تشرح بأن يُساء فهمك، وكل وجه حائر يعلّمك طريقة أبسط."
  },
  "4": {
   "en": "Your insights land best with friends who already trust you. Start there.",
   "ar": "تصل بصائرك أفضل مع أصدقاء يثقون بك أصلًا. ابدأ من هناك."
  },
  "5": {
   "en": "People expect you to make complex things simple. Do it in practical terms, and your reputation grows.",
   "ar": "يتوقّع الناس منك أن تبسّط المعقّد. افعل ذلك بلغة عملية، فتكبر سمعتك."
  },
  "6": {
   "en": "In time you know exactly when the world is ready for an idea. Your timing becomes your genius.",
   "ar": "مع الوقت تعرف بالضبط متى يكون العالم مستعدًّا لفكرة، فيصبح توقيتك عبقريتك."
  }
 },
 "24": {
  "1": {
   "en": "You need to revisit an idea until you truly understand it. Give yourself time; rushing creates confusion.",
   "ar": "تحتاج إلى العودة إلى الفكرة حتى تفهمها حقًّا. امنح نفسك الوقت، فالاستعجال يصنع الحيرة."
  },
  "2": {
   "en": "Understanding comes to you suddenly when you stop forcing it. Rest your mind and let insight arrive.",
   "ar": "يأتيك الفهم فجأة حين تتوقّف عن إجباره. أرِح عقلك ودع البصيرة تصل."
  },
  "3": {
   "en": "You learn by circling back after mistakes. Each loop brings you closer to clarity.",
   "ar": "تتعلّم بالعودة بعد الأخطاء، وكل دورة تقرّبك من الوضوح."
  },
  "4": {
   "en": "You think best in conversation with people you trust. Talking an idea through helps it settle.",
   "ar": "تفكّر أفضل في الحديث مع من تثق بهم، والحديث عن الفكرة يساعدها على الاستقرار."
  },
  "5": {
   "en": "Others look to you to have figured it out. Share understanding only once it has fully formed.",
   "ar": "يتطلّع إليك الآخرون كي تكون قد فهمت الأمر. شارك الفهم فقط حين يكتمل."
  },
  "6": {
   "en": "With the years, you accept that some questions take years. Your patience with the mind becomes your wisdom.",
   "ar": "مع السنين تتقبّل أن بعض الأسئلة تحتاج إلى سنوات، ويصبح صبرك على العقل حكمتك."
  }
 },
 "25": {
  "1": {
   "en": "Your love is selfless and given without conditions. Remember that you deserve the same care.",
   "ar": "محبّتك غير أنانية وتُعطى دون شروط. تذكّر أنك تستحق الرعاية نفسها."
  },
  "2": {
   "en": "Your innocence is natural and disarming. People feel safe around your open heart.",
   "ar": "براءتك طبيعية وتُطمئن من حولك. يشعر الناس بالأمان قرب قلبك المفتوح."
  },
  "3": {
   "en": "Your innocence is tested by life's hard knocks. Each wound is a chance to choose openness again.",
   "ar": "تمتحن ضربات الحياة براءتك، وكل جرح فرصة لتختار الانفتاح من جديد."
  },
  "4": {
   "en": "You share universal love most easily with those close to you. Your circle feels your care deeply.",
   "ar": "تشارك المحبّة الكونية بأكبر سهولة مع المقرّبين منك، وتشعر دائرتك برعايتك بعمق."
  },
  "5": {
   "en": "You are often cast as the one who will love without limits. Care for others while protecting your own well-being.",
   "ar": "كثيرًا ما يُنتظر منك أن تحبّ بلا حدود. اعتنِ بغيرك مع حماية عافيتك."
  },
  "6": {
   "en": "Later in life, your innocence becomes wise. You love deeply and still see clearly.",
   "ar": "في مراحل لاحقة من حياتك، تصبح براءتك حكيمة: تحبّ بعمق وترى بوضوح في آن."
  }
 },
 "26": {
  "1": {
   "en": "You persuade best when you deeply understand what you are offering. Learn it fully, then share it.",
   "ar": "تُقنع أفضل حين تفهم ما تقدّمه بعمق. تعلّمه كاملًا، ثم شاركه."
  },
  "2": {
   "en": "You have a natural gift for presentation that you may undervalue. Use it for things you believe in.",
   "ar": "لديك موهبة طبيعية في العرض قد لا تقدّرها. استعملها لما تؤمن به."
  },
  "3": {
   "en": "You learn persuasion by trying, failing and refining. Your honest mistakes make you more trustworthy.",
   "ar": "تتعلّم الإقناع بالمحاولة والفشل والتحسين، وأخطاؤك الصادقة تجعلك أجدر بالثقة."
  },
  "4": {
   "en": "You persuade best within your network. Friends trust your recommendations deeply.",
   "ar": "تُقنع أفضل داخل شبكتك، ويثق الأصدقاء بتوصياتك بعمق."
  },
  "5": {
   "en": "Strangers especially count on you to sell the solution. Be honest about what you offer, and your influence grows.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تسوّق الحل. كن صادقًا فيما تقدّمه، فيكبر تأثيرك."
  },
  "6": {
   "en": "Eventually, you persuade with integrity and wisdom. Your word becomes trusted because it has been tested.",
   "ar": "في النهاية، تُقنع بنزاهة وحكمة، وتصبح كلمتك موثوقة لأنها اختُبرت."
  }
 },
 "27": {
  "1": {
   "en": "You care for others by first caring for yourself. A well-nourished you nourishes everyone better.",
   "ar": "ترعى غيرك بأن ترعى نفسك أولًا، فأنت المُغذّى جيدًا تغذّي الجميع أفضل."
  },
  "2": {
   "en": "You nurture naturally, without thinking. Notice when your care becomes automatic rather than chosen.",
   "ar": "ترعى بطبيعتك دون تفكير. لاحظ متى تصبح رعايتك آلية بدل أن تكون اختيارًا."
  },
  "3": {
   "en": "You learn about care through giving too much and too little. Each imbalance shows you what is sustainable.",
   "ar": "تتعلّم الرعاية عبر العطاء الزائد والناقص، وكل خلل يُريك ما هو مستدام."
  },
  "4": {
   "en": "You care deeply for your circle. Make sure your care is returned, not just expected.",
   "ar": "ترعى دائرتك بعمق. تأكّد أن رعايتك تُبادَل، لا أن تُتوقَّع فقط."
  },
  "5": {
   "en": "People expect you to take care of everyone. Offer practical support without sacrificing yourself.",
   "ar": "يتوقّع الناس منك أن ترعى الجميع. قدّم دعمًا عمليًا دون أن تضحّي بنفسك."
  },
  "6": {
   "en": "In time you see what true nourishment is. Your care becomes wise, balanced and freeing.",
   "ar": "مع الوقت ترى ما التغذية الحقيقية، فتصبح رعايتك حكيمة ومتوازنة ومحرِّرة."
  }
 },
 "28": {
  "1": {
   "en": "You struggle until you find a purpose worth fighting for. Search deeply; meaning is there.",
   "ar": "تكافح حتى تجد غاية تستحق القتال من أجلها. ابحث بعمق، فالمعنى موجود."
  },
  "2": {
   "en": "You take risks naturally, sensing what makes life worth living. Trust your instinct for meaning.",
   "ar": "تخاطر بطبيعتك، مستشعرًا ما يجعل الحياة جديرة بالعيش. ثق بغريزتك للمعنى."
  },
  "3": {
   "en": "You learn about purpose through struggle and failure. Each battle shows you what truly matters.",
   "ar": "تتعلّم الغاية عبر الكفاح والفشل، وكل معركة تُريك ما يهمّ حقًّا."
  },
  "4": {
   "en": "You find meaning through your relationships. Shared struggles bond you to your people.",
   "ar": "تجد المعنى عبر علاقاتك، والمعارك المشتركة تربطك بأهلك."
  },
  "5": {
   "en": "Others look to you to take on the hard fights. Choose battles that genuinely matter to you.",
   "ar": "يتطلّع إليك الآخرون كي تخوض المعارك الصعبة. اختر معارك تهمّك حقًّا."
  },
  "6": {
   "en": "With the years, you see the meaning behind every struggle. Your perspective on life becomes deep and calm.",
   "ar": "مع السنين ترى المعنى وراء كل كفاح، فتصبح نظرتك إلى الحياة عميقة وهادئة."
  }
 },
 "29": {
  "1": {
   "en": "You commit fully once you understand what you are saying yes to. Learn before you leap.",
   "ar": "تلتزم بالكامل حين تفهم ما تقول له نعم. تعلّم قبل أن تقفز."
  },
  "2": {
   "en": "You say yes naturally and give yourself completely. Make sure your gut is truly in.",
   "ar": "تقول نعم بطبيعتك وتعطي نفسك كاملة. تأكّد أن جسدك معك حقًّا."
  },
  "3": {
   "en": "You learn about commitment by saying yes to the wrong things. Each lesson sharpens your discernment.",
   "ar": "تتعلّم الالتزام بقول نعم للأشياء الخطأ، وكل درس يشحذ تمييزك."
  },
  "4": {
   "en": "Your commitments flow through your relationships. Say yes to people you trust.",
   "ar": "تتدفّق التزاماتك عبر علاقاتك. قل نعم لمن تثق بهم."
  },
  "5": {
   "en": "You are often cast as the one who will commit to everything. Choose your yeses carefully; you will see them through.",
   "ar": "كثيرًا ما يُنتظر منك أن تلتزم بكل شيء. اختر «نعم» بعناية، فأنت ستُتمّها."
  },
  "6": {
   "en": "Later in life, you know exactly what deserves your commitment. Your perseverance becomes wisdom.",
   "ar": "في مراحل لاحقة من حياتك، تعرف بالضبط ما يستحق التزامك، ويصبح ثباتك حكمة."
  }
 },
 "30": {
  "1": {
   "en": "You feel desire deeply but learn to wait for clarity. Let feelings settle before acting.",
   "ar": "تشعر بالرغبة بعمق، لكنك تتعلّم انتظار الوضوح. دع المشاعر تستقرّ قبل أن تتصرّف."
  },
  "2": {
   "en": "Your passion is natural and visible. Let it burn without needing a specific outcome.",
   "ar": "شغفك طبيعي وظاهر. دعه يتّقد دون حاجة إلى نتيجة محدّدة."
  },
  "3": {
   "en": "You learn about desire through experiences that do not match your hopes. Each one teaches acceptance.",
   "ar": "تتعلّم الرغبة عبر تجارب لا تطابق آمالك، وكلٌّ منها يعلّمك القبول."
  },
  "4": {
   "en": "Your desires are shared with your circle. Friends fuel your passion and help you let go.",
   "ar": "تتشارك رغباتك مع دائرتك، والأصدقاء يغذّون شغفك ويساعدونك على التخلّي."
  },
  "5": {
   "en": "Strangers especially count on you to know what you want. Be honest about uncertainty; clarity comes with time.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تعرف ما تريده. كن صادقًا بشأن عدم اليقين، فالوضوح يأتي مع الوقت."
  },
  "6": {
   "en": "Eventually, you hold desire lightly. You feel fully without being ruled by expectation.",
   "ar": "في النهاية، تمسك الرغبة بخفّة، وتشعر بالكامل دون أن يحكمك التوقّع."
  }
 },
 "31": {
  "1": {
   "en": "You lead by understanding what people want. Listen first, then guide.",
   "ar": "تقود بفهم ما يريده الناس. أصغِ أولًا، ثم أرشد."
  },
  "2": {
   "en": "You influence naturally without trying to lead. People follow your quiet example.",
   "ar": "تؤثّر بطبيعتك دون أن تحاول القيادة، ويتبع الناس مثالك الهادئ."
  },
  "3": {
   "en": "You learn leadership by leading badly sometimes. Each mistake shows you how to serve better.",
   "ar": "تتعلّم القيادة بأن تقود بشكل سيّئ أحيانًا، وكل خطأ يُريك كيف تخدم أفضل."
  },
  "4": {
   "en": "You lead best within your network. People who know you give you their trust.",
   "ar": "تقود أفضل داخل شبكتك، ومن يعرفونك يمنحونك ثقتهم."
  },
  "5": {
   "en": "People expect you to step up and lead. Do it when elected, not when you appoint yourself.",
   "ar": "يتوقّع الناس منك أن تتقدّم وتقود. افعل ذلك حين تُنتخب، لا حين تعيّن نفسك."
  },
  "6": {
   "en": "In time you become a wise elder voice. Your influence comes from long-earned respect.",
   "ar": "مع الوقت تصبح صوت حكمة ناضجة، ويأتي تأثيرك من احترام اكتسبته طويلًا."
  }
 },
 "32": {
  "1": {
   "en": "You sense what will last by understanding its roots. Study the past to see the future.",
   "ar": "تستشعر ما سيدوم بفهم جذوره. ادرس الماضي لترى المستقبل."
  },
  "2": {
   "en": "You instinctively know what has potential. Trust your sense of continuity even when you cannot explain it.",
   "ar": "تعرف بالغريزة ما يملك الإمكانية. ثق بإحساسك بالاستمرارية حتى حين لا تستطيع شرحه."
  },
  "3": {
   "en": "You learn about lasting things through failures. Each one teaches you what to preserve.",
   "ar": "تتعلّم ما يدوم عبر الإخفاقات، وكلٌّ منها يعلّمك ما الذي ينبغي حفظه."
  },
  "4": {
   "en": "You see continuity in your relationships. Long-lasting bonds are your strength.",
   "ar": "ترى الاستمرارية في علاقاتك، والروابط الطويلة قوّتك."
  },
  "5": {
   "en": "Others look to you to know what will succeed. Offer practical judgment and admit when you are unsure.",
   "ar": "يتطلّع إليك الآخرون كي تعرف ما سينجح. قدّم حكمًا عمليًا واعترف حين لا تكون متأكدًا."
  },
  "6": {
   "en": "With the years, you accept change as part of continuity. Your wisdom is knowing what to hold and what to release.",
   "ar": "مع السنين تتقبّل التغيير جزءًا من الاستمرارية، وحكمتك أن تعرف ما تمسكه وما تُطلقه."
  }
 },
 "33": {
  "1": {
   "en": "Your retreat is a quiet refusal to be drawn in too early. Stepping back before you speak keeps your story clean.",
   "ar": "انسحابك رفض هادئ للانجرار مبكرًا. والتراجع قبل الكلام يُبقي قصتك نقية."
  },
  "2": {
   "en": "You withdraw by instinct, sometimes without knowing why. Trust the urge to go quiet; it protects what you are digesting.",
   "ar": "تنسحب بالغريزة، أحيانًا دون أن تعرف السبب. ثق برغبتك في الصمت، فهي تحمي ما تهضمه."
  },
  "3": {
   "en": "You learn when to retreat by staying too long in the wrong places. Leaving becomes a skill you master the hard way.",
   "ar": "تتعلّم متى تنسحب بالبقاء طويلًا في الأماكن الخطأ، فيصبح الرحيل مهارة تتقنها بالطريقة الصعبة."
  },
  "4": {
   "en": "You withdraw without burning bridges. People let you go quietly because you leave with grace.",
   "ar": "تنسحب دون أن تحرق الجسور، ويتركك الناس تذهب بهدوء لأنك ترحل بلطف."
  },
  "5": {
   "en": "Others expect you to reveal the meaning of what happened. Share the lesson when it is ripe, never the private details.",
   "ar": "ينتظر الآخرون أن تكشف معنى ما حدث. شارك الدرس حين ينضج، لا التفاصيل الخاصة أبدًا."
  },
  "6": {
   "en": "You become the keeper of a long memory. Looking back from far away, you tell the story that frees others.",
   "ar": "تصبح حارس ذاكرة طويلة، ومن بعيد تروي القصة التي تحرّر غيرك."
  }
 },
 "34": {
  "1": {
   "en": "Your power is strongest when it is not about winning. Use it to build, not to dominate.",
   "ar": "تكون قوّتك في أشدّها حين لا يتعلّق الأمر بالفوز. استعملها للبناء، لا للهيمنة."
  },
  "2": {
   "en": "Your strength moves at full speed when you are absorbed in something. Others can find it hard to keep up.",
   "ar": "تتحرّك قوّتك بأقصى سرعتها حين تنغمس في شيء، وقد يصعب على غيرك مجاراتك."
  },
  "3": {
   "en": "You learn to use power by overpowering sometimes. Each overreach teaches you a gentler, smarter force.",
   "ar": "تتعلّم استعمال القوة بأن تُفرط فيها أحيانًا، وكل إفراط يعلّمك قوة ألطف وأذكى."
  },
  "4": {
   "en": "Your power works best when people around you trust where it is pointed. Let your circle know your direction.",
   "ar": "تعمل قوّتك أفضل حين يثق من حولك بوجهتها. أخبر دائرتك باتجاهك."
  },
  "5": {
   "en": "People call on your strength in hard moments. Respond to what you can truly carry, not to every call.",
   "ar": "يستنجد الناس بقوّتك في اللحظات الصعبة. استجب لما تستطيع حمله حقًّا، لا لكل نداء."
  },
  "6": {
   "en": "Later, your power becomes a calm example: strength that does not need to prove itself.",
   "ar": "لاحقًا تصبح قوّتك مثالًا هادئًا: قوة لا تحتاج إلى إثبات نفسها."
  }
 },
 "35": {
  "1": {
   "en": "You approach new experiences with humility. Being a beginner again keeps progress honest.",
   "ar": "تقترب من التجارب الجديدة بتواضع، وأن تكون مبتدئًا من جديد يُبقي التقدّم صادقًا."
  },
  "2": {
   "en": "You move through experiences easily, almost restlessly. Ask which ones you genuinely want, not just which are next.",
   "ar": "تعبر التجارب بسهولة، تكاد تكون بلا هدوء. اسأل أيّها تريده حقًّا، لا أيّها التالي فقط."
  },
  "3": {
   "en": "You collect experience by diving in, sometimes too fast. Your missteps become the most useful stories you tell.",
   "ar": "تجمع الخبرة بالغوص، أحيانًا بسرعة زائدة، وتصبح زلّاتك أنفع القصص التي ترويها."
  },
  "4": {
   "en": "You find new experiences through friends. Saying yes to their invitations opens your best adventures.",
   "ar": "تجد التجارب الجديدة عبر الأصدقاء، وقول «نعم» لدعواتهم يفتح أجمل مغامراتك."
  },
  "5": {
   "en": "People see you as the one who has been there. Share experience that helps, not just stories that impress.",
   "ar": "يراك الناس من سبق أن عاش التجربة. شارك ما يفيد، لا القصص التي تُبهر فقط."
  },
  "6": {
   "en": "In time you stop chasing the new and start offering what it taught you. Your progress becomes wisdom.",
   "ar": "مع الوقت تتوقّف عن مطاردة الجديد وتبدأ بتقديم ما علّمك، فيصبح تقدّمك حكمة."
  }
 },
 "36": {
  "1": {
   "en": "You resist new emotional experiences until you feel safe. Small steps let you enter crisis without drowning.",
   "ar": "تقاوم التجارب العاطفية الجديدة حتى تشعر بالأمان، والخطوات الصغيرة تسمح لك بدخول الأزمة دون أن تغرق."
  },
  "2": {
   "en": "You keep your emotional intensity hidden. Others may not know how much you feel until the wave has passed.",
   "ar": "تُخفي شدّتك العاطفية، وقد لا يعرف الآخرون كم تشعر حتى تمرّ الموجة."
  },
  "3": {
   "en": "You learn through emotional crises that you walk straight into. Each one makes you steadier for the next.",
   "ar": "تتعلّم عبر أزمات عاطفية تدخلها مباشرة، وكلٌّ منها يجعلك أثبت للتي تليها."
  },
  "4": {
   "en": "You find emotional growth through the people close to you. Shared hard times deepen your bonds.",
   "ar": "تجد النموّ العاطفي عبر المقرّبين منك، والأوقات الصعبة المشتركة تعمّق روابطك."
  },
  "5": {
   "en": "Others look to you to stay calm in their crises. You can, when you have already lived through your own.",
   "ar": "يتطلّع إليك الآخرون كي تبقى هادئًا في أزماتهم، وتستطيع ذلك حين تكون قد عبرت أزماتك."
  },
  "6": {
   "en": "With time, crisis no longer frightens you. Your emotional maturity becomes a shelter for others.",
   "ar": "مع الوقت لم تعد الأزمة تخيفك، ويصبح نضجك العاطفي ملجأً لغيرك."
  }
 },
 "37": {
  "1": {
   "en": "You build family on clear, fair agreements. Knowing who gives what keeps warmth from turning into resentment.",
   "ar": "تبني العائلة على اتفاقات واضحة وعادلة، ومعرفة من يعطي ماذا تمنع الدفء من التحوّل إلى ضغينة."
  },
  "2": {
   "en": "You are loyal and warm without having to try. People feel at home with you.",
   "ar": "أنت وفيّ ودافئ دون جهد، ويشعر الناس معك أنهم في بيتهم."
  },
  "3": {
   "en": "You learn about family through broken agreements. Each one teaches you what a fair bargain really is.",
   "ar": "تتعلّم العائلة عبر اتفاقات مكسورة، وكلٌّ منها يعلّمك ما الصفقة العادلة حقًّا."
  },
  "4": {
   "en": "Friendship is your family. The bonds you choose are as strong as the ones you were born into.",
   "ar": "الصداقة عائلتك، والروابط التي تختارها قوية بقدر روابط الدم."
  },
  "5": {
   "en": "You are often cast as the one who will hold everyone together. Do it with fairness, and ask for support in return.",
   "ar": "كثيرًا ما يُنتظر منك أن تجمع الجميع. افعل ذلك بعدل، واطلب الدعم في المقابل."
  },
  "6": {
   "en": "Over time you become the elder of your circle. Your example of loyalty and fairness guides others.",
   "ar": "مع الوقت تصبح كبير دائرتك، ويرشد مثالك في الوفاء والعدل غيرك."
  }
 },
 "38": {
  "1": {
   "en": "You fight with quiet determination. You do not need to be loud to hold your ground.",
   "ar": "تكافح بعزيمة هادئة، ولا تحتاج إلى الصخب لتثبت على موقفك."
  },
  "2": {
   "en": "Your stubbornness is instinctive. Ask yourself whether the fight is truly yours before you dig in.",
   "ar": "عنادك غريزي. اسأل نفسك إن كانت المعركة لك حقًّا قبل أن تتمسّك."
  },
  "3": {
   "en": "You learn which battles matter by fighting the wrong ones. The scars show you what is worth defending.",
   "ar": "تتعلّم أيّ المعارك يهمّ بخوض المعارك الخطأ، والندوب تُريك ما يستحق الدفاع عنه."
  },
  "4": {
   "en": "You fight best alongside people you trust. A shared cause turns stubbornness into loyalty.",
   "ar": "تكافح أفضل بجانب من تثق بهم، والقضية المشتركة تحوّل العناد إلى وفاء."
  },
  "5": {
   "en": "Strangers especially count on you to take on the battle for them. Fight only when the cause gives your own life meaning.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تخوض المعركة عنهم. لا تكافح إلا حين تمنح القضية حياتك معنى."
  },
  "6": {
   "en": "Eventually, you see the purpose behind every struggle. Your perspective calms the fighters around you.",
   "ar": "في النهاية، ترى الغاية وراء كل كفاح، وتهدّئ نظرتك المقاتلين من حولك."
  }
 },
 "39": {
  "1": {
   "en": "You provoke by asking the honest question nobody else asks. Your challenge wakes people up.",
   "ar": "تستفزّ بطرح السؤال الصادق الذي لا يطرحه أحد، وتحدّيك يوقظ الناس."
  },
  "2": {
   "en": "You provoke without meaning to. Notice the effect your presence has on others' moods.",
   "ar": "تستفزّ دون قصد. لاحظ أثر حضورك في أمزجة الآخرين."
  },
  "3": {
   "en": "You learn about provocation by pushing too far. Each time teaches you when a challenge helps and when it hurts.",
   "ar": "تتعلّم الاستفزاز بالذهاب بعيدًا، وكل مرة تعلّمك متى يساعد التحدّي ومتى يجرح."
  },
  "4": {
   "en": "You provoke growth in your friends. Your challenges are accepted because they come from love.",
   "ar": "تستفزّ النموّ في أصدقائك، وتُقبل تحدّياتك لأنها تنبع من المحبّة."
  },
  "5": {
   "en": "People expect you to stir things up. Provoke with purpose, and leave room for people to respond.",
   "ar": "يتوقّع الناس منك أن تحرّك الأمور. استفزّ بغاية، واترك للناس مساحة ليستجيبوا."
  },
  "6": {
   "en": "In time your provocation becomes gentle and wise. You move spirits without causing harm.",
   "ar": "مع الوقت يصبح استفزازك لطيفًا وحكيمًا، فتحرّك الأرواح دون أن تؤذي."
  }
 },
 "40": {
  "1": {
   "en": "You work hard for others and need rest that is truly yours. Clear time alone is part of the deal.",
   "ar": "تعمل بجدّ من أجل غيرك، وتحتاج إلى راحة هي لك حقًّا. والوقت الواضح وحدك جزء من الاتفاق."
  },
  "2": {
   "en": "You withdraw naturally after giving a lot. Do not apologise for needing your space.",
   "ar": "تنسحب بطبيعتك بعد عطاء كبير. لا تعتذر عن حاجتك إلى مساحتك."
  },
  "3": {
   "en": "You learn the balance of work and rest by burning out. Each time teaches you your limits.",
   "ar": "تتعلّم التوازن بين العمل والراحة بالاحتراق، وكل مرة تعلّمك حدودك."
  },
  "4": {
   "en": "You give willingly to your circle when the exchange is fair. Ask for what you need in return.",
   "ar": "تعطي دائرتك عن طيب خاطر حين يكون التبادل عادلًا. اطلب ما تحتاجه في المقابل."
  },
  "5": {
   "en": "Others look to you to keep providing. Set clear limits, and rest without guilt.",
   "ar": "يتطلّع إليك الآخرون كي تستمرّ في العطاء. ضع حدودًا واضحة، واسترح دون ذنب."
  },
  "6": {
   "en": "With the years, you see aloneness as a gift, not a loss. Your rest renews you and those you serve.",
   "ar": "مع السنين ترى الوحدة هبة لا خسارة، وتجدّد راحتك نفسك ومن تخدمهم."
  }
 },
 "41": {
  "1": {
   "en": "Your imagination is careful about what it reaches for. You hold back until a new experience feels worth the energy.",
   "ar": "خيالك حذر فيما يمدّ يده إليه، فتتمهّل حتى تبدو التجربة الجديدة جديرة بالطاقة."
  },
  "2": {
   "en": "Fantasies come to you constantly. Enjoy them without needing to make each one happen.",
   "ar": "تأتيك الخيالات باستمرار. استمتع بها دون أن تحتاج إلى تحقيق كل واحد منها."
  },
  "3": {
   "en": "You learn what you really want by chasing fantasies that disappoint. Each one narrows your desire to what is true.",
   "ar": "تتعلّم ما تريده حقًّا بمطاردة خيالات تخيّب أملك، وكلٌّ منها يضيّق رغبتك نحو ما هو صادق."
  },
  "4": {
   "en": "Your dreams take shape with friends. Talking them through makes them more real.",
   "ar": "تتشكّل أحلامك مع الأصدقاء، والحديث عنها يجعلها أكثر واقعية."
  },
  "5": {
   "en": "You are often cast as the one who will imagine the future for them. Share visions that inspire, not promises you cannot keep.",
   "ar": "كثيرًا ما يُنتظر منك أن تتخيّل المستقبل لهم. شارك رؤى تُلهم، لا وعودًا لا تستطيع الوفاء بها."
  },
  "6": {
   "en": "Later in life, your imagination becomes a source for others. You see possibilities that become their journeys.",
   "ar": "في مراحل لاحقة من حياتك، يصبح خيالك مصدرًا لغيرك، فترى إمكانات تصير رحلاتهم."
  }
 },
 "42": {
  "1": {
   "en": "You grow by finishing small things well. Steady completion builds your confidence.",
   "ar": "تنمو بإتمام الأشياء الصغيرة جيدًا، والإنجاز الثابت يبني ثقتك."
  },
  "2": {
   "en": "You finish cycles naturally, without forcing. Let endings come when they come.",
   "ar": "تُتمّ الدورات بطبيعتك دون إجبار. دع النهايات تأتي حين تأتي."
  },
  "3": {
   "en": "You learn about completion by leaving things unfinished. Each loose end teaches you to close the loop.",
   "ar": "تتعلّم الإتمام بترك الأشياء ناقصة، وكل طرف معلّق يعلّمك أن تُغلق الدائرة."
  },
  "4": {
   "en": "You complete things best with support from your circle. Shared projects get finished.",
   "ar": "تُتمّ الأشياء أفضل بدعم دائرتك، والمشاريع المشتركة تكتمل."
  },
  "5": {
   "en": "Strangers especially count on you to see things through. Commit only to cycles you can genuinely complete.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تُكمل حتى النهاية. التزم فقط بدورات تستطيع إتمامها حقًّا."
  },
  "6": {
   "en": "Eventually, you see the rhythm of beginnings and endings. Your wisdom is knowing when a cycle is truly done.",
   "ar": "في النهاية، ترى إيقاع البدايات والنهايات، وحكمتك أن تعرف متى تنتهي الدورة حقًّا."
  }
 },
 "43": {
  "1": {
   "en": "Your insight needs a foundation before it can be shared. Know why you know, and it lands better.",
   "ar": "تحتاج بصيرتك إلى أساس قبل أن تُشارك. اعرف لماذا تعرف، فتصل أفضل."
  },
  "2": {
   "en": "Insights come to you suddenly and fully. Trust them, but wait to be asked before you explain.",
   "ar": "تأتيك البصائر فجأة وكاملة. ثق بها، لكن انتظر أن تُسأل قبل أن تشرح."
  },
  "3": {
   "en": "You learn how to share insight by being misunderstood. Each time teaches you clearer words.",
   "ar": "تتعلّم مشاركة البصيرة بأن يُساء فهمك، وكل مرة تعلّمك كلمات أوضح."
  },
  "4": {
   "en": "Your insights spread through people who trust you. Start with friends, not strangers.",
   "ar": "تنتشر بصائرك عبر من يثقون بك. ابدأ بالأصدقاء، لا الغرباء."
  },
  "5": {
   "en": "People expect you to have the breakthrough. Offer insight in practical terms, and let it be tested.",
   "ar": "يتوقّع الناس منك أن تأتي بالاختراق. قدّم البصيرة بلغة عملية، ودعها تُختبر."
  },
  "6": {
   "en": "In time your insights become trusted for their timing and depth. You know when the world is ready.",
   "ar": "مع الوقت تُوثق بصائرك لتوقيتها وعمقها، وتعرف متى يكون العالم مستعدًّا."
  }
 },
 "44": {
  "1": {
   "en": "You read people by noticing patterns from the past. Study what worked before to choose well now.",
   "ar": "تقرأ الناس بملاحظة أنماط من الماضي. ادرس ما نجح من قبل لتختار جيدًا الآن."
  },
  "2": {
   "en": "You sense people's potential instantly. Trust your instinct, even when you cannot explain it.",
   "ar": "تستشعر إمكانات الناس فورًا. ثق بغريزتك، حتى حين لا تستطيع تفسيرها."
  },
  "3": {
   "en": "You learn about people by misjudging them sometimes. Each mistake sharpens your instinct.",
   "ar": "تتعلّم عن الناس بأن تُخطئ في الحكم عليهم أحيانًا، وكل خطأ يشحذ غريزتك."
  },
  "4": {
   "en": "You match people well within your network. Your introductions create lasting partnerships.",
   "ar": "تحسن الجمع بين الناس داخل شبكتك، وتعارفاتك تصنع شراكات دائمة."
  },
  "5": {
   "en": "Others look to you to know who fits where. Offer guidance based on real patterns, not past fears.",
   "ar": "يتطلّع إليك الآخرون كي تعرف من يناسب أين. قدّم إرشادًا مبنيًا على أنماط حقيقية، لا على مخاوف قديمة."
  },
  "6": {
   "en": "With the years, your instinct for people becomes wisdom. You see the best in others without ignoring the past.",
   "ar": "مع السنين تصبح غريزتك في الناس حكمة، فترى أفضل ما في غيرك دون أن تتجاهل الماضي."
  }
 },
 "45": {
  "1": {
   "en": "You lead by understanding resources fully. Know what the group has before you decide how to share it.",
   "ar": "تقود بفهم الموارد فهمًا كاملًا. اعرف ما تملكه الجماعة قبل أن تقرّر كيف توزّعه."
  },
  "2": {
   "en": "You gather people and resources naturally. Your leadership feels effortless when it is right.",
   "ar": "تجمع الناس والموارد بطبيعتك، وتبدو قيادتك بلا جهد حين تكون في مكانها."
  },
  "3": {
   "en": "You learn to lead by managing resources badly sometimes. Each mistake teaches you fairness.",
   "ar": "تتعلّم القيادة بإدارة الموارد بشكل سيّئ أحيانًا، وكل خطأ يعلّمك العدل."
  },
  "4": {
   "en": "You lead within your circle with warmth. People trust you because they know you.",
   "ar": "تقود دائرتك بدفء، ويثق بك الناس لأنهم يعرفونك."
  },
  "5": {
   "en": "You are often cast as the one who will rule fairly. Educate, share and include, and your authority grows.",
   "ar": "كثيرًا ما يُنتظر منك أن تحكم بعدل. علّم وشارك واحتضن، فتكبر سلطتك."
  },
  "6": {
   "en": "Later in life, you become a wise steward of what belongs to everyone. Your leadership serves the whole.",
   "ar": "في مراحل لاحقة من حياتك، تصبح أمينًا حكيمًا على ما يخصّ الجميع، وتخدم قيادتك الكلّ."
  }
 },
 "46": {
  "1": {
   "en": "You succeed by honouring your body's needs. Care for it, and it carries you far.",
   "ar": "تنجح باحترام حاجات جسدك. اعتنِ به، فيحملك بعيدًا."
  },
  "2": {
   "en": "You find yourself in the right place at the right time without trying. Trust that serendipity.",
   "ar": "تجد نفسك في المكان الصحيح في الوقت الصحيح دون محاولة. ثق بهذه المصادفة الجميلة."
  },
  "3": {
   "en": "You learn about your body by pushing it too far. Each time teaches you respect for its limits.",
   "ar": "تتعلّم جسدك بدفعه أبعد من اللازم، وكل مرة تعلّمك احترام حدوده."
  },
  "4": {
   "en": "You thrive in your body through shared activity. Moving with friends brings you joy.",
   "ar": "تزدهر في جسدك عبر نشاط مشترك، والحركة مع الأصدقاء تمنحك الفرح."
  },
  "5": {
   "en": "Strangers especially count on you to model a healthy, present life. Live it honestly, not as a performance.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تكون نموذجًا لحياة صحية وحاضرة. عِشها بصدق، لا عرضًا."
  },
  "6": {
   "en": "Eventually, you love your body deeply and wisely. Your presence becomes a lesson in embodiment.",
   "ar": "في النهاية، تحبّ جسدك بعمق وحكمة، ويصبح حضورك درسًا في السكنى في الجسد."
  }
 },
 "47": {
  "1": {
   "en": "You make sense of the past by studying it carefully. Understanding comes through patient review.",
   "ar": "تمنح الماضي معنى بدراسته بعناية، والفهم يأتي بالمراجعة الصبورة."
  },
  "2": {
   "en": "Realisations come to you suddenly when you stop forcing them. Rest your mind.",
   "ar": "يأتيك الإدراك فجأة حين تتوقّف عن إجباره. أرِح عقلك."
  },
  "3": {
   "en": "You learn by getting confused and finding your way out. Each realisation is hard-won and valuable.",
   "ar": "تتعلّم بالحيرة ثم الخروج منها، وكل إدراك ثمين لأنك نلته بجهد."
  },
  "4": {
   "en": "You make sense of things through conversation with friends. Sharing confusion helps it resolve.",
   "ar": "تفهم الأمور عبر الحديث مع الأصدقاء، ومشاركة الحيرة تساعد على حلّها."
  },
  "5": {
   "en": "People expect you to explain what happened. Share understanding only when it is truly clear.",
   "ar": "يتوقّع الناس منك أن تشرح ما حدث. شارك الفهم فقط حين يتّضح حقًّا."
  },
  "6": {
   "en": "In time you accept that understanding takes as long as it takes. Your patience becomes wisdom.",
   "ar": "مع الوقت تتقبّل أن الفهم يأخذ وقته كاملًا، ويصبح صبرك حكمة."
  }
 },
 "48": {
  "1": {
   "en": "You build depth by learning thoroughly. Your knowledge becomes a solid foundation.",
   "ar": "تبني العمق بالتعلّم الشامل، فتصبح معرفتك أساسًا متينًا."
  },
  "2": {
   "en": "You have natural depth that others notice before you do. Trust what you already know.",
   "ar": "لديك عمق طبيعي يلاحظه غيرك قبلك. ثق بما تعرفه أصلًا."
  },
  "3": {
   "en": "You learn depth by trying and failing. Each failure adds to your well of knowledge.",
   "ar": "تتعلّم العمق بالمحاولة والفشل، وكل فشل يضيف إلى بئر معرفتك."
  },
  "4": {
   "en": "You share your depth with friends who ask. Your knowledge grows through teaching.",
   "ar": "تشارك عمقك مع الأصدقاء حين يسألون، وتنمو معرفتك بالتعليم."
  },
  "5": {
   "en": "Others look to you to have the solution. Share what you know, and admit what you do not.",
   "ar": "يتطلّع إليك الآخرون كي تملك الحل. شارك ما تعرفه، واعترف بما لا تعرفه."
  },
  "6": {
   "en": "With the years, your depth becomes wisdom others draw from. You know more than you ever expected.",
   "ar": "مع السنين يصبح عمقك حكمة ينهل منها غيرك، وتعرف أكثر ممّا توقّعت يومًا."
  }
 },
 "49": {
  "1": {
   "en": "Your principles are rooted in clear rules about what is acceptable. Know them before you hold others to them.",
   "ar": "مبادئك متجذّرة في قواعد واضحة لما هو مقبول. اعرفها قبل أن تحاسب غيرك عليها."
  },
  "2": {
   "en": "You sense instinctively when something is unfair. Wait for emotional clarity before you act on it.",
   "ar": "تستشعر بالغريزة متى يكون الأمر غير عادل. انتظر الوضوح العاطفي قبل أن تتصرّف."
  },
  "3": {
   "en": "You learn about principles by breaking with people too fast. Each time teaches you patience.",
   "ar": "تتعلّم المبادئ بالقطيعة السريعة مع الناس، وكل مرة تعلّمك الصبر."
  },
  "4": {
   "en": "Your principles shape your relationships. People know where they stand with you.",
   "ar": "تشكّل مبادئك علاقاتك، ويعرف الناس موقعهم منك."
  },
  "5": {
   "en": "You are often cast as the one who will lead change. Lead with principle and compassion, not anger.",
   "ar": "كثيرًا ما يُنتظر منك أن تقود التغيير. قُد بالمبدأ والرحمة، لا بالغضب."
  },
  "6": {
   "en": "Later in life, your principles become wise and flexible. You know when to hold firm and when to let go.",
   "ar": "في مراحل لاحقة من حياتك، تصبح مبادئك حكيمة ومرنة، وتعرف متى تثبت ومتى تتخلّى."
  }
 },
 "50": {
  "1": {
   "en": "You uphold values by understanding where they came from. Know the reason behind the rule.",
   "ar": "تحرس القيم بفهم مصدرها. اعرف السبب وراء القاعدة."
  },
  "2": {
   "en": "You carry values naturally and people trust them. Do not take on responsibility that is not yours.",
   "ar": "تحمل القيم بطبيعتك ويثق بها الناس. لا تحمل مسؤولية ليست لك."
  },
  "3": {
   "en": "You learn about values by seeing them broken. Each lesson strengthens your sense of what matters.",
   "ar": "تتعلّم القيم برؤيتها تُنتهك، وكل درس يقوّي إحساسك بما يهمّ."
  },
  "4": {
   "en": "You protect values within your circle. Your care keeps your community safe.",
   "ar": "تحمي القيم داخل دائرتك، وتُبقي رعايتك جماعتك آمنة."
  },
  "5": {
   "en": "Strangers especially count on you to set the rules. Offer guidance with fairness, and let others choose.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تضع القواعد. قدّم الإرشاد بعدل، ودع غيرك يختار."
  },
  "6": {
   "en": "Eventually, you embody the values you hold. Your example guides more than any rule.",
   "ar": "في النهاية، تجسّد القيم التي تحملها، ويرشد مثالك أكثر من أي قاعدة."
  }
 },
 "51": {
  "1": {
   "en": "You meet shock by understanding what happened. Knowledge helps you recover faster.",
   "ar": "تواجه الصدمة بفهم ما حدث، والمعرفة تساعدك على التعافي أسرع."
  },
  "2": {
   "en": "You face the unexpected with natural courage. Others are amazed by your calm in a storm.",
   "ar": "تواجه غير المتوقّع بشجاعة طبيعية، ويندهش الآخرون من هدوئك في العاصفة."
  },
  "3": {
   "en": "You learn through shocks that change your direction. Each one awakens something new in you.",
   "ar": "تتعلّم عبر صدمات تغيّر اتجاهك، وكلٌّ منها يوقظ فيك شيئًا جديدًا."
  },
  "4": {
   "en": "You share courage with friends. Facing shocks together makes you stronger.",
   "ar": "تشارك الشجاعة مع الأصدقاء، ومواجهة الصدمات معًا تجعلكم أقوى."
  },
  "5": {
   "en": "People expect you to be fearless. Be honest about fear; courage includes it.",
   "ar": "يتوقّع الناس منك أن تكون بلا خوف. كن صادقًا بشأن الخوف، فالشجاعة تتّسع له."
  },
  "6": {
   "en": "In time you see shock as a teacher. Your perspective helps others through their own awakenings.",
   "ar": "مع الوقت ترى الصدمة معلّمًا، وتساعد نظرتك غيرك على عبور يقظاتهم."
  }
 },
 "52": {
  "1": {
   "en": "You find stillness by understanding what deserves focus. Choose wisely, then settle in.",
   "ar": "تجد السكون بفهم ما يستحق التركيز. اختر بحكمة، ثم استقرّ."
  },
  "2": {
   "en": "You are naturally calm and focused. Others feel grounded by your stillness.",
   "ar": "أنت هادئ ومركّز بطبيعتك، ويشعر غيرك بالثبات بقرب سكونك."
  },
  "3": {
   "en": "You learn stillness by being restless first. Each time you settle, it gets easier.",
   "ar": "تتعلّم السكون بالقلق أولًا، وكل مرة تستقرّ فيها يصبح الأمر أسهل."
  },
  "4": {
   "en": "You focus best with people you trust nearby. Quiet company helps you concentrate.",
   "ar": "تركّز أفضل بقرب من تثق بهم، والرفقة الهادئة تساعدك على التركيز."
  },
  "5": {
   "en": "Others look to you to be the calm one. Be still because you choose to, not because they need it.",
   "ar": "يتطلّع إليك الآخرون كي تكون الهادئ. كن ساكنًا لأنك تختار ذلك، لا لأنهم يحتاجونه."
  },
  "6": {
   "en": "With the years, your stillness becomes deep and wise. You show others the power of quiet focus.",
   "ar": "مع السنين يصبح سكونك عميقًا وحكيمًا، وتُري غيرك قوة التركيز الهادئ."
  }
 },
 "53": {
  "1": {
   "en": "You begin well when you have a clear foundation. Plan the first step, then start.",
   "ar": "تبدأ جيدًا حين يكون لديك أساس واضح. خطّط للخطوة الأولى، ثم ابدأ."
  },
  "2": {
   "en": "New beginnings come to you naturally. Trust the pull, but ask who will help you finish.",
   "ar": "تأتيك البدايات الجديدة بطبيعتك. ثق بالجذبة، لكن اسأل من سيساعدك على الإتمام."
  },
  "3": {
   "en": "You learn to begin by starting too many things. Each unfinished start teaches you to choose.",
   "ar": "تتعلّم البدء ببدء أشياء كثيرة، وكل بداية ناقصة تعلّمك الاختيار."
  },
  "4": {
   "en": "You start new cycles with friends. Shared beginnings have a better chance of lasting.",
   "ar": "تبدأ دورات جديدة مع الأصدقاء، والبدايات المشتركة أكثر حظًّا في الدوام."
  },
  "5": {
   "en": "You are often cast as the one who will start new things for them. Begin only what you are truly ready for.",
   "ar": "كثيرًا ما يُنتظر منك أن تبدأ أشياء جديدة من أجلهم. لا تبدأ إلا ما أنت مستعدّ له حقًّا."
  },
  "6": {
   "en": "Later in life, you see the full arc of every beginning. Your wisdom is knowing which starts matter.",
   "ar": "في مراحل لاحقة من حياتك، ترى القوس الكامل لكل بداية، وحكمتك أن تعرف أيّ البدايات يهمّ."
  }
 },
 "54": {
  "1": {
   "en": "Your ambition grows from humble beginnings. Steady effort builds your rise.",
   "ar": "ينمو طموحك من بدايات متواضعة، والجهد الثابت يبني صعودك."
  },
  "2": {
   "en": "You attract recognition naturally when your work is good. Let it come to you.",
   "ar": "تجذب الاعتراف بطبيعتك حين يكون عملك جيدًا. دعه يأتي إليك."
  },
  "3": {
   "en": "You learn ambition by reaching too high sometimes. Each fall teaches you a steadier climb.",
   "ar": "تتعلّم الطموح بالتطلّع إلى أعلى من اللازم أحيانًا، وكل سقوط يعلّمك صعودًا أثبت."
  },
  "4": {
   "en": "Your rise happens through your network. People who know you open the right doors.",
   "ar": "يحدث صعودك عبر شبكتك، ومن يعرفونك يفتحون الأبواب الصحيحة."
  },
  "5": {
   "en": "Strangers especially count on you to succeed and lift them too. Share success generously and honestly.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تنجح وترفعهم معك. شارك النجاح بسخاء وصدق."
  },
  "6": {
   "en": "Eventually, your ambition becomes about meaning, not status. You rise with heart.",
   "ar": "في النهاية، يصبح طموحك متعلّقًا بالمعنى لا بالمكانة، فتصعد بقلبك."
  }
 },
 "55": {
  "1": {
   "en": "Your spirit is grounded in simple truths. Abundance starts with gratitude for what is here.",
   "ar": "روحك متجذّرة في حقائق بسيطة، والوفرة تبدأ بالامتنان لما هو موجود."
  },
  "2": {
   "en": "Your moods flow naturally and colour your world. Let them move without judging them.",
   "ar": "تتدفّق أمزجتك بطبيعتها وتلوّن عالمك. دعها تتحرّك دون أن تحكم عليها."
  },
  "3": {
   "en": "You learn about spirit through emotional highs and lows. Each wave teaches you where joy really comes from.",
   "ar": "تتعلّم الروح عبر قمم العاطفة وقيعانها، وكل موجة تعلّمك من أين يأتي الفرح حقًّا."
  },
  "4": {
   "en": "Your spirit lifts with friends. Shared joy multiplies your abundance.",
   "ar": "ترتفع روحك مع الأصدقاء، والفرح المشترك يضاعف وفرتك."
  },
  "5": {
   "en": "People expect you to stay positive. Be honest about low moods; they are part of your creativity.",
   "ar": "يتوقّع الناس منك أن تبقى إيجابيًا. كن صادقًا بشأن الأمزجة المنخفضة، فهي جزء من إبداعك."
  },
  "6": {
   "en": "In time you find abundance in every mood. Your spirit becomes a source of hope for others.",
   "ar": "مع الوقت تجد الوفرة في كل مزاج، وتصبح روحك مصدر أمل لغيرك."
  }
 },
 "56": {
  "1": {
   "en": "You tell stories grounded in real experience. Authenticity makes your tales powerful.",
   "ar": "تروي قصصًا متجذّرة في تجربة حقيقية، والأصالة تمنح حكاياتك قوّتها."
  },
  "2": {
   "en": "Stories flow from you naturally. Others love to listen, so share freely.",
   "ar": "تتدفّق منك القصص بطبيعتها، ويحبّ الآخرون الإصغاء، فشارك بسخاء."
  },
  "3": {
   "en": "You learn storytelling by exaggerating sometimes. Each correction makes your stories truer.",
   "ar": "تتعلّم رواية القصص بالمبالغة أحيانًا، وكل تصحيح يجعل قصصك أصدق."
  },
  "4": {
   "en": "You share stories best with friends. Your tales strengthen your bonds.",
   "ar": "تشارك القصص أفضل مع الأصدقاء، وتقوّي حكاياتك روابطكم."
  },
  "5": {
   "en": "Others look to you to inspire with stories. Tell ones that teach and move, not just entertain.",
   "ar": "يتطلّع إليك الآخرون كي تُلهم بالقصص. اروِ ما يعلّم ويحرّك، لا ما يسلّي فقط."
  },
  "6": {
   "en": "With the years, your stories become wisdom passed down. You shape how others see their own lives.",
   "ar": "مع السنين تصبح قصصك حكمة تتوارثها الأجيال، وتشكّل نظرة غيرك إلى حياتهم."
  }
 },
 "57": {
  "1": {
   "en": "Your intuition sharpens when you understand your own body's signals. Learn its quiet language.",
   "ar": "يشتدّ حدسك حين تفهم إشارات جسدك. تعلّم لغته الهادئة."
  },
  "2": {
   "en": "Intuitive knowing comes to you instantly and quietly. Act on it in the moment; it will not repeat.",
   "ar": "تأتيك المعرفة الحدسية فورًا وبهدوء. تصرّف بها في لحظتها، فهي لن تتكرّر."
  },
  "3": {
   "en": "You learn to trust intuition by ignoring it and seeing what happens. Each lesson builds faith.",
   "ar": "تتعلّم الثقة بالحدس بتجاهله ورؤية ما يحدث، وكل درس يبني إيمانك به."
  },
  "4": {
   "en": "Your intuition about people in your circle is strong. Trust what you sense about friends.",
   "ar": "حدسك قوي تجاه من في دائرتك. ثق بما تستشعره في أصدقائك."
  },
  "5": {
   "en": "You are often cast as the one who will sense what is safe. Share your intuition practically, without fear-mongering.",
   "ar": "كثيرًا ما يُنتظر منك أن تستشعر ما هو آمن. شارك حدسك عمليًا، دون إثارة الخوف."
  },
  "6": {
   "en": "Later in life, your intuition becomes deep and calm. You sense the future without anxiety.",
   "ar": "في مراحل لاحقة من حياتك، يصبح حدسك عميقًا وهادئًا، فتستشعر المستقبل دون قلق."
  }
 },
 "58": {
  "1": {
   "en": "Your joy grows when you understand what makes things better. Study, then improve.",
   "ar": "ينمو فرحك حين تفهم ما يجعل الأشياء أفضل. ادرس، ثم حسّن."
  },
  "2": {
   "en": "You bring vitality naturally. People feel energised by your enthusiasm.",
   "ar": "تجلب الحيوية بطبيعتك، ويشعر الناس بالنشاط من حماسك."
  },
  "3": {
   "en": "You learn about joy by trying to fix everything. Each overreach teaches you what is worth improving.",
   "ar": "تتعلّم الفرح بمحاولة إصلاح كل شيء، وكل إفراط يعلّمك ما يستحق التحسين."
  },
  "4": {
   "en": "Your vitality spreads through friends. Shared improvements bring you the most joy.",
   "ar": "تنتشر حيويتك عبر الأصدقاء، والتحسينات المشتركة تمنحك أكبر فرح."
  },
  "5": {
   "en": "Strangers especially count on you to make things better. Improve with joy, not criticism.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تجعل الأشياء أفضل. حسّن بفرح، لا بنقد."
  },
  "6": {
   "en": "Eventually, your vitality becomes contagious wisdom. You show others the joy of improvement.",
   "ar": "في النهاية، تصبح حيويتك حكمة مُعدية، وتُري غيرك فرح التحسين."
  }
 },
 "59": {
  "1": {
   "en": "You open to closeness slowly and carefully. Trust builds the bridge to real intimacy.",
   "ar": "تنفتح على القرب ببطء وحذر، والثقة تبني الجسر إلى ألفة حقيقية."
  },
  "2": {
   "en": "People feel close to you quickly. Be mindful of who you let in.",
   "ar": "يشعر الناس بالقرب منك بسرعة. انتبه إلى من تسمح له بالدخول."
  },
  "3": {
   "en": "You learn intimacy through relationships that come and go. Each one teaches you what you need.",
   "ar": "تتعلّم القرب عبر علاقات تأتي وتذهب، وكلٌّ منها يعلّمك ما تحتاجه."
  },
  "4": {
   "en": "Your closest bonds grow from friendship. Intimacy flows best with people you know.",
   "ar": "تنمو أقرب روابطك من الصداقة، والقرب يتدفّق أفضل مع من تعرفهم."
  },
  "5": {
   "en": "People expect you to break down barriers. Do it with care and respect for boundaries.",
   "ar": "يتوقّع الناس منك أن تكسر الحواجز. افعل ذلك بعناية واحترام للحدود."
  },
  "6": {
   "en": "In time you understand intimacy deeply. Your relationships become models of real connection.",
   "ar": "مع الوقت تفهم القرب بعمق، وتصبح علاقاتك نموذجًا للصلة الحقيقية."
  }
 },
 "60": {
  "1": {
   "en": "You accept limits by understanding them fully. Know the rules before you work within them.",
   "ar": "تقبل الحدود بفهمها فهمًا كاملًا. اعرف القواعد قبل أن تعمل ضمنها."
  },
  "2": {
   "en": "You work within limits naturally, finding freedom in structure. Trust that flow.",
   "ar": "تعمل ضمن الحدود بطبيعتك، وتجد الحرية في البنية. ثق بهذا الانسياب."
  },
  "3": {
   "en": "You learn about limits by pushing against them. Each restriction teaches you creativity.",
   "ar": "تتعلّم الحدود بالضغط عليها، وكل قيد يعلّمك الإبداع."
  },
  "4": {
   "en": "Your circle helps you work within limits. Shared structure makes change possible.",
   "ar": "تساعدك دائرتك على العمل ضمن الحدود، والبنية المشتركة تجعل التغيير ممكنًا."
  },
  "5": {
   "en": "Others look to you to break through limitations. Find the opening within the limit first.",
   "ar": "يتطلّع إليك الآخرون كي تخترق القيود. ابحث عن الفتحة داخل الحدّ أولًا."
  },
  "6": {
   "en": "With the years, you see limits as the shape of transformation. Your acceptance becomes wisdom.",
   "ar": "مع السنين ترى الحدود شكل التحوّل، ويصبح قبولك حكمة."
  }
 },
 "61": {
  "1": {
   "en": "You approach mystery through study. Learning about the unknown calms the pressure to know.",
   "ar": "تقترب من الغموض بالدراسة، والتعلّم عن المجهول يهدّئ ضغط المعرفة."
  },
  "2": {
   "en": "Inner truths come to you without effort. Trust these quiet knowings.",
   "ar": "تأتيك الحقائق الداخلية دون جهد. ثق بهذه المعارف الهادئة."
  },
  "3": {
   "en": "You learn about mystery by chasing answers that do not satisfy. Each search deepens your wonder.",
   "ar": "تتعلّم الغموض بمطاردة أجوبة لا تُرضي، وكل بحث يعمّق دهشتك."
  },
  "4": {
   "en": "You share inner truths with people close to you. Conversations about meaning bind you together.",
   "ar": "تشارك الحقائق الداخلية مع المقرّبين منك، والأحاديث عن المعنى تجمعكم."
  },
  "5": {
   "en": "You are often cast as the one who will know the deep answers. Share inspiration, not dogma.",
   "ar": "كثيرًا ما يُنتظر منك أن تعرف الأجوبة العميقة. شارك الإلهام، لا العقيدة."
  },
  "6": {
   "en": "Later in life, you live with mystery peacefully. Your wonder inspires others.",
   "ar": "في مراحل لاحقة من حياتك، تعيش مع الغموض بسلام، وتُلهم دهشتك غيرك."
  }
 },
 "62": {
  "1": {
   "en": "You master details by studying them thoroughly. Precision is your foundation.",
   "ar": "تتقن التفاصيل بدراستها بعمق، والدقّة أساسك."
  },
  "2": {
   "en": "You notice details naturally that others miss. Share them when asked.",
   "ar": "تلاحظ بطبيعتك تفاصيل يفوّتها غيرك. شاركها حين تُسأل."
  },
  "3": {
   "en": "You learn about details by getting them wrong. Each correction sharpens your precision.",
   "ar": "تتعلّم التفاصيل بالخطأ فيها، وكل تصحيح يشحذ دقّتك."
  },
  "4": {
   "en": "You explain details well to friends. Your clarity helps your circle understand.",
   "ar": "تشرح التفاصيل جيدًا للأصدقاء، ويساعد وضوحك دائرتك على الفهم."
  },
  "5": {
   "en": "Strangers especially count on you to have the facts. Be accurate, and admit gaps in your knowledge.",
   "ar": "يعلّق عليك الغرباء خاصةً أملًا بأن تملك الوقائع. كن دقيقًا، واعترف بفجوات معرفتك."
  },
  "6": {
   "en": "Eventually, you see which details truly matter. Your precision becomes wisdom.",
   "ar": "في النهاية، ترى أيّ التفاصيل يهمّ حقًّا، وتصبح دقّتك حكمة."
  }
 },
 "63": {
  "1": {
   "en": "Your doubt needs a foundation of facts. Study before you question.",
   "ar": "يحتاج شكّك إلى أساس من الوقائع. ادرس قبل أن تتساءل."
  },
  "2": {
   "en": "You question naturally, without trying. Point your doubt at ideas, not at yourself.",
   "ar": "تتساءل بطبيعتك دون جهد. وجّه شكّك إلى الأفكار، لا إلى نفسك."
  },
  "3": {
   "en": "You learn about doubt by trusting the wrong things. Each lesson sharpens your questioning.",
   "ar": "تتعلّم الشك بالثقة في الأشياء الخطأ، وكل درس يشحذ تساؤلك."
  },
  "4": {
   "en": "You question ideas with friends. Shared skepticism leads to better answers.",
   "ar": "تُسائل الأفكار مع الأصدقاء، والشكّ المشترك يقود إلى أجوبة أفضل."
  },
  "5": {
   "en": "People expect you to find the flaw. Question to improve, not to tear down.",
   "ar": "يتوقّع الناس منك أن تجد الخلل. تساءل لتحسّن، لا لتهدم."
  },
  "6": {
   "en": "In time your doubt becomes wise discernment. You know what deserves trust.",
   "ar": "مع الوقت يصبح شكّك تمييزًا حكيمًا، وتعرف ما يستحق الثقة."
  }
 },
 "64": {
  "1": {
   "en": "You make sense of the past by studying it calmly. Clarity comes through patient review.",
   "ar": "تمنح الماضي معنى بدراسته بهدوء، والوضوح يأتي بالمراجعة الصبورة."
  },
  "2": {
   "en": "Clarity comes to you suddenly when you stop trying. Let images settle.",
   "ar": "يأتيك الوضوح فجأة حين تتوقّف عن المحاولة. دع الصور تستقرّ."
  },
  "3": {
   "en": "You learn by sitting with confusion. Each time you wait it out, clarity arrives.",
   "ar": "تتعلّم بالبقاء مع الحيرة، وكل مرة تنتظر فيها حتى تمرّ، يصل الوضوح."
  },
  "4": {
   "en": "You make sense of things through conversation with friends. Sharing confusion helps it clear.",
   "ar": "تفهم الأمور عبر الحديث مع الأصدقاء، ومشاركة الحيرة تساعد على انقشاعها."
  },
  "5": {
   "en": "Others look to you to make sense of everything. Share clarity only when it arrives.",
   "ar": "يتطلّع إليك الآخرون كي تمنح كل شيء معنى. شارك الوضوح فقط حين يصل."
  },
  "6": {
   "en": "With the years, you trust that confusion always resolves. Your patience becomes wisdom.",
   "ar": "مع السنين تثق بأن الحيرة تنقشع دائمًا، ويصبح صبرك حكمة."
  }
 }
};
