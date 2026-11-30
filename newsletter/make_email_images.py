from playwright.sync_api import sync_playwright
F='file:///home/claude/humanbydesign-media/site/fonts/'
css=f"""@font-face{{font-family:IS;src:url({F}instrument-serif-latin-400-normal.woff2)}}
@font-face{{font-family:IS;font-style:italic;src:url({F}instrument-serif-latin-400-italic.woff2)}}
@font-face{{font-family:IN;font-weight:500;src:url({F}inter-latin-500-normal.woff2)}}
@font-face{{font-family:RB;src:url({F}reenie-beanie-latin-400-normal.woff2)}}
@font-face{{font-family:AR;src:url({F}aref-ruqaa-arabic-400-normal.woff2)}}
body{{margin:0;background:transparent}}"""
banner=f"""<div id=x style="width:640px;height:150px;background:#1C1511;display:flex;align-items:center;gap:22px;padding:0 44px;box-sizing:border-box">
<img src="file:///home/claude/humanbydesign-media/site/seal.png" style="width:78px;height:77px">
<div><div style="font-family:IS;font-size:40px;line-height:1;color:#F4EEE6">human <i>by</i> design</div>
<div style="font-family:IN;font-weight:500;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#BFB3A6;margin-top:10px">the thursday letter</div></div></div>"""
def note(t,ar=False,c='#B8231B',bg='transparent',rot=-3):
    fam='AR' if ar else 'RB'; size=34 if ar else 44
    return f"""<div id=x style="display:inline-block;padding:10px 18px;background:{bg}"><div dir="{'rtl' if ar else 'ltr'}" style="font-family:{fam};font-size:{size}px;line-height:1.1;color:{c};transform:rotate({rot}deg);white-space:nowrap">{t}</div></div>"""
items={'banner':banner,
'note-open-chart':note('(open your chart next to this)'),
'note-white-ones':note('(read only your white ones)',rot=2),
'note-no-rush':note('(sit with it. no rush.)',c='#E2402F',bg='#1C1511'),
'note-ar-open-chart':note('(افتح خريطتك حدّك)',True,rot=2),
'note-ar-white-ones':note('(اقرا بس البيض تبعك)',True,rot=-2),
'note-ar-no-rush':note('(خدها معك، بلا عجلة)',True,c='#E2402F',bg='#1C1511'),
'sign-cici':note('Cici',rot=-2).replace('font-size:44px','font-size:64px'),
'sign-ar':note('سيسي',True,rot=0).replace('font-size:34px','font-size:48px')}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(device_scale_factor=2)
    for k,h in items.items():
        open('/home/claude/humanbydesign-media/site/_tmp.html','w').write(f'<meta charset=utf-8><style>{css}</style>{h}'); pg.goto('file:///home/claude/humanbydesign-media/site/_tmp.html'); pg.wait_for_timeout(600)
        pg.locator('#x').screenshot(path=f'/home/claude/humanbydesign-media/site/email/{k}.png',omit_background=True)
print('ok')
