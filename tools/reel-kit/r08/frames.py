exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"كل يوم<br>شخص {UL('مختلف')}؟"
F['1a']=card(hd,"(يمكن مش إنت المشكلة)",size=130).replace("font-size:58px;color","font-size:50px;color")
F['cover']=card(hd,"(يمكن مش إنت المشكلة)",top=500,seal=False,size=130).replace("font-size:58px;color","font-size:50px;color")
F['2a']=bg(False,H2("التسع مراكز<br>*أبيض*.",200,110)+sub("الـ Reflector. كلّن.",False,470)+chartbox({},420,540)+n2("(ولا واحد ملوّن)","left:690px;top:880px;width:380px",54))
F['2b']=bg(False,big("<span dir='ltr' style='unicode-bidi:isolate'>1%</span>",480,RED,300,"Instrument Serif,serif")+sub("حوالي واحد بالمية من الناس.",False,860).replace("text-align:right","text-align:center")+n2("(نادر)","left:420px;top:1000px;width:240px",64))
F['3a']=bg(False,H2(LTR("*resistant* and sampling"),260,96)+sub("الـ aura تبعو.",False,420)+n2("(بيدوق كل شي)","left:340px;top:700px;width:400px",64))
F['3b']=bg(False,H2("بيدوق،<br>*وما بيلزق*.",300,130)+n2("(طاقة كل شخص<br>وكل مكان)","left:340px;top:760px;width:400px",60))
mir=f"<svg width='520' height='720' viewBox='0 0 520 720' style='position:absolute;left:280px;top:540px'><ellipse cx='260' cy='330' rx='200' ry='290' fill='#efe9e1' stroke='{INK}' stroke-width='8'/><ellipse cx='260' cy='330' rx='170' ry='260' fill='none' stroke='{INK}' stroke-width='2' opacity='.4'/><path d='M180 200 L240 140 M200 280 L300 180' stroke='#fff' stroke-width='14' stroke-linecap='round'/><rect x='240' y='620' width='40' height='90' fill='{INK}'/></svg>"
F['4a']=bg(False,H2("هوّي *المراية*.",250,120)+mir)
F['4b']=bg(False,big("أنا بالمطرح<br><span style='color:"+RED+"'>الصح</span>؟",400,INK,120)+big("مع الناس<br><span style='color:"+RED+"'>الصح</span>؟",780,INK,120))
moon=lambda x,y,r,ph: f"<svg style='position:absolute;left:{x-r}px;top:{y-r}px' width='{2*r}' height='{2*r}'><circle cx='{r}' cy='{r}' r='{r-3}' fill='#fffdf9' stroke='{INK}' stroke-width='4'/><path d='M{r} 3 A{r-3} {r-3} 0 0 {1 if ph>0 else 0} {r} {2*r-3} A{abs(ph)*(r-3)} {r-3} 0 0 {0 if ph>0 else 1} {r} 3' fill='{INK}'/></svg>"
F['5a']=bg(False,H2("الثابت عندو<br>= *القمر*.",250,110)+moon(540,860,190,0.001))
ph=[0.99,0.5,0.001,-0.5,-0.99]
F['5b']=bg(False,H2(f"دورة قمر كاملة.",250,110)+"".join(moon(140+200*i,720,80,p) for i,p in enumerate(ph))+big("<span dir='ltr' style='unicode-bidi:isolate'>~28</span> يوم",900,RED,110)+sub("للقرارات الكبيرة.",False,1050).replace("text-align:right","text-align:center"))
F['6a']=bg(False,H2("مش *تردّد*.",300,140)+n2("(هيدا تصميمو)","left:360px;top:620px;width:360px",66))
F['6b']=bg(False,big("مستعجل؟ <span dir='ltr' style='unicode-bidi:isolate;color:"+RED+"'>disappointment</span>",470,INK,84)+big("عطى حالو وقت؟ <span dir='ltr' style='unicode-bidi:isolate;color:"+RED+"'>surprise</span>",760,INK,84))
w=whatsapp("الشلّة 💅","ريم، جاد، نور، إنت","#E7DCF5","💅",[
    wa_bubble("يلا قرّري هلّق!! 😤", False, "ريم", "#7B1FA2", "٨:٠٢ م"),
    wa_bubble("بدّنا جواب الليلة ✋", False, "جاد", "#2E7D32", "٨:٠٢ م"),
    wa_bubble("بخبّركن… بعد شهر 🌙", True, time="٨:٠٤ م", react="😂"),
],660)
F['6c']=wa_slide("",w,"(ما تضغط عليه)","left:330px;top:1100px",320,sc=.88)
F['7']=endslide("عطيه *شهر*.","(وقهوة)")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
