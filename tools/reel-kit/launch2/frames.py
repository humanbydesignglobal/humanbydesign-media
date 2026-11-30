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
F['7a']=bg(False,H2("خريطتك "+LTR("*free*")+".<br>وأوّل أسبوع كمان.",170,88)+phone(S+'raw-ar-6-plans.png',360,520,2))
F['8']=endslide("دوّر على",'(بالـ '+LTR('App Store')+')',"<div style='position:absolute;left:0;right:0;top:520px;text-align:center;font-family:Instrument Serif,serif;font-size:118px;color:#E2402F;white-space:nowrap'>Human by Design</div>").replace("left:120px;top:900px","left:330px;top:720px")
msg=whatsapp("العيلة 🏠","تيتا، ماما، ريم، جاد، إنت","#F3E2C7","🏠",[
    wa_bubble("أنا الـ Manifestor الحقيقي بهالبيت", False, "جاد", "#1F7A5C", "٣:٤٠ م"),
    wa_bubble("لأ حبيبي، إنت Generator وعم تكذب", False, "ريم", "#B4436C", "٣:٤١ م"),
    wa_bubble("خلص يا ولاد", False, "ماما", "#6B4FA0", "٣:٤١ م"),
    wa_bubble("أنا الخمسة سوا 🙂", False, "تيتا", "#C0392B", "٣:٤٢ م", react="😂"),
],820)
F['9']=bg(False,H2("بعد أوّل<br>*غدا عيلة*…",150,104)+f"<div style='position:absolute;left:150px;top:480px;transform:rotate(-1.5deg) scale(.82);transform-origin:0 0'>{msg}</div>"+n2("(تيتا ربحت)","left:640px;top:1222px;width:340px",54))
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
