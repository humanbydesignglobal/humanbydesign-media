import json
END=65.96
C=[
("الرقمين حدّ نوعك بالـ chart، متل 2/4 أو 5/1، هوّي الـ profile تبعك.","","1a","The two numbers | next to your type, | like *2/4* or 5/1, | are your *profile*."),
("الرقم الأوّل هوّي الـ line تبع الشمس بالأسود، الـ Personality، الجهة يلي بتعرفها عن حالك.","","2a","The first number | is the line | of your *black Sun*, | your Personality, | the side | you know."),
("والرقم التاني هوّي الـ line تبع الشمس بالأحمر، الـ Design، الجهة يلي الناس بيشوفوها فيك.","","2b","The second | is the line | of your *red Sun*, | your Design, | the side | people see in you."),
("في ست lines، وكل وحدة طريقة لتتعلّم وتلاقي الناس.","","3a","There are | *six lines*, | each a way | to learn | and meet people."),
("الـ 1، الباحث، بدّو يفهم الأساس قبل ما يتحرّك.","","4a","*1*, the investigator, | wants the foundation | before moving."),
("الـ 2، الموهبة الطبيعية، بيحتاج وقت لحالو، والناس بيندهولو.","","4b","*2*, the natural, | needs time alone, | and people | call them out."),
("الـ 3، بيتعلّم بالتجربة، وكل غلطة عندو اكتشاف.","","4c","*3* learns | by trying, | and every mistake | is a discovery."),
("الـ 4، بيوصّل الناس ببعض، وفرصو بتجي من شبكتو.","","4d","*4* connects people, | and opportunities | come through | their network."),
("الـ 5، بيحلّ المشاكل، والناس بيعلّقو عليه آمال كبيرة.","","4e","*5* fixes problems, | and people | put big hopes | on them."),
("والـ 6، المثال، بيعيش حياتو على مراحل لحتى يصير قدوة.","","4f","And *6*, | the role model, | lives in stages | to become | an example."),
("وما تخاف من الأسامي الرسمية.","","5a","Don't be scared | of the *official names*."),
("الـ Martyr مش عم يموت، والـ Heretic مش عم يحرق شي.","","5a","The *Martyr* | isn't dying, | and the *Heretic* | isn't burning anything."),
("اطّلع عالرقمين تبعك، وشوف إذا بتعرف الجهتين.","","7","Look at | your two numbers, | and see | if you know | *both sides*."),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
