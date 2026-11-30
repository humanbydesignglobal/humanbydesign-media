exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"«أكيد، {UL('بقدر')}»<br>قبل ما تفكّر؟"
F['1a']=card(hd,"(هيدي إلك)",size=118)
F['cover']=card(hd,"(هيدي إلك)",top=500,seal=False,size=118)
hx,hy=gpt(314,444,420,330,520)
F['2a']=bg(False,H2(f"الـ {LTR('*Heart*')}، أو الـ {LTR('Ego')}",230,100)+sub("المثلّث الصغير حدّ الماسة.",False,400)+chartbox({'heart':TAN})+n2("(هون)","left:860px;top:700px;width:200px",60)+arr(930,800,hx+18,hy-12,bend=-.3))
F['2b']=bg(False,H2("مركز *الإرادة*.",250,110)+boxes([("willpower",RED),("worth",INK),("promises",INK)],640)+n2("(والقيمة والوعود)","left:280px;top:1000px;width:520px",56))
F['3a']=bg(False,H2("ملوّن؟<br>إرادة *ثابتة*.",250,110)+chartbox({'heart':RED},360,620)+n2("(بتوعد وبتوفي)","left:690px;top:960px;width:360px",54))
F['3b']=bg(False,H2("أبيض؟<br>*طبيعي تمامًا*.",250,110)+chartbox({},360,620)+n2("(ما في إرادة ثابتة،<br>وعادي)","left:660px;top:960px;width:400px",48))
F['3c']=bg(False,H2("بتشرب إرادة الناس…<br>ولازم *تثبت*؟",280,100)+n2("(إنك بتسوى)","left:380px;top:720px;width:320px",64))
w=whatsapp("المدير 💼","آخر ظهور اليوم","#E8E1D8","💼",[
    wa_bubble("فيك تخلّصلي الـ "+LTR("deck")+" لبكرا؟", False, None, None, "٦:٤٨ م"),
    wa_bubble("أكيد! وبعملّك كمان الـ "+LTR("report")+" 💪", True, time="٦:٤٨ م"),
    wa_bubble("واو، شكرًا 😳", False, None, None, "٦:٤٩ م", react="🫠"),
],640)
F['4a']=wa_slide("",w,"(فوق طاقتك، وضعف الشغل)","left:240px;top:1070px",330,sc=.88)
F['5a']=bg(False,big("عم حاول<br>أثبت <span style='color:"+RED+"'>قيمتي</span>؟",520,INK,130))
F['5b']=bg(False,H2("قيمتك<br>*مش للمفاوضة*.",300,120)+n2("(ما عندك شي تثبتو)","left:300px;top:760px;width:480px",62))
F['6a']=bg(False,H2("الـ "+LTR("Heart")+" الأبيض<br>*حكيم*.",280,110)+n2("(بيعرف مين قيمتو حقيقية،<br>وما بينخدع بالتباهي)","left:200px;top:740px;width:680px",54))
F['7']=endslide("«خلّيني *شوف*».","(وعالـ "+LTR("weekend")+"؟ مرّتين)")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
