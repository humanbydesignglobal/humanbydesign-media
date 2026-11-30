import sys
exec(open('lib.py').read())
LTR=lambda t:f"<span dir='ltr' style='unicode-bidi:isolate'>{t}</span>"
def H2(t, top=250, size=100, dark=False):
    t=re.sub(r"\*(.+?)\*",lambda m:f"<span style='color:{RDK if dark else RED}'>{m.group(1)}</span>",t)
    return f"<div class='h' style='top:{top}px;font-size:{size}px;color:{CREAM if dark else INK}'>{t}</div>"
def chan(left, right, top=620, labels=True, spark=False, q=False, lcol=None, rcol=None):
    # two centres joined by one channel; left half / right half: 'ink','red','none'
    lc={'ink':INK,'red':RED}.get(left); rc={'ink':INK,'red':RED}.get(right)
    s=f"<svg width='1000' height='520' viewBox='0 0 1000 520' style='position:absolute;left:40px;top:{top}px;overflow:visible'>"
    s+=f"<path d='M250 260 L750 260' stroke='{INK}' stroke-opacity='.38' stroke-width='38' fill='none'/><path d='M250 260 L750 260' stroke='#fffdf9' stroke-width='26' fill='none'/>"
    if lc: s+=f"<line x1='250' y1='260' x2='500' y2='260' stroke='{lc}' stroke-width='26'/>"
    if rc: s+=f"<line x1='500' y1='260' x2='750' y2='260' stroke='{rc}' stroke-width='26'/>"
    if q: s+=f"<text x='625' y='215' text-anchor='middle' font-family='Instrument Serif' font-size='120' fill='{RED}'>?</text>"
    if spark:
        for dx,dy,l in ((0,-70,40),(0,70,40),(-50,-50,30),(50,-50,30),(-50,50,30),(50,50,30)):
            import math; n=math.hypot(dx,dy)
            s+=f"<line x1='{500+dx*.6}' y1='{260+dy*.6}' x2='{500+dx*.6+dx/n*l}' y2='{260+dy*.6+dy/n*l}' stroke='{RED}' stroke-width='7' stroke-linecap='round'/>"
    s+=f"<polygon points='60,140 60,380 230,260' fill='#fffdf9' stroke='{INK}' stroke-width='5' stroke-linejoin='round'/>"
    s+=f"<rect x='770' y='160' width='200' height='200' rx='14' fill='#fffdf9' stroke='{INK}' stroke-width='5'/>"
    for x in (262,738): s+=f"<circle cx='{x}' cy='260' r='22' fill='#fffdf9' stroke='{INK}' stroke-width='5'/>"
    s+="</svg>"
    if labels:
        s+=f"<div class='lab' style='position:absolute;top:{top+400}px;left:200px;color:{lcol or INK};font-family:Inter;font-size:40px'>gate</div><div class='lab' style='position:absolute;top:{top+400}px;left:720px;color:{rcol or INK};font-family:Inter;font-size:40px'>gate</div>"
    return s
F={}
F['1a']=card(f"ليش بتنجذب<br>لنفس {UL('النوع')}؟","(حتى بعد الكارثة)",size=124)
F['cover']=card(f"ليش بتنجذب<br>لنفس {UL('النوع')}؟","(حتى بعد الكارثة)",top=500,seal=False,size=124)
CW,CT=375,545
def cpt(gx,gy):
    s=CW/380; return (1080-CW)/2+(gx-10)*s, CT+gy*s
