import json
END=59.64
C=[
("إذا عندك تلات مشاريع وخمس hobbies وعم تبلّش السادس، هيدي إلك.","","1a","If you have | three projects, | five hobbies, | and you're starting | the *sixth*, | this one's for you."),
("الـ Manifesting Generator عندو الـ Sacral ملوّن، وكمان motor واصل عالـ Throat.","","2a","A *Manifesting Generator* | has a coloured Sacral, | and a motor | connected to | the Throat."),
("يعني طاقة ثابتة للشغل يلي بيحبّو، وسرعة بالحركة.","","2b","So steady energy | for work they love, | and *speed*."),
("لهيك بينطّ خطوات. بيوصل للآخر بسرعة، وبعدين بيرجع يصلّح شو فاتو.","","3a","That's why | they *skip steps*. | They get to the end | fast, | then go back | to fix what they missed."),
("مش فوضى. هيك بيتعلّم.","","3b","It's not *chaos*. | It's how they learn."),
("وكتير مرّات عندو أكتر من شغف، وهيدا طبيعي لتصميمو.","","3b","And often | more than one *passion*, | which is natural | for their design."),
("الـ strategy تبعو: respond, then inform.","","4a","Their strategy: | *respond*, | then inform."),
("أوّل شي يجاوب بالـ Sacral، الـ «آها» يلي بالبطن. وبعدين يخبّر يلي رح يتأثّرو، قبل ما يطير.","","4b","First respond | with the Sacral, | that gut *uh-huh*. | Then tell | the people affected, | *before* taking off."),
("إذا ما جاوب، بيجي الـ frustration. إذا ما خبّر، بيجي الـ anger.","","5a","Don't respond: | *frustration*. | Don't inform: | *anger*."),
("ولما بيمشي صح، بيحسّ بالـ satisfaction، وبعض المعلّمين بيزيدو الـ peace كمان.","","5b","On track, | they feel | *satisfaction*, | and some teachers | add peace too."),
("فالمرّة الجاية يلي بتحسّ إنك بدّك تقفز لشي جديد، اسأل بطنك أوّل.","","6a","So next time | you want to jump | into something new, | ask your *gut* first."),
("والـ 17 tab المفتوحين؟ عادي. بس خبّر حدا إنك فاتح 17 tab.","","7","And the *17 tabs* | open? | That's fine. | Just tell someone | you have 17 tabs open."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
