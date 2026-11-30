exec(open('/home/claude/rk/head.py').read())
import math
F={}
hd=f"ما تبعت الـ<br>{LTR('voice note')}<br>وإنت {UL('معصّب')}."
F['1a']=card(hd,"(ثق فيّي)",size=100)
F['cover']=card(hd,"(ثق فيّي)",top=500,seal=False,size=100)
sx,sy=gpt(340,550,420,330,520)
F['2a']=bg(False,H2(f"الـ {LTR('*Solar Plexus*')}<br>ملوّن؟",200,100)+sub("المثلّث عاليمين. الـ authority تبعك emotional.",False,460)+chartbox({'solar':TAN})+n2("(هون)","left:860px;top:820px;width:200px",60)+arr(930,920,sx+20,sy-20,bend=-.3))
def wave(top, amp=150, calm=False, dots=False, col=INK):
    pts=[]
    for i in range(0,901,10):
        a=amp*(1-i/900*0.95) if calm else amp
        pts.append(f"{90+i},{top+150-a*math.sin(i/900*4*math.pi)}")
    s=f"<svg width='1080' height='{top+320}' style='position:absolute;left:0;top:0'><polyline points='{' '.join(pts)}' fill='none' stroke='{col}' stroke-width='8' stroke-linecap='round'/>"
    if dots: s+=f"<circle cx='{90+225/1}' cy='{top+150-amp}' r='22' fill='{RED}'/><circle cx='{90+675}' cy='{top+150+amp}' r='22' fill='{RED}'/>"
    return s+"</svg>"
F['2b']=bg(False,H2("مشاعرك *موجة*.",250,110)+wave(600)+sub("فوق، تحت، ورجعة.",False,1000))
F['3a']=bg(False,H2("مش *مشكلة*.",300,130)+n2("(هيدي طريقك<br>للوضوح)","left:340px;top:640px;width:400px",64))
F['3b']=bg(False,H2("بعزّ الموجة؟<br>ما في *حقيقة كاملة*.",250,100)+wave(640,dots=True))
w=whatsapp("الشلّة 💅","ريم، جاد، نور، إنت","#E7DCF5","💅",[
    wa_bubble("مين بدّو يسافر معي عاليابان الشهر الجاي؟! 🇯🇵", False, "نور", "#C2185B", "٩:١٢ م"),
    wa_bubble("أناااا 😍✈️ أكيد!!", True, time="٩:١٢ م", react="👀"),
],620)
F['3c']=wa_slide("",w,"(بأعلى الموجة)","left:330px;top:1060px",330,sc=.88)
w2=whatsapp("جاد 🫡","آخر ظهور اليوم","#E3EFD9","🫡",[
    wa_bubble("خلص. استقلت. 😤", True, time="٢:٠٤ ص"),
    wa_bubble("استنّى… شو صار؟ 😬", False, None, None, "٢:٠٥ ص", react="😬"),
],600)
F['3d']=wa_slide("",w2,"(بأسفل الموجة)","left:330px;top:1040px",330,sc=.88)
F['4a']=bg(False,H2("نام *عليها*.",300,140)+sub("ما في قرارات كبيرة بعزّ الموجة.",False,520)+n2("(القاعدة)","left:400px;top:720px;width:280px",64))
F['4b']=bg(False,H2("لما تهدا *الموجة*.",250,104)+wave(600,calm=True)+sub("الحقيقة هيي يلي بتضلّ ثابتة.",False,1000))
F['4c']=bg(False,big("«برجعلك»",520,INK,170)+n2("(جواب كامل،<br>مش تهرّب)","left:340px;top:850px;width:400px",62))
F['5a']=bg(False,H2("أبيض؟<br>بتشرب *موجات غيرك*.",250,100)+chartbox({},360,620)+n2("(وبتحسّها أقوى<br>منّن)","left:680px;top:980px;width:380px",50))
F['5b']=bg(False,big("هالمشاعر إلي،",440,INK,110)+big("ولا عم بحملها<br><span style='color:"+RED+"'>عن حدا</span>؟",660,INK,110))
vn=f"<div style='position:absolute;left:190px;right:190px;top:640px;background:#D9FDD3;border-radius:28px;padding:30px 36px;display:flex;align-items:center;gap:24px;direction:ltr'><div style='width:64px;height:64px;border-radius:50%;background:#1C1511;display:grid;place-items:center;color:#fff;font-size:30px'>▶</div><svg width='420' height='60'>"+"".join(f"<rect x='{i*14}' y='{30-h}' width='8' height='{2*h}' rx='4' fill='#1C1511' opacity='.7'/>" for i,h in enumerate([6,14,22,10,26,18,8,24,28,12,20,6,16,26,10,22,14,8,18,24,12,28,16,6,20,10,14,8,18,6]))+"</svg><div style='font-family:Inter;font-size:30px;color:#1C1511'>4:37</div></div>"
F['7']=endslide("*استنّى* للصبح.","(الساعة تنين بالليل؟ لأ)",vn)
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
