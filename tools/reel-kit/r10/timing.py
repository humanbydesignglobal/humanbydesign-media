import json
END=63.56
C=[
("إذا بتشتغل لحتى تنهار، وبعدين بتستغرب ليش انهرت، اسمع هيدا.","","1a","If you work | until you *crash*, | then wonder why | you crashed, | listen to this."),
("الـ Sacral هوّي المربّع التحت بنص الـ chart، بطارية الشغل.","","2a","The *Sacral* | is the square | low in the middle, | your work *battery*."),
("إذا أبيض، يعني ما عندك بطارية ثابتة طول النهار.","","2b","If it's white, | you don't have | a *steady battery* | all day."),
("وهيدا عند كل الـ Manifestors والـ Projectors والـ Reflectors.","","2c","That's every | Manifestor, | *Projector* | and Reflector."),
("الـ Sacral الأبيض بيشرب طاقة الـ Sacral الملوّن يلي حواليه، وأحيانًا بيكبّرها.","","3a","A white Sacral | takes in | the energy | of coloured Sacrals | around it, | and sometimes | *amplifies* it."),
("فبالشغل، مع ناس عندن طاقة، بتحسّ إنك فيك تكفّي للأبد.","","3b","So at work, | around people | with energy, | you feel like | you could go | *forever*."),
("بس هيدي طاقة مستعارة. ولما ترجع عالبيت، بتنطفي.","","3c","But it's | *borrowed* energy. | And when you get home, | you switch off."),
("السؤال يلي بيحميك: بعرف إيمتى بيكفّي؟","","4a","The question | that protects you: | do I know | when it's *enough*?"),
("والنصيحة الكلاسيكية: ارتاح قبل ما تتعب، مش بعد.","","4b","The classic advice: | rest *before* | you're tired, | not after."),
("وفوت عالتخت شوي قبل ما يجيك النوم، لتفرّغ الطاقة يلي مش إلك.","","4c","And get into bed | a little | *before* you're sleepy, | to release | energy | that isn't yours."),
("وهيدا مش كسل. هيدا تصميم مبني للشغل بموجات، مش من تسعة لخمسة.","","5a","That's not | *lazy*. | It's a design | built for working | in waves, | not nine to five."),
("والقهوة التالتة ما بتحسب بطارية.","","5b","And the *third coffee* | doesn't count | as a battery."),
("فالمرّة الجاية يلي بتحسّ إنك بعدك قادر تكمّل، اسأل: هيدي طاقتي، ولا طاقة الغرفة؟","","7","So next time | you feel | you can keep going, | ask: | is this my energy, | or the *room's*?"),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
