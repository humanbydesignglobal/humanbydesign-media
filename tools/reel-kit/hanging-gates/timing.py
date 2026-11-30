import json
END=59.30
C=[
("بالـ chart تبعك،","On your chart,","1a","On *your chart*,"),
("في خطوط ملوّنة كاملة بين شكلين،","","2a","some lines are | *fully* coloured | between two shapes,"),
("وفي خطوط ملوّنة لنصّها بس.","","2a","and some are coloured | only *halfway*."),
("هيدي النصّ خطوط اسمها hanging gates.","","2b","Those half lines | are called | *hanging gates*."),
("كل channel بالـ Human Design إلها gate من كل جهة.","","3a","Every channel | in Human Design | has a *gate* | at each end."),
("إذا عندك الجهتين، الـ channel تبعك ثابتة، بتعيشها كل يوم.","","3b","If you have *both*, | the channel is *fixed*, | you live it | every day."),
("إذا عندك جهة وحدة بس، يعني في شي ناقص، وجسمك بيدوّر عليه.","","3c","If you have | only *one* side, | something's *missing*, | and your body | *looks for it*."),
("ولما تلتقي بحدا عندو الـ gate التانية، الخط بيكمل وإنتو مع بعض.","","4a","And when you meet | someone with | the *other gate*, | the line *completes* | when you're together."),
("بتحسّ بطاقة جديدة، كأنو شي فيك صحي.","","4b","You feel | *new energy*, | like something in you | *woke up*."),
("هيدا اسمو electromagnetic connection، وهوّي من أقوى أسباب الانجذاب بين الناس.","","4c","It's called | an *electromagnetic* | connection, | one of the *strongest* | reasons people | are drawn together."),
("لهيك في ناس بتحسّ معن إنك صرت حدا تاني.","","5a","That's why | with some people | you feel like | *someone else*."),
("ولهيك كمان بتضلّ تنجذب لنفس النوع، حتى لو المرّة الماضية خلصت بكارثة.","","5a","And why you keep | falling for | the *same type*, | even if last time | ended in *disaster*."),
("الحلو إنك فيك تشوفها.","","6a","The good news: | you can *see it*."),
("اطّلع عالـ chart تبعك، لاقي النصّ خطوط، واقرا شو الـ channel يلي ناقصتك.","","6a","Look at your chart, | find the *half lines*, | and read which channel | you're *missing*."),
("مش لازم تهرب من الانجذاب.","","7","You don't have to | *run* from attraction."),
("بس لما تعرف من وين جايي، بتقرّر بسلطتك، مش بالكيمياء بس.","","7","But when you know | where it comes from, | you decide with | your *authority*, | not just *chemistry*."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
