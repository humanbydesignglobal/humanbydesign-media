import json
END=56.19
C=[
("في ناس بيبلّشو شي جديد قبل ما حدا يلحق يسأل ليش.","","1a","Some people | start something new | before anyone | can ask *why*."),
("هودي الـ Manifestors، المبادرين.","","1b","Those are | the *Manifestors*, | the initiators."),
("عندن motor واصل عالـ Throat، يعني الـ urge بيصير فعل دغري، بلا ما يستنّو حدا.","","2a","They have a motor | connected to | the *Throat*, | so the urge | becomes *action* | right away, | without waiting | for anyone."),
("والـ aura تبعن closed and repelling.","","3a","Their aura is | *closed and repelling*."),
("مش يعني بيبعّدو الناس. يعني طاقتن محميّة، وبتخلّيهن يتحرّكو بحرّية.","","3b","It doesn't mean | they push people away. | Their energy is | *protected*, | so they can | move freely."),
("بس الناس حواليهن بيحسّو بقوّتن، وإذا ما فهمو شو عم يصير، بيقاومو.","","3c","But people | feel their *power*, | and if they don't | understand what's happening, | they *resist*."),
("هون بتجي الـ strategy: inform before acting.","","4a","That's where | the strategy comes in: | *inform* | before acting."),
("مش طلب إذن. بس خبر. «رايح أعمل هيك.»","","4b","Not asking | permission. | Just letting them know: | *\"I'm going to do this.\"*"),
("جملة وحدة بتحوّل المقاومة لدعم.","","4b","One sentence | turns resistance | into *support*."),
("لما الـ Manifestor ما بيخبّر، بيلاقي الكل عم يوقّفو، وبيجي الـ anger.","","5a","When a Manifestor | doesn't inform, | everyone | tries to stop them, | and *anger* comes."),
("ولما بيخبّر، بيجي الـ peace: بيتحرّك، والكل مرتاح.","","5b","When they do, | *peace* comes: | they move, | and everyone's fine."),
("وإذا بتحبّ Manifestor، جرّب ما تسألو «لوين رايح؟» كل خمس دقايق.","","6a","And if you love | a Manifestor, | try not to ask | *\"where are you going?\"* | every five minutes."),
("هوّي رح يخبّرك. يمكن بعد ما يكون فلّ.","","7","They'll *tell you*. | Maybe after | they've *left*."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
