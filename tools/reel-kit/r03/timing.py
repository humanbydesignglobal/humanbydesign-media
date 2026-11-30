import json
END=65.65
C=[
("في جزء بخريطتك بيعرف قبلك، وبيحكي مرّة وحدة، بهدوء، وما بيعيد.","","1a","Part of your chart | knows *before you*, | speaks *once*, | quietly, | and never repeats."),
("متل الصاحب يلي بيقلّك «ما تروح» وبعدين بيسكت.","","1b","Like the friend | who says | *\"don't go\"* | and then goes quiet."),
("هيدا الـ Spleen، المثلّث عالشمال بالـ chart تبعك.","","2a","That's the *Spleen*, | the triangle | on the left | of your chart."),
("هوّي أقدم نوع وعي عند الإنسان: الغريزة، المناعة، الإحساس بالخطر، كلّو بلحظة الحاضر.","","2b","It's the *oldest* awareness | humans have: | instinct, immunity, | sensing danger, | all in the *now*."),
("إذا الـ Spleen تبعك coloured، عندك صوت داخلي ثابت.","","3a","If your Spleen | is coloured, | you have a *steady* | inner voice."),
("«مش مرتاح لهالشخص.» «ما تمضي هلّق.»","","3b","\"I'm not comfortable | with this person.\" | *\"Don't sign yet.\"*"),
("بيجي سريع، ما بيشرح ليش، وإذا ما سمعتو، ما بيرجع.","","3c","It comes fast, | doesn't explain why, | and if you don't listen, | it *doesn't come back*."),
("وإذا الـ Spleen هوّي الـ authority تبعك، يعني بيكون الـ Solar Plexus والـ Sacral أبيض، هيدا الصوت هوّي أحسن قرار عندك.","","4a","And if the Spleen | is your *authority*, | your Solar Plexus | and Sacral are white, | that voice is | your *best decision*."),
("مش التفكير، مش الحماس. الإحساس الأوّل.","","4b","Not thinking, | not excitement. | The *first feeling*."),
("إذا الـ Spleen أبيض، إنت بتشرب خوف الناس وصحّتن ومزاجن.","","5a","If your Spleen | is white, | you take in | people's *fears*, | their health | and moods."),
("وكتير مرّات بتتمسّك بشغلات مش منيحة إلك، بس لأنو التخلّي بيخوّف.","","5b","And you often | *hold on* | to things | that aren't good for you, | because *letting go* | feels scary."),
("وبكل الحالات، السؤال هوّي نفسو: شو كان أوّل إحساس قبل ما يجي راسي ويقنعني بالعكس؟","","7","Either way, | the question is the same: | what was my | *first feeling* | before my head | talked me out of it?"),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
