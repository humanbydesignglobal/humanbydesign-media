import sys
exec(open('lib.py').read())
LTR=lambda t:f"<span dir='ltr' style='unicode-bidi:isolate'>{t}</span>"
def H2(t, top=250, size=100, dark=False):
    t=re.sub(r"\*(.+?)\*",lambda m:f"<span style='color:{RDK if dark else RED}'>{m.group(1)}</span>",t)
    return f"<div class='h' style='top:{top}px;font-size:{size}px;color:{CREAM if dark else INK}'>{t}</div>"
def big(t, top, col=INK, size=260, font="Amiri,serif"):
    return f"<div style='position:absolute;left:0;right:0;top:{top}px;text-align:center;font-family:{font};font-size:{size}px;line-height:1;color:{col};direction:rtl'>{t}</div>"
CW=420; CL=(1080-CW)/2; CT=520
SAC={'sacral':'#D9C6AE'}
F={}
head=f"في سبب إنك<br>بتقول {UL('«إيه»')}<br>قبل ما تفكّر."
F['1a']=card(head,"(بطنك أسرع منك)",size=112)
F['cover']=card(head,"(بطنك أسرع منك)",top=500,seal=False,size=112)
sx,sy=gpt(200,560,CW,CL,CT)
F['2a']=bg(False,H2(f"الـ {LTR('Sacral')}<br>*ملوّن*.",200,100)+sub("عند الـ "+LTR("Generator")+" والـ "+LTR("Manifesting Generator"),False,470)+f"<div style='position:absolute;top:{CT}px;left:{CL}px'>{gen_chart(CW,SAC)}</div>"+n2("(المربّع التحت<br>بالنص)","left:30px;top:1020px;width:300px",50)+arr(200,1000,sx-40,sy,bend=-.3))
F['2b']=bg(False,H2(f"أقوى {LTR('*motor*')}<br>بجسمك.",200,100)+f"<div style='position:absolute;top:{CT}px;left:{CL}px'>{gen_chart(CW,{'sacral':RED})}</div>"+n2("(طاقة الشغل<br>والحياة)","left:770px;top:980px;width:290px",50)+arr(880,960,sx+45,sy,bend=.3))
F['3a']=bg(False,H2("ما بيحكي بالكلمات.<br>بيحكي *بأصوات*.",250,100)+big("«آها»",640,INK,220)+big("«أأ»",940,RED,220)+n2("(لغة البطن)","left:380px;top:1200px;width:320px",56))
F['3b']=bg(False,H2("«آها» = *إيه*",250,120)+sub("عندي طاقة لهيدا.",False,450)+big("آها",680,INK,300)+n2("(البطن قال كلمتو)","left:300px;top:1130px;width:480px",56))
F['3c']=bg(False,H2("«أأ» = *لأ*",250,120)+sub("حتى لو راسك عم يقلّك «بس لازم».",False,450)+big("أأ",680,RED,300)+n2("(الراس مش موافق، عادي)","left:240px;top:1130px;width:600px",52))
F['4a']=bg(False,H2(f"{LTR('*wait to respond*')}",250,104)+sub("الـ strategy تبعك.",False,420)+f"<div style='position:absolute;left:0;right:0;top:640px;display:flex;justify-content:center;gap:60px;align-items:center;font-family:Inter;font-size:44px;color:{INK}'><div style='border:3px solid {INK};border-radius:20px;padding:26px 34px'>life brings</div><div style='font-size:70px;color:{RED}'>→</div><div style='border:3px solid {RED};border-radius:20px;padding:26px 34px;color:{RED}'>you respond</div></div>"+n2("(مش عالكنباية)","left:340px;top:1000px;width:400px",58))
msg=whatsapp("ريم 🌊","آخر ظهور اليوم","#D6E9F2","🌊",[
    wa_bubble("في محل فاضي بالرحلة الشهر الجاي. بدّك تجي؟", False, None, None, "٦:١٤ م"),
    wa_bubble("آها!! 🙌", True, time="٦:١٤ م", react="🔥"),
],600)
F['4b']=wa_slide("",msg,"(الحياة بعتت، البطن جاوب)","left:180px;top:1000px",330,sc=.95)
F['5a']=bg(False,H2(f"من راسك؟<br>{LTR('*frustration*')}",250,104)+f"<div style='position:absolute;top:560px;left:{(1080-280)/2}px'>{gen_chart(280,{'head':RED,'ajna':RED})}</div>"+n2("(عالق بشي ما بتحبّو)","left:220px;top:1150px;width:640px",54))
F['5b']=bg(False,H2(f"من بطنك؟<br>{LTR('*satisfaction*')}",250,104)+f"<div style='position:absolute;top:560px;left:{(1080-280)/2}px'>{gen_chart(280,{'sacral':RED})}</div>"+n2("(التعب الحلو آخر النهار)","left:200px;top:1150px;width:680px",54))
q=whatsapp("ماما ❤️","آخر ظهور اليوم","#F6D5DC","❤️",[
    wa_bubble("بدّك تتغدّى عنّا الأحد؟", False, None, None, "١:٠٢ م"),
    wa_bubble("آها", True, time="١:٠٢ م"),
    wa_bubble("وبدّك تجيب خالتك معك؟", False, None, None, "١:٠٣ م"),
    wa_bubble("أأ 😅", True, time="١:٠٣ م", react="😂"),
],700)
F['6a']=wa_slide("",q,"(أسئلة إيه أو لأ، بتشتغل)","left:180px;top:1090px",300,sc=.92)
F['7']=bg(True,H2("«آها» وحدة<br>*صادقة*.",330,130,True)+note("(أصدق من أي "+LTR("pros and cons list")+")",True,"left:120px;top:900px")+"<div style='position:absolute;top:150px;left:0;right:0;text-align:center;font-family:Inter;font-size:30px;letter-spacing:.12em;color:#a99d93'>humanbydesign.global</div>")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
