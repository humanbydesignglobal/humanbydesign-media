exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"بتشتغل لحتى<br>{UL('تنهار')}؟"
F['1a']=card(hd,"(اسمع هيدا)",size=130)
F['cover']=card(hd,"(اسمع هيدا)",top=500,seal=False,size=130)
sx,sy=gpt(200,560,420,330,520)
F['2a']=bg(False,H2(f"الـ {LTR('*Sacral*')}",230,110)+sub("المربّع التحت بالنص. بطارية الشغل.",False,400)+chartbox({'sacral':TAN})+n2("(البطارية)","left:30px;top:800px;width:280px",58)+arr(180,900,sx-45,sy,bend=.3))
F['2b']=bg(False,H2("أبيض؟<br>ما في *بطارية ثابتة*.",250,100)+chartbox({},360,620)+n2("(طول النهار)","left:690px;top:960px;width:340px",56))
F['2c']=bg(False,H2("وهيدا عند…",250,110)+boxes([("Manifestors",INK),("Projectors",RED),("Reflectors",INK)],620)+n2("(كلّن)","left:440px;top:1000px;width:200px",64))
F['3a']=bg(False,H2("بيشرب،<br>*وبيكبّر*.",300,130)+n2("(طاقة الـ "+LTR("Sacral")+" الملوّن حواليك)","left:200px;top:760px;width:680px",54))
def batt(pct, col, top=620):
    w=int(560*pct)
    return f"<div style='position:absolute;left:220px;top:{top}px;width:620px;height:300px;border:10px solid {INK};border-radius:40px;padding:20px'><div style='width:{w}px;height:100%;background:{col};border-radius:20px'></div></div><div style='position:absolute;left:850px;top:{top+100}px;width:30px;height:100px;background:{INK};border-radius:0 12px 12px 0'></div>"
F['3b']=bg(False,H2("بالشغل؟<br>*للأبد*.",250,120)+batt(1,RED)+n2("(مع ناس عندن طاقة)","left:260px;top:1010px;width:560px",56))
F['3c']=bg(False,H2("طاقة *مستعارة*.",250,120)+batt(.06,RED)+n2("(وبالبيت، بتنطفي)","left:280px;top:1010px;width:520px",56))
F['4a']=bg(False,big("بعرف إيمتى<br><span style='color:"+RED+"'>بيكفّي</span>؟",520,INK,140))
F['4b']=bg(False,H2("ارتاح *قبل*<br>ما تتعب.",300,130)+n2("(مش بعد)","left:360px;top:760px;width:360px",66))
F['4c']=bg(False,H2("فوت عالتخت<br>*قبل* النوم.",300,120)+n2("(لتفرّغ الطاقة يلي مش إلك)","left:200px;top:760px;width:680px",56))
F['5a']=bg(False,H2("مش *كسل*.",300,140)+sub("تصميم مبني للشغل بموجات، مش من تسعة لخمسة.",False,520)+n2("(موجات)","left:420px;top:740px;width:240px",66))
F['5b']=bg(False,big("<span style='font-family:\"Noto Color Emoji\"'>☕☕☕</span>",560,INK,170,"Noto Color Emoji")+n2("(التالتة ما بتحسب بطارية)","left:220px;top:880px;width:640px",58))
F['7']=endslide("طاقتي،<br>ولا *طاقة الغرفة*؟","(اسأل حالك)").replace("left:120px;top:900px","left:120px;top:1000px")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
