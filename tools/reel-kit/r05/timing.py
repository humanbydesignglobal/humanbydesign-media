import json
END=64.03
C=[
("بتعرف هيداك الإحساس، إنو لازم تخلّص كل شي هلّق؟","","1a","You know that feeling | that you have to | finish everything | *right now*?"),
("يمكن مش إلك.","","1a","It might | *not be yours*."),
("الـ Root هوّي المربّع الأخير تحت بالـ chart.","","2a","The *Root* is | the last square | at the bottom | of your chart."),
("هوّي مركز الضغط والـ adrenaline، الضغط يلي بيخلّيك تتحرّك.","","2b","It's the centre | of *pressure* | and adrenaline, | the push | that gets you moving."),
("إذا الـ Root ملوّن، عندك ضغط ثابت بموجة إلك، وبتعرف تعيش معو.","","3a","If your Root | is coloured, | you have | *your own* pressure, | in waves, | and you know | how to live with it."),
("إذا أبيض، بتشرب ضغط الناس حواليك، وكتير مرّات بتحسّو أقوى منّن.","","3b","If it's white, | you take in | *other people's* pressure, | often stronger | than they do."),
("فبتصير تركض لتخلّص كل شي، مش لأنو الشغل مستعجل، بل لتتخلّص من الضغط.","","3c","So you rush | to finish everything, | not because | it's urgent, | but to get rid | of the *pressure*."),
("بتجاوب عالإيميلات الساعة حدعش بالليل.","","4a","You answer emails | at *11pm*."),
("بتخلّص الشغلات الصغيرة قبل الكبيرة. وبتحسّ ما في وقت ترتاح.","","4b","You do | the *small things* | before the big ones, | and there's never | time to rest."),
("بس الضغط الجاي من برّا ما بيخلص، لأنو مش إلك أساسًا.","","4c","But pressure | from outside | never ends, | because it was | *never yours*."),
("السؤال يلي بيحرّرك: أنا مستعجل لخلّص هالشغلة، ولا لأتخلّص من الضغط؟","","5a","The question | that frees you: | am I rushing | to finish this, | or to get rid | of the *pressure*?"),
("والـ Root الأبيض، لما بيعيش صح، بيصير حكيم بالضغط: بيعرف شو المستعجل فعلًا، وشو فيه يستنّى.","","5b","A white Root, | lived well, | becomes *wise* | about pressure: | it knows | what's really urgent | and what can wait."),
("فالمرّة الجاية يلي بتحسّ إنو لازم هلّق، خود نفس.","","7","So next time | it has to be | right now, | *take a breath*."),
("الإيميل رح يستنّى. وعد.","","7","The email | will wait. | *Promise*."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
