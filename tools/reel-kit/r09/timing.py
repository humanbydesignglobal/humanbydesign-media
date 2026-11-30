import json
END=65.57
C=[
("إذا بتقول «أكيد، بقدر» قبل ما تفكّر، ودايمًا عم تحاول تثبت حالك، هيدي إلك.","","1a","If you say | *\"sure, I can\"* | before you think, | and you're always | trying to prove yourself, | this one's for you."),
("الـ Heart، أو الـ Ego، هوّي المثلّث الصغير حدّ الماسة بالـ chart.","","2a","The *Heart*, | or Ego, | is the small triangle | next to the diamond."),
("هوّي مركز الإرادة والقيمة والوعود.","","2b","It's the centre | of *willpower*, | worth and promises."),
("إذا ملوّن، عندك إرادة ثابتة. فيك توعد وتوفي، لأنو عندك القوة لتكمّل.","","3a","Coloured, | you have | *steady* willpower. | You can promise | and deliver, | because you have | the strength to finish."),
("إذا أبيض، ما عندك إرادة ثابتة، وهيدا طبيعي تمامًا.","","3b","White, | you don't have | steady willpower, | and that's | *completely normal*."),
("بس بتشرب إرادة الناس حواليك، وبتصير تحسّ إنك لازم تثبت إنك بتسوى.","","3c","But you take in | other people's will, | and start feeling | you have to *prove* | you're worth it."),
("فبتوعد بشي فوق طاقتك، وبتشتغل ضعف لتثبت، وبتحسّ إنو بعد ما كفّيت.","","4a","So you promise | *more than you have*, | work twice as hard | to prove it, | and still feel | it's not enough."),
("السؤال يلي بيحرّرك: عم حاول أثبت قيمتي؟","","5a","The question | that frees you: | am I trying | to prove | my *worth*?"),
("والجواب: قيمتك مش للمفاوضة. ما عندك شي تثبتو.","","5b","The answer: | your worth | is *not up for negotiation*. | You have | nothing to prove."),
("والـ Heart الأبيض، لما بيعيش صح، بيصير حكيم: بيعرف مين قيمتو حقيقية، وما بينخدع بالتباهي.","","6a","A white Heart, | lived well, | becomes *wise*: | it knows | whose worth is real, | and isn't fooled | by showing off."),
("فالمرّة الجاية يلي حدا بيطلب منّك شي، قبل «أكيد بقدر»، قول «خلّيني شوف».","","7","So next time | someone asks you | for something, | before \"sure, I can\", | say *\"let me see\"*."),
("وإذا كان عالـ weekend، قولها مرّتين.","","7","And if it's | on the weekend, | say it *twice*."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
