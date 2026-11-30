exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"خريطتك،<br>{UL('كل يوم')}."
F['1a']=card(hd,"(مش بس مرّة)",size=136)
F['cover']=card(hd,"(مش بس مرّة)",top=500,seal=False,size=136)
F['2a']=bg(False,H2("مش معلومة<br>*بتحفظها*.",260,120)+sub("شي بتلاحظو بالشغلات الصغيرة.",False,560)+n2("(مش امتحان)","left:360px;top:780px;width:360px",62))
def tslide(t, line, fill, note_txt, nx=640, size=104):
    return bg(False,H2(LTR(f"*{t}*"),220,size)+sub(line,False,400)+chartbox(fill,340,560)+n2(note_txt,"left:740px;top:820px;width:320px",50))
F['3a']=tslide("Generator","اسمع بطنك قبل راسك.",{'sacral':RED},"(الـ Sacral<br>عم يجاوب)")
F['3b']=tslide("Manifesting Generator","جاوب ببطنك، وبعدين خبّر.",{'sacral':RED,'throat':RED},"(وبعدين اقفز)",size=78)
F['3c']=tslide("Projector","لاحظ مين عم يشوفك ويطلب رأيك.",{'g':RED,'throat':RED},"(النصيحة<br>لما تنطلب)")
F['3d']=tslide("Manifestor","خبّر قبل ما تبلّش.",{'throat':RED,'heart':RED},"(الطريق بيخفّ)")
F['3e']=tslide("Reflector","عطي القرارات الكبيرة وقتها.",{},"(تقريبًا شهر)")
F['4a']=bg(False,H2("لحظة وحدة<br>*بالنهار*.",300,130)+sub("بتكفي.",False,640)+n2("(وعن جد بتكفي)","left:340px;top:820px;width:400px",62))
F['7']=endslide("بطّلت تعيش<br>متل *حدا تاني*.","(وهيك بتصير طبيعية)")
render(F, sys.argv[1:] or None)
