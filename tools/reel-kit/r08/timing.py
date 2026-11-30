import json
END=57.0
C=[
("إذا بتحسّ إنك كل يوم شخص شوي مختلف، يمكن مش إنت المشكلة.","","1a","If you feel | like a slightly | *different person* | every day, | maybe you're not | the problem."),
("الـ Reflector عندو التسع مراكز بالـ chart أبيض. كلّن.","","2a","A *Reflector* | has all nine centres | white. | *All of them*."),
("وهيدا نادر، حوالي واحد بالمية من الناس.","","2b","That's rare, | about *1%* | of people."),
("الـ aura تبعو resistant and sampling.","","3a","Their aura is | *resistant and sampling*."),
("بيدوق طاقة كل شخص وكل مكان، وما بيخلّيها تلزق فيه.","","3b","They *taste* | everyone's energy | and every place's, | without letting it | stick."),
("لهيك هوّي المراية. بيعكس صحة الناس والمكان يلي حواليه.","","4a","That's why | they're the *mirror*. | They reflect | the health | of the people | and place around them."),
("ولهيك أهم سؤال بحياتو: أنا بالمطرح الصح؟ مع الناس الصح؟","","4b","So their biggest question: | am I | in the *right place*? | With the *right people*?"),
("وبما إنو ما عندو شي ثابت جوّا، الثابت عندو هوّي القمر.","","5a","With nothing | fixed inside, | their constant | is the *moon*."),
("القمر بيمرق بكل الـ gates بحوالي 28 يوم، فالـ Reflector بياخد دورة قمر كاملة للقرارات الكبيرة.","","5b","The moon | passes through | every gate | in about *28 days*, | so a Reflector | takes a full | lunar cycle | for big decisions."),
("مش تردّد. هيدا تصميمو.","","6a","It's not | *indecision*. | It's their design."),
("لما بيستعجل، بيجي الـ disappointment. ولما بيعطي حالو وقت، بيجي الـ surprise.","","6b","Rushed: | *disappointment*. | Given time: | *surprise*."),
("فإذا بتعرف Reflector، ما تضغط عليه يقرّر بالـ group chat.","","6c","So if you know | a Reflector, | don't push them | to decide | in the *group chat*."),
("عطيه شهر. وقهوة.","","7","Give them | a *month*. | And coffee."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
