import re
L=open('newsletter/issue-02.html').read().split('\n')
SER="'Instrument Serif',Georgia,'Times New Roman',serif"; SANS="Inter,Helvetica,Arial,sans-serif"
SAR="Amiri,'Times New Roman',serif"; PAR="'IBM Plex Sans Arabic',Tahoma,Arial,sans-serif"
PEN="'Reenie Beanie','Bradley Hand',cursive"; PENAR="'Aref Ruqaa',Amiri,serif"
ink,body,muted,red,card,line,esp,cream='#1A1410','#3A322C','#7A6E64','#B8231B','#FFFDF9','#E6DCCF','#1C1511','#F4EEE6'
def inl(s,ar):
    s=re.sub(r'<strong>',f'<strong style="font-weight:500;color:{ink}">',s)
    s=re.sub(r'<em>',f'<em style="font-family:{SAR if ar else SER};font-style:italic;font-size:1.1em;color:{ink}">',s)
    s=re.sub(r'<a ',f'<a style="color:{red}" ',s); return s
def strip_p(x): return re.sub(r'^<(p|h2|h3)[^>]*>|</(p|h2|h3)>$','',x.strip())
out=[]; ar=False; incard=False; mode=None
def close():
    global incard
    if incard: out.append('</td></tr></table>'); incard=False
def P(x,ar,size=16,col=body,extra=''):
    al='right' if ar else 'left'
    return f'<p dir="{"rtl" if ar else "ltr"}" style="margin:0 0 16px;font-family:{PAR if ar else SANS};font-weight:300;font-size:{size}px;line-height:1.75;color:{col};text-align:{al};{extra}">{inl(strip_p(x),ar)}</p>'
def H(x,ar,size):
    al='right' if ar else 'left'
    return f'<h2 dir="{"rtl" if ar else "ltr"}" style="margin:34px 0 14px;font-family:{SAR if ar else SER};font-weight:400;font-size:{size}px;line-height:1.1;color:{ink};text-align:{al}">{strip_p(x)}</h2>'
def note(t,ar,rot=-3,c=red,size=26):
    al='right' if ar else 'left'
    return f'<p style="margin:0 0 4px;font-family:{PENAR if ar else PEN};font-size:{size-4 if ar else size}px;color:{c};text-align:{al}">{t}</p>'
