import sys, os
exec(open('/home/claude/rk/lib.py').read())
LTR=lambda t:f"<span dir='ltr' style='unicode-bidi:isolate'>{t}</span>"
def H2(t, top=250, size=100, dark=False):
    t=re.sub(r"\*(.+?)\*",lambda m:f"<span style='color:{RDK if dark else RED}'>{m.group(1)}</span>",t)
    return f"<div class='h' style='top:{top}px;font-size:{size}px;color:{CREAM if dark else INK}'>{t}</div>"
def big(t, top, col=INK, size=260, font="Amiri,serif"):
    return f"<div style='position:absolute;left:0;right:0;top:{top}px;text-align:center;font-family:{font};font-size:{size}px;line-height:1;color:{col};direction:rtl'>{t}</div>"
def chartbox(fill, w=420, top=520):
    return f"<div style='position:absolute;top:{top}px;left:{(1080-w)/2}px'>{gen_chart(w,fill)}</div>"
def endslide(head, note_txt, extra=""):
    return bg(True,H2(head,330,130,True)+extra+note(note_txt,True,"left:120px;top:900px")+"<div style='position:absolute;top:150px;left:0;right:0;text-align:center;font-family:Inter;font-size:30px;letter-spacing:.12em;color:#a99d93'>humanbydesign.global</div>")
def boxes(items, top=640):
    h="".join(f"<div style='border:3px solid {c};border-radius:20px;padding:22px 30px;color:{c};font-family:Inter;font-size:42px'>{t}</div>" for t,c in items)
    return f"<div style='position:absolute;left:60px;right:60px;top:{top}px;display:flex;flex-wrap:wrap;justify-content:center;gap:28px;align-items:center'>{h}</div>"
TAN='#D9C6AE'
