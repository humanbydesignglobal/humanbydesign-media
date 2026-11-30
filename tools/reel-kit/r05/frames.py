exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"لازم كل شي<br>{UL('هلّق')}؟"
F['1a']=card(hd,"(يمكن مش إلك)",size=136)
F['cover']=card(hd,"(يمكن مش إلك)",top=500,seal=False,size=136)
rx,ry=gpt(200,675,420,330,520)
F['2a']=bg(False,H2(f"هيدا الـ {LTR('*Root*')}",230,110)+sub("المربّع الأخير تحت بالـ chart.",False,400)+chartbox({'root':TAN})+n2("(هون)","left:40px;top:960px;width:220px",60)+arr(170,1100,rx-45,ry,bend=-.25))
F['2b']=bg(False,H2("مركز *الضغط*.",250,110)+boxes([("pressure",INK),("adrenaline",RED),("go go go",INK)],620)+n2("(الضغط يلي بيحرّكك)","left:260px;top:1000px;width:560px",56))
F['3a']=bg(False,H2("ملوّن؟<br>ضغط *إلك*.",250,110)+chartbox({'root':RED},360,620)+n2("(بموجة، وبتعرف<br>تعيش معو)","left:680px;top:1000px;width:380px",50))
F['3b']=bg(False,H2("أبيض؟<br>بتشرب *ضغط الناس*.",250,104)+chartbox({},360,620)+n2("(وبتحسّو أقوى<br>منّن)","left:680px;top:1000px;width:380px",50))
F['3c']=bg(False,big("مش لتخلّص<br>الشغل…",400,INK,110)+big("لتتخلّص<br>من <span style='color:"+RED+"'>الضغط</span>.",780,INK,120))
w=whatsapp("المدير 💼","آخر ظهور ١١:٠١ م","#E8E1D8","💼",[
    wa_bubble("بس سؤال صغير 🙏", False, None, None, "١١:٠١ م"),
    wa_bubble("أكيد! هلّق ببعتلك 💪", True, time="١١:٠١ م"),
    wa_bubble("ما في شي مستعجل، بكرا 😅", False, None, None, "١١:٠٣ م", react="🫠"),
],620)
F['4a']=wa_slide("",w,"(الساعة حدعش بالليل)","left:290px;top:1060px",330,sc=.9)
def item(t,done):
    return f"<div style='display:flex;flex-direction:row-reverse;align-items:center;gap:26px;font-family:\"IBM Plex Sans Arabic\";font-size:50px;color:{INK if done else RED};direction:rtl'><span style='width:58px;height:58px;border:4px solid currentColor;border-radius:10px;display:grid;place-items:center;font-family:Inter;font-size:46px'>{'✓' if done else ''}</span><span style='{'text-decoration:line-through;color:#8a7f76' if done else ''}'>{t}</span></div>"
lst="".join(item(t,d) for t,d in [("ردّ عالإيميلات",1),("غسيل",1),("تنظيم الـ desktop",1),("المشروع الكبير",0)])
F['4b']=bg(False,H2("الصغيرة قبل *الكبيرة*.",250,100)+f"<div style='position:absolute;right:140px;top:560px;display:flex;flex-direction:column;gap:46px;align-items:flex-end'>{lst}</div>"+n2("(وما في وقت ترتاح)","left:120px;top:1150px;width:500px",54))
F['4c']=bg(False,H2("ما بيخلص.<br>*مش إلك* أساسًا.",300,110)+n2("(ضغط من برّا)","left:340px;top:760px;width:400px",62))
F['5a']=bg(False,big("مستعجل لخلّص<br>هالشغلة؟",360,INK,104)+big("ولا لأتخلّص<br>من <span style='color:"+RED+"'>الضغط</span>؟",760,INK,104))
F['5b']=bg(False,H2("حكيم *بالضغط*.",250,110)+sub("الـ Root الأبيض، لما بيعيش صح.",False,410)+boxes([("مستعجل فعلًا",RED),("فيه يستنّى",INK)],640).replace("font-family:Inter","font-family:IBM Plex Sans Arabic"))
F['7']=endslide("خود *نفس*.","(الإيميل رح يستنّى. وعد.)")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
