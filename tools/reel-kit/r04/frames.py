exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"في ناس بيبلّشو<br>قبل ما حدا<br>{UL('يسأل')}."
F['1a']=card(hd,"(ليش؟ هيك.)",size=116)
F['cover']=card(hd,"(ليش؟ هيك.)",top=500,seal=False,size=116)
F['1b']=bg(False,H2(LTR("Manifestors")+"<br>= *المبادرين*.",300,120)+n2("(دايمًا أوّل حدا)","left:330px;top:760px;width:420px",62))
F['2a']=bg(False,H2(f"{LTR('motor')} واصل<br>عالـ {LTR('*Throat*')}",200,100)+chartbox({'throat':TAN,'heart':RED},400,540)+n2("(الـ "+LTR("urge")+"<br>بيصير فعل)","left:700px;top:860px;width:360px",54))
aura=f"<svg width='640' height='640' viewBox='0 0 640 640' style='position:absolute;left:220px;top:560px'><circle cx='320' cy='320' r='210' fill='none' stroke='{INK}' stroke-width='10'/><circle cx='320' cy='320' r='40' fill='{RED}'/>"+"".join(f"<line x1='{320+250*__import__('math').cos(a)}' y1='{320+250*__import__('math').sin(a)}' x2='{320+300*__import__('math').cos(a)}' y2='{320+300*__import__('math').sin(a)}' stroke='{RED}' stroke-width='8' stroke-linecap='round'/>" for a in [i*0.785 for i in range(8)])+"</svg>"
F['3a']=bg(False,H2(LTR("*closed* and repelling"),250,96)+sub("الـ aura تبعن.",False,400)+aura)
F['3b']=bg(False,H2("طاقة *محميّة*.",250,110)+sub("مش يعني بيبعّدو الناس. يعني بيتحرّكو بحرّية.",False,420)+aura.replace("top:560px","top:600px")+n2("(مش شخصي، وعد)","left:330px;top:1260px;width:420px",54).replace("top:1260px","top:1240px"))
w=whatsapp("العيلة 🏠","ماما، بابا، تيتا، إنت","#F3D9C4","🏠",[
    wa_bubble("وين رايحة؟؟", False, "ماما", "#C2185B", "٧:٠٢ م"),
    wa_bubble("وليش ما قلتيلنا؟ 😳", False, "بابا", "#1E88A8", "٧:٠٢ م"),
    wa_bubble("شو عم يصير؟", False, "تيتا", "#7B1FA2", "٧:٠٣ م", react="😵‍💫"),
],660)
F['3c']=wa_slide("",w,"(مقاومة كاملة)","left:330px;top:1140px",320,sc=.95)
F['4a']=bg(False,H2(LTR("*inform* before acting"),260,100)+sub("مش طلب إذن. بس خبر.",False,420)+boxes([("inform",RED),("→",INK),("act",INK)],640))
w2=whatsapp("العيلة 🏠","ماما، بابا، تيتا، إنت","#F3D9C4","🏠",[
    wa_bubble("رايحة على بيروت الخميس، برجع الأحد ✈️", True, time="٦:٤٠ م"),
    wa_bubble("تمام، انتبهي لحالك ❤️", False, "ماما", "#C2185B", "٦:٤١ م"),
    wa_bubble("جيبيلي كعك 😋", False, "تيتا", "#7B1FA2", "٦:٤١ م", react="❤️"),
],660)
F['4b']=wa_slide("",w2,"(جملة وحدة، والكل معك)","left:220px;top:1140px",320,sc=.95)
F['5a']=bg(False,H2("ما خبّر؟<br>"+LTR("*anger*"),300,120)+n2("(الكل عم يوقّفو)","left:330px;top:780px;width:420px",62))
F['5b']=bg(False,H2("خبّر؟<br>"+LTR("*peace*"),300,120)+n2("(بيتحرّك، والكل مرتاح)","left:260px;top:780px;width:560px",62))
w3=whatsapp("سامي ⚡️","آخر ظهور من ٥ دقايق","#FFF1C9","⚡️",[
    wa_bubble("لوين رايح؟", True, time="٣:٠٠ م"),
    wa_bubble("لوين رايح؟؟", True, time="٣:٠٥ م", first=False),
    wa_bubble("سامي؟؟ لوين رايح؟", True, time="٣:١٠ م", first=False),
    wa_bubble("بالطيارة. بخبّرك لما وصل ✈️", False, None, None, "٣:١١ م", react="💀"),
],720)
F['6a']=wa_slide("",w3,"(كل خمس دقايق؟)","left:330px;top:1120px",300,sc=.92)
F['7']=endslide("رح *يخبّرك*.","(يمكن بعد ما يفلّ)")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
