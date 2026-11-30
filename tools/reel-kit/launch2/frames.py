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
TY=[("Manifestor","صار بالسيارة وما خبّر حدا"),("Generator","ناطر حدا يسألو"),("Manifesting Generator","رجع تلات مرّات، نسي شي"),("Projector","عم يشرح كيف لازم يتنظّم المشوار"),("Reflector","بدّو شهر ليقرّر وين")]
def outing(k):
    rows=""
    for i,(t,l) in enumerate(TY):
        if i>k: break
        rows+=f"<div style='padding:22px 0;border-bottom:2px solid #e3ddd5'><div style='font-family:Inter;font-size:50px;font-weight:600;color:{RED};direction:ltr;text-align:right'>{t}</div><div style='font-family:IBM Plex Sans Arabic;font-size:46px;color:{INK};direction:rtl;margin-top:4px'>{l}</div></div>"
    return bg(False,H2("«يلا *نطلع*»",150,120)+f"<div style='position:absolute;left:90px;right:90px;top:400px'>{rows}</div>")
F['9h']=outing(-1)
for k in range(5): F[f'9{"abcde"[k]}']=outing(k)
F['9y']=bg(False,H2("والنتيجة؟",300,110)+"<div style='position:absolute;top:150px;left:0;right:0;text-align:center;font-family:Inter;font-size:30px;letter-spacing:.12em;color:#8a7f76'>humanbydesign.global</div>")
F['9z']=bg(False,H2("والنتيجة؟",300,110)+"<div style='position:absolute;left:0;right:0;top:560px;text-align:center;font-family:Amiri,serif;font-size:150px;line-height:1.2;color:#B8231B;direction:rtl'>بعدنا<br>بالبيت.</div>"+n2("(كل مرّة)","left:400px;top:1010px;width:300px",64)+"<div style='position:absolute;top:150px;left:0;right:0;text-align:center;font-family:Inter;font-size:30px;letter-spacing:.12em;color:#8a7f76'>humanbydesign.global</div>")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
