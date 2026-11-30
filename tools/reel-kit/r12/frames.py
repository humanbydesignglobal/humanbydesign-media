exec(open('/home/claude/rk/head.py').read())
F={}
hd=f"ضو الـ<br>{UL(LTR('check engine'))}"
F['1a']=card(hd,"(الداخلي)",size=124)
F['cover']=card(hd,"(الداخلي)",top=500,seal=False,size=124)
F['2a']=bg(False,H2(f"كل {LTR('type')}<br>إلو *الاتنين*.",250,110)+boxes([("not-self",INK),("signature",RED)],640)+n2("(إحساس صعب، وإحساس حلو)","left:200px;top:960px;width:680px",54))
T=[("Manifestor","peace","anger"),("Generator","satisfaction","frustration"),("Manifesting Generator","satisfaction (+ peace)","frustration + anger"),("Projector","success","bitterness"),("Reflector","surprise","disappointment")]
def table(k):
    rows=""
    for i,(t,g,b) in enumerate(T):
        on=i==k; op=1 if on else .3
        rows+=f"<div style='opacity:{op};padding:30px 0;border-bottom:2px solid #e3ddd5;font-family:Inter'><div style='font-size:62px;font-weight:600;color:{INK}'>{t}</div><div style='display:flex;gap:36px;font-size:46px;margin-top:8px;flex-wrap:wrap'><span style='color:{RED}'>✓ {g}</span><span style='color:#6f645c'>✕ {b}</span></div></div>"
    return bg(False,f"<div style='position:absolute;left:90px;right:90px;top:200px;direction:ltr'>{rows}</div>")
for k in range(5): F[f'3{"abcde"[k]}']=table(k)
F['4a']=bg(False,H2(LTR("*not-self*"),280,150)+sub("مش عيب فيك، ومش personality.",False,500)+n2("(إشارة، مش حكم)","left:340px;top:700px;width:400px",62))
eng=f"<svg width='520' height='360' viewBox='0 0 260 180' style='position:absolute;left:280px;top:620px'><path d='M40 60 h30 v-20 h60 v20 h30 l20 20 h20 v-20 h20 v80 h-20 v-20 h-20 l-20 30 h-110 v-30 h-20 v30 h-10 v-80 h10 v30 h20 z' fill='none' stroke='{RED}' stroke-width='9' stroke-linejoin='round'/></svg>"
F['4b']=bg(False,H2("متل ضو الـ<br>"+LTR("*check engine*"),250,104)+eng+n2("(مش خربان. ارجع شوف.)","left:240px;top:1050px;width:600px",58))
F['5a']=bg(False,H2(LTR("*signature*"),280,150)+sub("الإحساس الحلو. الـ green light تبعك.",False,500)+"<div style='position:absolute;left:440px;top:680px;width:200px;height:200px;border-radius:50%;background:#2f6b3a;box-shadow:0 0 80px rgba(47,107,58,.6)'></div>"+n2("(كمّل)","left:440px;top:930px;width:200px",64))
F['7']=endslide("وين طلعت<br>عن *تصميمي*؟","(بلا ما تلوم حالك)").replace("left:120px;top:900px","left:120px;top:1000px")
F['_blank_l']=bg(False,'');F['_blank_d']=bg(True,'');F['_blank_w']=dark_bg('')
render(F, sys.argv[1:] or None)
