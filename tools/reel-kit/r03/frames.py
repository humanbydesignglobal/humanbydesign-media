exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"في جزء بخريطتك<br>بيعرف {UL('قبلك')}."
F['1a']=card(hd,"(وما بيعيد)",size=120)
F['cover']=card(hd,"(وما بيعيد)",top=500,seal=False,size=120)
w=whatsapp("جاد 🫡","آخر ظهور ١١:٠٢ م","#E3EFD9","🫡",[
    wa_bubble("ما تروح الليلة.", False, None, None, "١٠:٥٩ م"),
    wa_bubble("ليش؟ 🤨", True, time="١١:٠٠ م"),
    wa_bubble("جاد؟؟", True, time="١١:٠٤ م", first=False, react="👻"),
],640)
F['1b']=wa_slide("",w,"(قالها مرّة، وسكت)","left:220px;top:1060px",330,sc=.95)
sx,sy=gpt(60,550,420,330,520)
F['2a']=bg(False,H2(f"هيدا الـ {LTR('*Spleen*')}.",230,110)+sub("المثلّث عالشمال بالـ chart تبعك.",False,400)+chartbox({'spleen':TAN})+n2("(هون)","left:40px;top:780px;width:220px",60)+arr(150,880,sx-10,sy-20,bend=.3))
F['2b']=bg(False,H2("أقدم نوع *وعي*.",250,110)+boxes([("instinct",INK),("immunity",INK),("danger sense",RED),("right now",INK)],620)+n2("(كلّو بلحظة الحاضر)","left:260px;top:1050px;width:560px",56))
F['3a']=bg(False,H2("ملوّن؟<br>صوت *ثابت*.",250,110)+chartbox({'spleen':RED},360,600)+n2("(جوّاتك)","left:60px;top:860px;width:260px",56))
F['3b']=bg(False,big("«مش مرتاح<br>لهالشخص.»",420,INK,110)+big("«ما تمضي<br>هلّق.»",800,RED,110)+n2("(بلا ولا شرح)","left:340px;top:1150px;width:400px",56))
F['3c']=bg(False,H2("سريع. ما بيشرح.<br>*ما بيرجع.*",300,104)+n2("(مرّة وحدة بس)","left:340px;top:760px;width:400px",64))
F['4a']=bg(False,H2(LTR("Splenic *authority*"),230,96)+sub("الـ "+LTR("Spleen")+" ملوّن، والـ "+LTR("Solar Plexus")+" والـ "+LTR("Sacral")+" أبيض.",False,390)+chartbox({'spleen':RED},400,540)+n2("(أحسن قرار عندك)","left:690px;top:800px;width:380px",52))
F['4b']=bg(False,big("<s style='text-decoration-thickness:6px;color:#8a7f76'>التفكير</s>",460,INK,110)+big("<s style='text-decoration-thickness:6px;color:#8a7f76'>الحماس</s>",640,INK,110)+big("الإحساس <span style='color:"+RED+"'>الأوّل</span>",860,INK,120))
F['5a']=bg(False,H2("أبيض؟<br>بتشرب *خوف الناس*.",250,104)+chartbox({},360,620)+n2("(وصحّتن ومزاجن)","left:640px;top:900px;width:420px",54))
w2=whatsapp("ريم 💜","آخر ظهور اليوم","#E7DCF5","💜",[
    wa_bubble("بعدك بنفس الشغل يلي بتكرهو؟", False, None, None, "٤:١٢ م"),
    wa_bubble("إيه… بخاف إترك 🙃", True, time="٤:١٣ م", react="🫠"),
],600)
F['5b']=wa_slide("",w2,"(التخلّي بيخوّف)","left:300px;top:1000px",330,sc=.95)
F['7']=endslide("شو كان<br>*أوّل إحساس*؟","(قبل ما يجي راسك)")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
