exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"تلات مشاريع،<br>خمس {LTR('hobbies')}،<br>وعم تبلّش {UL('السادس')}؟"
F['1a']=card(hd,"(هيدي إلك)",size=92)
F['cover']=card(hd,"(هيدي إلك)",top=500,seal=False,size=92)
F['2a']=bg(False,H2(LTR("Manifesting *Generator*"),230,92)+sub("الـ Sacral ملوّن، وmotor واصل عالـ Throat.",False,390)+chartbox({'sacral':TAN,'throat':TAN},400,540)+n2("(تنين بواحد)","left:700px;top:880px;width:340px",56))
F['2b']=bg(False,H2("طاقة *وسرعة*.",250,110)+boxes([("steady energy",INK),("+",RED),("speed",INK)],640)+n2("(للشغل يلي بيحبّو)","left:280px;top:1000px;width:520px",56))
steps=f"<svg width='900' height='420' viewBox='0 0 900 420' style='position:absolute;left:90px;top:620px'>"+"".join(f"<circle cx='{120+220*i}' cy='250' r='54' fill='{'#fffdf9' if i not in (0,3) else (RED if i==3 else INK)}' stroke='{INK}' stroke-width='5'/><text x='{120+220*i}' y='268' text-anchor='middle' font-family='Inter' font-size='48' fill='{'#fffdf9' if i in (0,3) else INK}'>{i+1}</text>" for i in range(4))+f"<path d='M120 190 C 300 20, 600 20, 780 190' stroke='{RED}' stroke-width='6' fill='none'/><path d='M760 170 L782 192 L752 198' stroke='{RED}' stroke-width='6' fill='none'/><path d='M780 310 C 640 410, 420 410, 340 312' stroke='{INK}' stroke-width='5' fill='none' stroke-dasharray='12 10'/><path d='M352 334 L338 308 L366 306' stroke='{INK}' stroke-width='5' fill='none'/></svg>"
F['3a']=bg(False,H2("بينطّ *خطوات*.",250,110)+sub("بيوصل للآخر بسرعة، وبعدين بيرجع يصلّح.",False,420)+steps)
F['3b']=bg(False,H2("مش *فوضى*.",300,130)+n2("(هيك بيتعلّم،<br>وأكتر من شغف عادي)","left:280px;top:620px;width:520px",60))
F['4a']=bg(False,H2(LTR("*respond*, then inform"),260,96)+sub("الـ strategy تبعو.",False,420)+boxes([("respond",RED),("→",INK),("inform",INK)],640)+n2("(البطن أوّل، الخبر تاني)","left:240px;top:960px;width:600px",56))
w=whatsapp("الشلّة 💅","ريم، جاد، نور، إنت","#E7DCF5","💅",[
    wa_bubble("بدّك نفتح بودكاست سوا؟ 🎙️", False, "نور", "#C2185B", "٥:٢٠ م"),
    wa_bubble("آها!! 🙌", True, time="٥:٢٠ م"),
    wa_bubble("بخبّركن: بلّشت أسجّل من هلّق 🚀", True, time="٥:٢١ م", first=False, react="😂"),
],660)
F['4b']=wa_slide("",w,"(جاوب، وخبّر)","left:350px;top:1100px",320,sc=.86)
F['5a']=bg(False,big("ما جاوب؟ <span dir='ltr' style='unicode-bidi:isolate;color:"+RED+"'>frustration</span>",470,INK,96)+big("ما خبّر؟ <span dir='ltr' style='unicode-bidi:isolate;color:"+RED+"'>anger</span>",760,INK,96))
F['5b']=bg(False,big("ماشي صح؟",400,INK,110)+big("<span dir='ltr' style='unicode-bidi:isolate;color:"+RED+"'>satisfaction</span>",620,INK,110)+n2("(وبعض المعلّمين بيزيدو "+LTR("peace")+")","left:200px;top:880px;width:680px",54))
F['6a']=bg(False,H2("اسأل *بطنك* أوّل.",250,110)+chartbox({'sacral':RED},360,520)+n2("(قبل ما تقفز)","left:680px;top:820px;width:360px",58))
tabs="".join(f"<div style='width:52px;height:40px;border:3px solid {CREAM};border-bottom:0;border-radius:10px 10px 0 0;opacity:{1 if i<16 else 1};background:{RDK if i==16 else 'transparent'}'></div>" for i in range(17))
F['7']=endslide(f"17 {LTR('*tab*')}؟ عادي.","(بس خبّر حدا)",f"<div style='position:absolute;top:640px;left:60px;right:60px;display:flex;gap:4px;justify-content:center'>{tabs}</div>")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
