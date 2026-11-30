import json
END=64.44
C=[
("في سبب إنك بتقول «إيه» قبل ما تفكّر.","","1a","There's a reason | you say *yes* | before you think."),
("إذا إنت Generator أو Manifesting Generator، الـ Sacral تبعك ملوّن، المربّع التحت بنص الـ chart.","","2a","If you're a Generator | or a Manifesting Generator, | your *Sacral* is coloured, | the square | low in the middle."),
("هيدا أقوى motor بجسمك، طاقة الشغل والحياة.","","2b","It's the *strongest motor* | in your body, | the energy | for work and life."),
("وما بيحكي بالكلمات. بيحكي بأصوات.","","3a","And it doesn't speak | in words. | It speaks | in *sounds*."),
("«آها» يعني إيه، عندي طاقة لهيدا.","","3b","*Uh-huh* means yes, | I have energy | for this."),
("«أأ» يعني لأ، حتى لو راسك عم يقلّك «بس لازم».","","3c","*Uhn-uhn* means no, | even if your head | says | \"but I should\"."),
("هيدا معنى الـ strategy تبعك: wait to respond.","","4a","That's your strategy: | *wait to respond*."),
("مش إنك تقعد عالكنباية وتستنّى.","","4a","Not sitting | on the couch | *waiting*."),
("يعني تخلّي الحياة تجيبلك شي، سؤال، فرصة، رسالة، وبعدين تسمع شو بيقول بطنك.","","4b","Let life | *bring you* something, | a question, | a chance, a message, | then hear | what your *gut* says."),
("لما تبلّش من راسك، بتلاقي حالك عالق بشي ما بتحبّو، وبيجي الـ frustration.","","5a","Start from your head | and you end up | stuck in something | you don't love: | *frustration*."),
("ولما تجاوب من الـ Sacral، بتحسّ بالـ satisfaction، هيداك التعب الحلو آخر النهار.","","5b","Respond from | your Sacral | and you feel | *satisfaction*, | that good tired | at the end of the day."),
("وإذا ما عم تسمع الأصوات، خلّي حدا يسألك أسئلة جوابها إيه أو لأ، وانتبه شو بيطلع منّك قبل ما تفكّر.","","6a","Can't hear | the sounds? | Have someone | ask you | *yes or no* questions, | and notice | what comes out | before you think."),
("وصدّقني، «آها» وحدة صادقة أكتر من أي pros and cons list.","","7","Trust me, | one honest *uh-huh* | beats any | pros and cons list."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