x1,y1=cpt(214,215)   # 11-56 full
x2,y2=cpt(110,660)   # gate 58 half line toward 18
CAP=caption("CICI'S CHART  ·  PROJECTOR  ·  2/4", CT+CW*730/380+10)
CHT=f"<div style='position:absolute;top:{CT}px;left:0;right:0;display:flex;justify-content:center'>{hd_chart(CW, False)}</div>"
F['2a']=bg(False,H2("خطوط *كاملة*،<br>وخطوط *لنصّها*.",200,96)+CHT+CAP+n2("(كامل)","left:770px;top:560px;width:220px",54)+arr(860,650,x1+8,y1,bend=-.3)+n2("(نصّ خط)","left:20px;top:1080px;width:300px",54)+arr(190,1060,x2-4,y2,bend=-.35))
F['2b']=bg(False,H2(f"النصّ خطوط =<br>{LTR('*hanging gates*')}",200,100)+CHT+CAP+n2("(معلّقة)","left:40px;top:1000px;width:260px",56)+arr(190,1060,x2-4,y2,bend=-.35))
F['3a']=bg(False,H2(f"كل {LTR('channel')}<br>إلها *جهتين*.",250,100)+chan(None,None)+n2("(متل الجسر)","left:380px;top:1180px;width:340px",56))
F['3b']=bg(False,H2("الجهتين؟ *ثابتة*.",250,100)+sub("بتعيشها كل يوم.",False,420)+chan('ink','ink')+n2("(ملكك، ما حدا بياخدها)","left:240px;top:1180px;width:600px",54))
F['3c']=bg(False,H2("جهة وحدة؟<br>جسمك *بيدوّر*.",250,100)+chan('ink',None,q=True)+n2("(وضع البحث)","left:380px;top:1180px;width:340px",56))
F['4a']=bg(False,H2("وبعدين بتلتقي<br>*بحدا*…",250,100)+chan('ink','red',lcol=INK,rcol=RED)+f"<div class='lab' style='position:absolute;top:1105px;left:200px;color:{INK};font-size:42px'>إنت</div><div class='lab' style='position:absolute;top:1105px;left:740px;color:{RED};font-size:42px'>هوّي</div>"+n2("(الخط كمل)","left:380px;top:1220px;width:340px",56))
lov=whatsapp("سارة 🌷","آخر ظهور اليوم","#F6D5DC","🌷",[
    wa_bubble("تعرّفت عحدا مبارح…", False, None, None, "١٠:١٢ م"),
    wa_bubble("حاسّة إنّي صحيت 😳✨", False, None, None, "١٠:١٢ م", first=False),
    wa_bubble("خير؟ مين؟ 👀", True, time="١٠:١٣ م", react="😂"),
],660)
F['4b']=wa_slide("",lov,"(كأنو شي فيك صحي)","left:200px;top:1180px",330,sc=.95)
F['4c']=bg(False,H2(f"{LTR('*electromagnetic*')}<br>{LTR('connection')}",250,96)+chan('ink','red',labels=False,spark=True)+sub("من أقوى أسباب الانجذاب بين الناس.",False,1080)+n2("(كيمياء، بس بالخريطة)","left:240px;top:1210px;width:600px",52))
ex=whatsapp("الشلّة 💅","ريم، جاد، نور، إنت","#E7DCF5","💅",[
    wa_bubble("شفتو مين عم تحكي؟ 😳", False, "ريم", "#7B1FA2", "١١:٤٠ م"),
    wa_bubble("نفس الـ "+LTR("ex")+"، بس بإسم جديد", False, "جاد", "#2E7D32", "١١:٤١ م"),
    wa_bubble("هالمرّة غير. وعد. 🙂", True, time="١١:٤١ م", react="💀"),
],660)
F['5a']=wa_slide("",ex,"(كارثة، بس مألوفة)","left:200px;top:1060px",330,sc=.95)
F['6a']=bg(False,H2("لاقي *النصّ خطوط*.",200,100)+CHT+CAP+n2("(هون يلي<br>ناقصني)","left:30px;top:960px;width:260px",50)+arr(170,1090,x2-4,y2+6,bend=-.35))
F['7']=bg(True,H2("قرّر *بسلطتك*.",330,130,True)+f"<div style='position:absolute;top:700px;left:0;right:0;display:flex;justify-content:center'>{chan.__call__('ink','red',top=0,labels=False).replace(INK,CREAM).replace('#fffdf9',ESP).replace('position:absolute;left:40px;top:0px','position:relative')}</div>"+note("(مش بالكيمياء بس)",True,"left:300px;top:1240px")+"<div style='position:absolute;top:150px;left:0;right:0;text-align:center;font-family:Inter;font-size:30px;letter-spacing:.12em;color:#a99d93'>humanbydesign.global</div>")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
