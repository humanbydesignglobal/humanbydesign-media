exec(open('/home/claude/rk/head.py').read())
def phone(img, w=380, top=470, rot=0, dark=False):
    h=int(w*2796/1290); b=12
    sh="0 40px 80px rgba(0,0,0,.5)" if dark else "0 34px 70px rgba(60,35,20,.28)"
    return (f"<div style='position:absolute;left:{(1080-w)/2-b}px;top:{top}px;width:{w+2*b}px;height:{h+2*b}px;border-radius:{int(w*.15)}px;background:#14100d;padding:{b}px;transform:rotate({rot}deg);box-shadow:{sh}'>"
            f"<img src='file://{img}' style='width:{w}px;height:{h}px;object-fit:cover;object-position:top;border-radius:{int(w*.13)}px;display:block'></div>")
S='/home/claude/shots/'
F={}
hd=f"صار عنّا<br>{UL(LTR('app'))}."
F['1a']=card(hd,"(أخيرًا)",size=150)
F['cover']=card(hd,"(أخيرًا)",top=500,seal=False,size=150)
F['1b']=dark_bg(H2(LTR("Human by Design")+"<br>عالـ "+LTR("*iPhone*"),220,96,True)+phone(S+'raw-ar-1-welcome.png',360,520,-3,True))
F['2a']=bg(False,H2("خريطتك،<br>*مقروءة إلك*.",170,100)+phone(S+'raw-ar-3-chart.png',360,520,2)+n2("(بلا تعقيد)","left:760px;top:760px;width:300px",54))
F['2b']=bg(False,H2(LTR("type · strategy · authority")+"<br>*وكل شي*.",170,72)+phone(S+'raw-ar-4-reading.png',360,500,-2)+n2("(مشروح بكلام بسيط)","left:30px;top:760px;width:300px",48))
F['3a']=bg(False,H2("كل صبح،<br>*شي لإلك*.",170,100)+phone(S+'raw-ar-2-today.png',360,520,2)+n2("(تمرين + سؤال)","left:760px;top:760px;width:300px",52))
F['4a']=bg(False,H2("يلي *بتحبّن*،<br>وكيف بتتلاقو.",170,96)+phone(S+'raw-ar-5-people.png',360,520,-2)+n2("(حتى إمك)","left:40px;top:760px;width:280px",54))
F['5a']=bg(False,H2("اسأل عن<br>*تصميمك*.",170,100)+phone('/home/claude/askdemo/ar-1-answer.png',360,520,2)+n2("(جواب لخريطتك بالزبط)","left:760px;top:740px;width:300px",46))
F['6a']=bg(False,H2("تعلّم<br>*من الصفر*.",170,100)+phone(S+'raw-ar-6-learn.png',360,520,-2)+n2("(من أوّل سؤال)","left:40px;top:760px;width:280px",52))
F['7a']=bg(False,H2("خريطتك *ببلاش*.<br>وأوّل أسبوع علينا.",170,88)+phone(S+'raw-ar-6-plans.png',360,520,2))
F['8']=endslide("دوّر على",'(بالـ '+LTR('App Store')+')',"<div style='position:absolute;left:0;right:0;top:520px;text-align:center;font-family:Instrument Serif,serif;font-size:118px;color:#E2402F;white-space:nowrap'>Human by Design</div>").replace("left:120px;top:900px","left:330px;top:720px")
F['9']=bg(False,H2('«ليش إنت *هيك*؟»',300,110)+"<div style='position:absolute;left:0;right:0;top:620px;text-align:center;font-family:Amiri,serif;font-size:96px;line-height:1.3;color:#1A1410;direction:rtl'>مش أنا، <span dir='ltr' style='unicode-bidi:isolate;color:#B8231B;font-style:italic'>bestie</span>.<br>هيدا <span style='color:#B8231B'>تصميمي</span>.</div>"+n2('(قولها بثقة)','left:330px;top:1000px;width:420px',62)+"<div style='position:absolute;top:150px;left:0;right:0;text-align:center;font-family:Inter;font-size:30px;letter-spacing:.12em;color:#8a7f76'>humanbydesign.global</div>")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
