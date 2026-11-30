import json
END=63.16
C=[
("ليش ما لازم تبعت الـ voice note وإنت معصّب؟","","1a","Why you shouldn't | send that *voice note* | while you're angry."),
("إذا الـ Solar Plexus تبعك ملوّن، المثلّث عاليمين بالـ chart، الـ authority تبعك emotional.","","2a","If your *Solar Plexus* | is coloured, | the triangle | on the right, | your authority | is *emotional*."),
("يعني مشاعرك بتمشي بموجة. فوق، تحت، ورجعة.","","2b","Your feelings | move in a *wave*. | Up, down, | and back again."),
("وهيدي مش مشكلة. هيدي طريقتك لتوصل للوضوح.","","3a","That's not | a *problem*. | It's how you | reach clarity."),
("بس بعزّ الموجة، ما في حقيقة كاملة.","","3b","But in the middle | of the wave, | there's no | *whole truth*."),
("بأعلاها، كل شي بيبيّن رائع، وبتقول إيه لشي ما بدّك ياه.","","3c","At the top, | everything looks *amazing*, | and you say yes | to things | you don't want."),
("بأسفلها، كل شي بيبيّن غلط، وبتسكّر أبواب ما كان لازم تتسكّر.","","3d","At the bottom, | everything looks *wrong*, | and you close doors | you shouldn't."),
("فالقاعدة بسيطة: ما في قرارات كبيرة بعزّ الموجة. نام عليها.","","4a","So the rule | is simple: | no big decisions | mid-wave. | *Sleep on it*."),
("شوف كيف بتحسّ فيها بكذا مزاج. الحقيقة هيي يلي بتضلّ ثابتة لما تهدا الموجة.","","4b","See how it feels | in different moods. | The truth | is what *stays* | when the wave settles."),
("و«برجعلك» جواب كامل، مش تهرّب.","","4c","And *\"I'll get back to you\"* | is a full answer, | not avoiding."),
("وإذا الـ Solar Plexus تبعك أبيض، إنت بتشرب موجات غيرك، وكتير مرّات بتحسّها أقوى منّن.","","5a","If your Solar Plexus | is white, | you take in | *other people's* waves, | often stronger | than they do."),
("فاسأل حالك: هالمشاعر إلي، ولا عم بحملها عن حدا؟","","5b","So ask yourself: | are these feelings | mine, | or am I | carrying them | *for someone*?"),
("فالمرّة الجاية يلي في voice note جاهز بالـ drafts الساعة تنين بالليل… استنّى للصبح.","","7","So next time | there's a voice note | in your drafts | at 2am… | *wait till morning*."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
