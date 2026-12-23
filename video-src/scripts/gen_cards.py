# -*- coding: utf-8 -*-
import json, os, html

OUT='cards'
os.makedirs(OUT, exist_ok=True)

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden}
body{background:radial-gradient(1100px 900px at 50% 12%, #1b3a66 0%, rgba(27,58,102,0) 62%),
 radial-gradient(900px 700px at 50% 100%, #14304f 0%, rgba(20,48,79,0) 70%), #0d1b33;
 font-family:'Noto Kufi Arabic',sans-serif;color:#fff8ec;display:flex;flex-direction:column;
 align-items:center;padding-top:180px}
.label{font-size:54px;font-weight:800;color:#f9a825;text-align:center;line-height:1.5;max-width:900px}
.cap{margin-top:26px;font-size:40px;color:rgba(255,248,236,.8);text-align:center;max-width:860px;line-height:1.6}
.art{margin-top:60px;display:flex;align-items:center;justify-content:center}
.code{margin-top:60px;background:#0b1730;border:3px solid #2b4a7a;border-radius:30px;padding:40px 56px;
 direction:ltr;text-align:left;font-family:'Noto Sans Arabic',sans-serif;font-size:48px;font-weight:600;
 color:#eaf1ff;line-height:1.7;min-width:820px;max-width:940px;white-space:pre-wrap}
.code .hl{background:rgba(249,168,37,.20);border-bottom:5px solid #f9a825;border-radius:6px;padding:0 6px}
.term{margin-top:60px;background:#06101f;border:3px solid #2b4a7a;border-radius:30px;padding:36px 52px;
 direction:ltr;text-align:left;font-family:'Noto Sans Arabic',sans-serif;font-size:50px;font-weight:700;
 color:#8ef0a8;line-height:1.75;min-width:780px;max-width:940px}
.rows{margin-top:56px;width:880px}
.row{display:flex;align-items:center;gap:28px;background:#0b1730;border-radius:28px;padding:28px 40px;margin-bottom:30px;border:3px solid #2b4a7a}
.row.bad{border-color:#f76b6b}.row.good{border-color:#78e08a}
.row .txt{font-family:'Noto Sans Arabic',sans-serif;font-size:44px;font-weight:700;color:#eaf1ff;direction:ltr;flex:1;text-align:left}
.row .tag{font-size:36px;font-weight:700}
.row.bad .tag{color:#f76b6b}.row.good .tag{color:#78e08a}
svg{display:block}
"""

def wrap(body):
    return f'<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>'

def card_icon(label, svg, cap=''):
    b=f'<div class="label">{label}</div><div class="art">{svg}</div>'
    if cap: b+=f'<div class="cap">{cap}</div>'
    return wrap(b)

def card_code(label, lines, hl=None):
    parts=[]
    for i,l in enumerate(lines):
        e=html.escape(l)
        if hl is not None and i in (hl if isinstance(hl,(list,tuple)) else [hl]):
            e=f'<span class="hl">{e}</span>'
        parts.append(e)
    return wrap(f'<div class="label">{label}</div><div class="code">{"<br>".join(parts)}</div>')

def card_term(label, lines):
    return wrap(f'<div class="label">{label}</div><div class="term">{"<br>".join(html.escape(l) for l in lines)}</div>')

def card_compare(label, rows):
    r=''
    for txt, verdict, tag in rows:
        ok = (verdict=='صح')
        cls='good' if ok else 'bad'
        mark=('<svg width="70" height="70" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#78e08a" stroke-width="8"/><path d="M30 52 L45 67 L72 36" fill="none" stroke="#78e08a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>'
              if ok else
              '<svg width="70" height="70" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#f76b6b" stroke-width="8"/><line x1="32" y1="32" x2="68" y2="68" stroke="#f76b6b" stroke-width="10" stroke-linecap="round"/><line x1="68" y1="32" x2="32" y2="68" stroke="#f76b6b" stroke-width="10" stroke-linecap="round"/></svg>')
        r+=f'<div class="row {cls}">{mark}<div class="txt">{html.escape(txt)}</div><div class="tag">{tag}</div></div>'
    return wrap(f'<div class="label">{label}</div><div class="rows">{r}</div>')

# ---------- illustrations ----------
def svg_box(label='name', value='أحمد', locked=False):
    lock='<rect x="300" y="60" width="120" height="90" rx="14" fill="#f9a825"/><path d="M325 60 v-25 a35 35 0 0 1 70 0 v25" fill="none" stroke="#f9a825" stroke-width="14"/>' if locked else ''
    return f'''<svg width="720" height="520" viewBox="0 0 720 520">
<rect x="120" y="150" width="480" height="300" rx="34" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<rect x="250" y="90" width="220" height="90" rx="16" fill="#f9a825"/>
<text x="360" y="152" text-anchor="middle" font-family="Noto Sans Arabic" font-size="46" font-weight="700" fill="#0d1b33" direction="ltr">{label}</text>
<text x="360" y="330" text-anchor="middle" font-family="Noto Sans Arabic" font-size="64" font-weight="700" fill="#fff8ec">{value}</text>
{lock}</svg>'''

def svg_calc():
    return '''<svg width="520" height="620" viewBox="0 0 520 620">
<rect x="60" y="20" width="400" height="560" rx="40" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<rect x="100" y="60" width="320" height="120" rx="18" fill="#06101f"/>
<text x="400" y="145" text-anchor="end" font-family="Noto Sans Arabic" font-size="64" font-weight="700" fill="#8ef0a8">21</text>
''' + ''.join(f'<rect x="{100+ (i%4)*84}" y="{220+(i//4)*92}" width="66" height="66" rx="14" fill="{"#f9a825" if i in (3,7,11,14,15) else "#2b4a7a"}"/>' for i in range(16)) + '</svg>'

def svg_join():
    return '''<svg width="820" height="420" viewBox="0 0 820 420">
<rect x="30" y="130" width="250" height="150" rx="26" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<text x="155" y="222" text-anchor="middle" font-family="Noto Sans Arabic" font-size="44" font-weight="700" fill="#fff8ec">أهلا يا</text>
<text x="410" y="230" text-anchor="middle" font-family="Noto Sans Arabic" font-size="96" font-weight="800" fill="#f9a825">+</text>
<rect x="540" y="130" width="250" height="150" rx="26" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<text x="665" y="222" text-anchor="middle" font-family="Noto Sans Arabic" font-size="44" font-weight="700" fill="#fff8ec">أحمد</text>
<path d="M155 300 C 300 400, 520 400, 665 300" fill="none" stroke="#78e08a" stroke-width="8" stroke-dasharray="18 14"/>
<text x="410" y="392" text-anchor="middle" font-family="Noto Sans Arabic" font-size="40" font-weight="700" fill="#78e08a">أهلا يا أحمد</text>
</svg>'''

def svg_fork():
    return '''<svg width="820" height="520" viewBox="0 0 820 520">
<path d="M410 40 L560 160 L410 280 L260 160 Z" fill="#16304f" stroke="#f9a825" stroke-width="6"/>
<text x="410" y="178" text-anchor="middle" font-family="Noto Sans Arabic" font-size="44" font-weight="700" fill="#f9a825">الشرط؟</text>
<path d="M340 260 C 260 330, 200 350, 170 400" fill="none" stroke="#78e08a" stroke-width="8"/>
<path d="M480 260 C 560 330, 620 350, 650 400" fill="none" stroke="#f76b6b" stroke-width="8"/>
<rect x="40" y="400" width="260" height="90" rx="22" fill="#16304f" stroke="#78e08a" stroke-width="6"/>
<text x="170" y="458" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="38" font-weight="700" fill="#78e08a">صح → if</text>
<rect x="520" y="400" width="260" height="90" rx="22" fill="#16304f" stroke="#f76b6b" stroke-width="6"/>
<text x="650" y="458" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="38" font-weight="700" fill="#f76b6b">غلط → else</text>
</svg>'''

def svg_loop():
    return '''<svg width="620" height="560" viewBox="0 0 620 560">
<path d="M310 60 A 200 200 0 1 1 130 250" fill="none" stroke="#f9a825" stroke-width="14" stroke-linecap="round"/>
<path d="M130 250 l -34 -46 l 74 -6 z" fill="#f9a825"/>
<text x="310" y="300" text-anchor="middle" font-family="Noto Sans Arabic" font-size="72" font-weight="800" fill="#fff8ec">for</text>
<text x="310" y="380" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="36" font-weight="700" fill="#78e08a">لفة 1 → 2 → 3</text>
</svg>'''

def svg_list(rows=('كشري','فول','طعمية','ملوخية'), start=0):
    out=['<svg width="720" height="%d" viewBox="0 0 720 %d">'%(120+len(rows)*110, 120+len(rows)*110)]
    for i,r in enumerate(rows):
        y=20+i*110
        out.append(f'<rect x="120" y="{y}" width="500" height="86" rx="20" fill="#16304f" stroke="#3f6296" stroke-width="5"/>')
        out.append(f'<rect x="40" y="{y}" width="66" height="86" rx="18" fill="#f9a825"/>')
        out.append(f'<text x="73" y="{y+58}" text-anchor="middle" font-family="Noto Sans Arabic" font-size="44" font-weight="800" fill="#0d1b33">{start+i}</text>')
        out.append(f'<text x="590" y="{y+58}" text-anchor="end" font-family="Noto Sans Arabic" font-size="44" font-weight="700" fill="#fff8ec">{r}</text>')
    out.append('</svg>')
    return ''.join(out)

def svg_machine():
    return '''<svg width="900" height="420" viewBox="0 0 900 420">
<rect x="40" y="150" width="180" height="120" rx="22" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<text x="130" y="225" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="36" font-weight="700" fill="#fff8ec">مدخل</text>
<path d="M235 210 L 320 210" stroke="#f9a825" stroke-width="10" stroke-linecap="round"/>
<rect x="330" y="110" width="240" height="200" rx="30" fill="#f9a825"/>
<text x="450" y="225" text-anchor="middle" font-family="Noto Sans Arabic" font-size="56" font-weight="800" fill="#0d1b33">def</text>
<path d="M585 210 L 670 210" stroke="#78e08a" stroke-width="10" stroke-linecap="round"/>
<rect x="680" y="150" width="180" height="120" rx="22" fill="#16304f" stroke="#78e08a" stroke-width="6"/>
<text x="770" y="225" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="36" font-weight="700" fill="#78e08a">نتيجة</text>
</svg>'''

def svg_tag(big='<h1>', small='أهلا يا دنيا'):
    return f'''<svg width="820" height="420" viewBox="0 0 820 420">
<rect x="60" y="90" width="700" height="240" rx="34" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<text x="410" y="235" text-anchor="middle" font-family="Noto Sans Arabic" font-size="86" font-weight="800" fill="#f9a825" direction="ltr">{html.escape(big)}</text>
<text x="410" y="300" text-anchor="middle" font-family="Noto Sans Arabic" font-size="38" font-weight="700" fill="#fff8ec">{small}</text>
</svg>'''

def svg_linkimg():
    return '''<svg width="860" height="460" viewBox="0 0 860 460">
<rect x="40" y="60" width="360" height="150" rx="24" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<text x="220" y="150" text-anchor="middle" font-family="Noto Sans Arabic" font-size="46" font-weight="800" fill="#f9a825" direction="ltr">a href</text>
<text x="220" y="250" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="34" fill="#78e08a">رابط</text>
<rect x="460" y="60" width="360" height="150" rx="24" fill="#16304f" stroke="#3f6296" stroke-width="6"/>
<text x="640" y="150" text-anchor="middle" font-family="Noto Sans Arabic" font-size="46" font-weight="800" fill="#f9a825" direction="ltr">img src</text>
<text x="640" y="250" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="34" fill="#78e08a">صورة</text>
<rect x="490" y="300" width="300" height="120" rx="16" fill="#2b4a7a" stroke="#3f6296" stroke-width="4"/>
<circle cx="560" cy="345" r="20" fill="#f9a825"/><path d="M500 410 L580 340 L640 380 L700 330 L780 410 Z" fill="#78e08a" opacity=".85"/>
</svg>'''

def svg_palette():
    return '''<svg width="760" height="440" viewBox="0 0 760 440">
<circle cx="150" cy="150" r="90" fill="#f9a825"/><text x="150" y="290" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="32" fill="#fff8ec">color</text>
<circle cx="380" cy="150" r="90" fill="#10213f" stroke="#3f6296" stroke-width="6"/><text x="380" y="290" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="32" fill="#fff8ec">background</text>
<circle cx="610" cy="150" r="90" fill="#78e08a"/><text x="610" y="290" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="32" fill="#fff8ec">لون تالت</text>
</svg>'''

def svg_boxmodel():
    return '''<svg width="820" height="520" viewBox="0 0 820 520">
<rect x="40" y="30" width="740" height="460" rx="20" fill="none" stroke="#f9a825" stroke-width="8" stroke-dasharray="16 12"/>
<text x="700" y="80" text-anchor="end" font-family="Noto Sans Arabic" font-size="38" font-weight="700" fill="#f9a825">margin</text>
<rect x="150" y="130" width="520" height="270" rx="18" fill="#16304f" stroke="#78e08a" stroke-width="8"/>
<text x="620" y="180" text-anchor="end" font-family="Noto Sans Arabic" font-size="38" font-weight="700" fill="#78e08a">padding</text>
<rect x="260" y="210" width="300" height="110" rx="14" fill="#2b4a7a"/>
<text x="410" y="278" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="36" font-weight="700" fill="#fff8ec">المحتوى</text>
</svg>'''

def svg_frame():
    return '''<svg width="700" height="420" viewBox="0 0 700 420">
<rect x="80" y="60" width="540" height="300" rx="60" fill="#16304f" stroke="#78e08a" stroke-width="14"/>
<text x="350" y="240" text-anchor="middle" font-family="Noto Sans Arabic" font-size="52" font-weight="800" fill="#fff8ec">border-radius</text>
</svg>'''

def svg_terminal():
    return '''<svg width="820" height="420" viewBox="0 0 820 420">
<rect x="40" y="40" width="740" height="340" rx="26" fill="#06101f" stroke="#2b4a7a" stroke-width="6"/>
<circle cx="90" cy="85" r="12" fill="#f76b6b"/><circle cx="130" cy="85" r="12" fill="#f9a825"/><circle cx="170" cy="85" r="12" fill="#78e08a"/>
<text x="90" y="200" font-family="Noto Sans Arabic" font-size="44" font-weight="700" fill="#8ef0a8" direction="ltr">&gt; console.log("أهلا")</text>
<text x="90" y="280" font-family="Noto Sans Arabic" font-size="44" font-weight="700" fill="#fff8ec">أهلا</text>
</svg>'''

def svg_guess():
    return '''<svg width="900" height="420" viewBox="0 0 900 420">
<text x="450" y="90" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="38" font-weight="700" fill="#fff8ec">الرقم السري = 7</text>
<rect x="60" y="150" width="170" height="120" rx="24" fill="#16304f" stroke="#3f6296" stroke-width="6"/><text x="145" y="228" text-anchor="middle" font-family="Noto Sans Arabic" font-size="54" font-weight="800" fill="#fff8ec">3</text>
<text x="300" y="228" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="34" fill="#f9a825">أكبر</text>
<rect x="365" y="150" width="170" height="120" rx="24" fill="#16304f" stroke="#3f6296" stroke-width="6"/><text x="450" y="228" text-anchor="middle" font-family="Noto Sans Arabic" font-size="54" font-weight="800" fill="#fff8ec">9</text>
<text x="605" y="228" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="34" fill="#f9a825">أصغر</text>
<rect x="670" y="150" width="170" height="120" rx="24" fill="#0d2a1a" stroke="#78e08a" stroke-width="8"/><text x="755" y="228" text-anchor="middle" font-family="Noto Sans Arabic" font-size="54" font-weight="800" fill="#8ef0a8">7</text>
<text x="755" y="330" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="34" fill="#78e08a">كسبت</text>
</svg>'''

ICONS = {'box':svg_box,'calc':svg_calc,'join':svg_join,'fork':svg_fork,'loop':svg_loop,'list':svg_list,
         'machine':svg_machine,'tag':svg_tag,'linkimg':svg_linkimg,'palette':svg_palette,
         'boxmodel':svg_boxmodel,'frame':svg_frame,'terminal':svg_terminal,'guess':svg_guess}

SPEC = json.load(open('specs.json', encoding='utf-8'))

for key, cards in SPEC.items():
    d=os.path.join(OUT, key); os.makedirs(d, exist_ok=True)
    for i,c in enumerate(cards, 1):
        t=c['t']
        if t=='icon':
            svg = ICONS[c['icon']](**c.get('kw',{}))
            body = card_icon(c['label'], svg, c.get('cap',''))
        elif t=='code':
            body = card_code(c['label'], c['lines'], c.get('hl'))
        elif t=='term':
            body = card_term(c['label'], c['lines'])
        elif t=='compare':
            body = card_compare(c['label'], [tuple(r) for r in c['rows']])
        open(os.path.join(d, f'c{i}.html'),'w',encoding='utf-8').write(body)
print('generated', sum(len(v) for v in SPEC.values()), 'cards for', len(SPEC), 'lessons')
