import json
END=58.91
C=[
("في إحساس صغير بيقلّك إنك طلعت عن تصميمك.","","1a","There's a small feeling | that tells you | you've *drifted* | from your design."),
("وفي إحساس تاني بيقلّك إنك عالطريق الصح.","","1a","And another | that tells you | you're *on track*."),
("بالـ Human Design، كل type إلو الاتنين.","","2a","In Human Design, | every type | has *both*."),
("الـ Manifestor: لما بيمشي صح، peace. لما لأ، anger.","","3a","Manifestor: | on track, *peace*. | Off track, anger."),
("الـ Generator: لما بيمشي صح، satisfaction. لما لأ، frustration.","","3b","Generator: | on track, *satisfaction*. | Off track, frustration."),
("الـ Manifesting Generator: satisfaction، وبعض المعلّمين بيزيدو peace. ولما لأ، frustration و anger.","","3c","Manifesting Generator: | *satisfaction*, | some teachers | add peace. | Off track, | frustration and anger."),
("الـ Projector: لما بيمشي صح، success. لما لأ، bitterness.","","3d","Projector: | on track, *success*. | Off track, bitterness."),
("الـ Reflector: لما بيمشي صح، surprise. لما لأ، disappointment.","","3e","Reflector: | on track, *surprise*. | Off track, disappointment."),
("الإحساس الصعب اسمو الـ not-self.","","4a","The hard feeling | is called | the *not-self*."),
("مش عيب فيك، ومش personality.","","4a","It's not | a flaw in you, | and it's not | your *personality*."),
("هوّي متل ضو الـ check engine بالسيارة: ما بيقلّك إنك خربان، بيقلّك ارجع شوف.","","4b","It's like | the *check engine* light: | it doesn't say | you're broken, | it says | go back and look."),
("والإحساس الحلو اسمو الـ signature، الـ green light تبعك.","","5a","The good feeling | is your *signature*, | your green light."),
("فالمرّة الجاية يلي بيضوي الضو، ما تلوم حالك.","","7","So next time | the light comes on, | *don't blame* yourself."),
("اسأل: وين طلعت عن تصميمي؟","","7","Ask: | where did I | *drift* | from my design?"),
]
CH=[c[3] for c in C]
C=[(a,b,f) for a,b,f,_ in C]
wc=lambda s:len(s.split())
