exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"الرقمين<br>حدّ {UL('نوعك')}."
F['1a']=card(hd,"(متل "+LTR("2/4")+")",size=136)
F['cover']=card(hd,"(متل "+LTR("2/4")+")",top=500,seal=False,size=136)
CT2=640
F['2a']=bg(False,H2("الأوّل = شمس *الأسود*",230,92)+sub("الـ Personality: الجهة يلي بتعرفها عن حالك.",False,380)+chart('black',False,CT2)+n2("(الـ 2 تبعي)","left:700px;top:440px;width:340px",50).replace("top:440px","top:470px")+arr(860,530,990,CT2+30,bend=-.3)+caption("CICI'S CHART  ·  PROJECTOR  ·  2/4",1300))
F['2b']=bg(False,H2("التاني = شمس *الأحمر*",230,92)+sub("الـ Design: الجهة يلي الناس بيشوفوها فيك.",False,380)+chart('red',False,CT2)+n2("(الـ 4 تبعي)","left:40px;top:470px;width:340px",50)+arr(220,530,110,CT2+30,bend=.3)+caption("CICI'S CHART  ·  PROJECTOR  ·  2/4",1300))
F['3a']=bg(False,big("<span dir='ltr' style='unicode-bidi:isolate'>6 lines</span>",500,RED,200,"Instrument Serif,serif")+sub("وكل وحدة طريقة لتتعلّم وتلاقي الناس.",False,820).replace("text-align:right","text-align:center"))
L=[("1","الباحث","بدّو يفهم الأساس"),("2","الموهبة الطبيعية","وقت لحالو، والناس بيندهولو"),("3","بالتجربة","كل غلطة اكتشاف"),("4","الواصل","فرصو من شبكتو"),("5","حلّال المشاكل","آمال كبيرة عليه"),("6","المثال","على مراحل، لحتى يصير قدوة")]
def lines(k):
    rows=""
    for i,(n,a,b) in enumerate(L):
        on=i==k; c=RED if on else INK; op=1 if on else .28
        rows+=f"<div style='display:flex;flex-direction:row-reverse;align-items:center;gap:30px;opacity:{op if on else .35}'><div style='width:120px;height:120px;border-radius:50%;border:5px solid {c};display:grid;place-items:center;font-family:Instrument Serif,serif;font-size:76px;color:{c}'>{n}</div><div style='direction:rtl;text-align:right'><div style='font-family:Amiri,serif;font-size:72px;color:{c};line-height:1.1'>{a}</div><div style=\"font-family:'IBM Plex Sans Arabic';font-weight:300;font-size:40px;color:{INK}\">{b}</div></div></div>"
    return bg(False,f"<div style='position:absolute;right:110px;top:170px;display:flex;flex-direction:column;gap:30px;align-items:flex-end'>{rows}</div>")
for k in range(6): F[f'4{"abcdef"[k]}']=lines(k)
F['5a']=bg(False,H2("الأسامي *الرسمية*؟",250,110)+boxes([("Martyr",INK),("Heretic",RED)],600)+n2("(الـ "+LTR("Martyr")+" مش عم يموت،<br>والـ "+LTR("Heretic")+" مش عم يحرق شي)","left:170px;top:860px;width:740px",54))
F['7']=endslide("بتعرف<br>*الجهتين*؟","(اطّلع عالرقمين تبعك)").replace("left:120px;top:900px","left:120px;top:1000px")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