TYPES=('Manifestors','Generators','Manifesting','Projectors','Reflectors','المانفستر','الجنريتر','المانفستنج','البروجكتور','الرفلكتور')
i=0
while i<len(L):
    x=L[i].strip(); i+=1
    if not x: continue
    if x=='<hr>':
        if ar: break
        close(); out.append(f'<div style="border-top:1px solid {line};margin:36px 0 6px"></div>'); continue
    txt=re.sub('<[^>]+>|&#8207;','',x)
    if 'النسخة العربية' in txt and x.startswith('<h2'):
        ar=True; out.append(f'<p dir="rtl" style="margin:0;font-family:{PAR};font-size:13px;color:{muted};text-align:right">النسخة العربية</p>'); continue
    if x.startswith('<h2') or x.startswith('<h3'):
        close()
        if txt.strip() in ('A question to carry','سؤال تحملو معك'):
            q=strip_p(L[i].strip()); i+=1
            al='right' if ar else 'center'
            out.append(f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:34px 0 8px"><tr><td dir="{"rtl" if ar else "ltr"}" style="background:{esp};padding:34px 30px;text-align:center"><p style="margin:0 0 12px;font-family:{PAR if ar else SANS};font-size:11px;letter-spacing:{0 if ar else ".16em"};text-transform:uppercase;color:#BFB3A6">{txt}</p><p style="margin:0;font-family:{SAR if ar else SER};font-size:{26 if ar else 30}px;line-height:1.2;color:{cream}">{q}</p><p style="margin:12px 0 0;font-family:{PENAR if ar else PEN};font-size:24px;color:#E2402F">{"(خدها معك، بلا عجلة)" if ar else "(sit with it. no rush.)"}</p></td></tr></table>')
            continue
        if any(txt.strip().startswith(t) for t in TYPES):
            name,_,gift=txt.partition(':')
            al='right' if ar else 'left'
            out.append(f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px"><tr><td dir="{"rtl" if ar else "ltr"}" style="background:{card};border:1px solid {line};padding:24px 26px 10px">')
            out.append(f'<p style="margin:0 0 6px;font-family:{PAR if ar else SANS};font-weight:500;font-size:11px;letter-spacing:{0 if ar else ".16em"};text-transform:uppercase;color:{red};text-align:{al}">{name.strip()}{" · "+gift.strip() if gift else ""}</p>')
            incard=True; continue
        size=34 if x.startswith('<h2') else 28
        if 'Nine centres' in txt or 'تسع مراكز' in txt: out.append(note('(read only your white ones)' if not ar else '(اقرا بس البيض تبعك)',ar))
        out.append(H(x,ar,size if not ar else size-2)); continue
    if txt.startswith('With love') or txt.startswith('بكل حب'):
        close(); w,n=strip_p(x).replace('&#8207;','').split('<br>')
        al='right' if ar else 'left'
        out.append(P('<p>'+w+'</p>',ar).replace('margin:0 0 16px','margin:20px 0 0'))
        out.append(f'<p dir="{"rtl" if ar else "ltr"}" style="margin:0 0 10px;font-family:{PENAR if ar else PEN};font-size:{32 if ar else 42}px;line-height:1;color:{red};text-align:{al}">{n}</p>'); continue
    if x.startswith('<ul'):
        close(); items=[]
        while not L[i].strip().startswith('</ul'):
            li=L[i].strip(); i+=1
            if li.startswith('<li'): items.append(re.sub(r'^<li[^>]*>|</li>$','',li))
        i+=1
        al='right' if ar else 'left'
        for it in items:
            out.append(f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px"><tr><td dir="{"rtl" if ar else "ltr"}" style="border-{"right" if ar else "left"}:3px solid {red};background:{card};padding:12px 18px;font-family:{PAR if ar else SANS};font-weight:300;font-size:15px;line-height:1.65;color:{body};text-align:{al}">{inl(it,ar)}</td></tr></table>')
        continue
    if x.startswith('<p'):
        if incard and (txt.startswith('Omg yes') or txt.startswith('إي والله')):
            q=re.sub(r'^<p[^>]*>(&#8207;)?\s*<em>[^<]*</em>\s*','',x); q=re.sub('</p>$','',q).replace('&#8207;','')
            out.append(f'<p dir="{"rtl" if ar else "ltr"}" style="margin:0 0 12px;font-family:{SAR if ar else SER};font-style:italic;font-size:{20 if ar else 22}px;line-height:1.3;color:{ink};text-align:{"right" if ar else "left"}">“{q.strip()}”</p>'); continue
        if incard and (txt.startswith('Try this') or txt.startswith('جرّب')):
            t2=re.sub(r'<strong>[^<]*</strong>','',strip_p(x)).replace('&#8207;','').strip()
            al='right' if ar else 'left'
            out.append(f'<p dir="{"rtl" if ar else "ltr"}" style="margin:4px 0 14px;padding-top:12px;border-top:1px dashed {line};font-family:{PAR if ar else SANS};font-weight:300;font-size:15px;line-height:1.6;color:{body};text-align:{al}"><span style="font-family:{PENAR if ar else PEN};font-size:22px;color:{red}">{"جرّب ←" if ar else "try this →"}</span> {inl(t2,ar)}</p>'); continue
        out.append(P(x,ar,15 if incard else 16)); continue
close()
seal='https://humanbydesign.global/seal.png'
html=f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Issue #2 · the white shapes on your chart</title>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;500&family=Reenie+Beanie&family=Amiri:ital@0;1&family=IBM+Plex+Sans+Arabic:wght@300;500&family=Aref+Ruqaa&display=swap" rel="stylesheet"></head>
<body style="margin:0;background:#F1E9DE"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1E9DE"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FBF7F1">
<tr><td style="background:{esp};padding:30px 40px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-right:14px"><img src="{seal}" width="56" height="55" alt="" style="display:block"></td>
<td><p style="margin:0;font-family:{SER};font-size:28px;line-height:1;color:{cream}">human <i>by</i> design</p><p style="margin:6px 0 0;font-family:{SANS};font-weight:500;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#BFB3A6">Issue #2 · Thursday letter · 3 Dec 2026</p></td></tr></table></td></tr>
<tr><td style="padding:44px 40px 8px">
{note("(open your chart next to this)",False)}
<h1 style="margin:0 0 10px;font-family:{SER};font-weight:400;font-size:48px;line-height:1;letter-spacing:-.02em;color:{ink}">the <i>white shapes</i><br>on your chart.</h1>
<p style="margin:0 0 30px;font-family:{SANS};font-size:14px;color:{muted}">Issue #2 · Open centres | <span style="font-family:{PAR}">العدد التاني: المراكز المفتوحة</span></p>
<div style="border-top:1px solid {line};margin-bottom:28px"></div>
{"".join(out)}
</td></tr>
<tr><td style="padding:10px 40px 40px;text-align:center"><a href="https://humanbydesign.global" style="display:inline-block;background:{esp};color:{cream};text-decoration:none;font-family:{SANS};font-size:15px;padding:16px 30px;border-radius:999px">Get your chart, free · <span style="font-family:{PAR}">خريطتك ببلاش</span></a></td></tr>
<tr><td style="background:{esp};padding:30px 40px 32px"><p style="margin:0 0 10px;font-family:{SER};font-size:21px;color:{cream}">come home to your <i>own design</i>.</p>
<p style="margin:0;font-family:{SANS};font-weight:300;font-size:12px;line-height:1.6;color:#BFB3A6">Human Design is a tool for self-reflection. It is not medical, psychological or financial advice. Human Design was originated by Ra Uru Hu.<br><span style="color:{cream}">humanbydesign.global</span> · @humanbydesign.global · Unsubscribe</p></td></tr>
</table></td></tr></table></body></html>'''
open('newsletter/issue-02-branded.html','w').write(html); print(len(html))
