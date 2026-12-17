"""Gabarit des images de partage (1200×630) du portfolio, recalé sur public/og/pyra.png."""
import json, sys, html

FONTS = "/mnt/skills/examples/canvas-design/canvas-fonts"

def page(p):
    bars = []
    for i in range(14):
        h = 21 + 9 * i
        color = p["accent"] if i in (9, 10) else p["muted"]
        bars.append(f'<i style="left:{724 + 30*i}px;top:{271 - h}px;height:{h}px;background:{color}"></i>')
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:AB;src:url(file:///usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf)}}
@font-face{{font-family:PM;src:url(file://{FONTS}/IBMPlexMono-Regular.ttf)}}
@font-face{{font-family:IS;src:url(file://{FONTS}/InstrumentSerif-Italic.ttf)}}
body{{margin:0;width:1200px;height:630px;background:{p['bg']};position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}}
.m{{position:absolute;font-family:PM;font-size:22px;line-height:1;white-space:nowrap}}
.tl{{left:64px;top:{p.get('mono_top', 64)}px;color:{p['muted']}}}
.tr{{right:64px;top:{p.get('mono_top', 64)}px;color:{p['ink']}}}
.bl{{left:64px;top:{p.get('bottom_top', 548)}px;color:{p['muted']}}}
.br{{right:64px;top:{p.get('bottom_top', 548)}px;color:{p['muted']}}}
.t{{position:absolute;left:{p.get('title_left', 64.8)}px;top:{p.get('title_top', 280.6)}px;font-family:AB;font-size:{p.get('title_size', 122.9)}px;line-height:1;color:{p['ink']};white-space:nowrap}}
.h{{position:absolute;left:64px;top:{p.get('head_top', 405)}px;font-family:IS;font-style:italic;font-size:{p.get('head_size', 44)}px;line-height:1;color:{p['accent']};white-space:nowrap;letter-spacing:{p.get('head_ls', 0)}px}}
i{{position:absolute;width:23px;display:block}}
</style></head><body>
<div class="m tl">{html.escape(p['top'])}</div>
<div class="m tr">FLORENT SANTUCCI</div>
{''.join(bars)}
<div class="t">{html.escape(p['title'])}</div>
<div class="h">{html.escape(p['headline'])}</div>
<div class="m bl">{html.escape(p['bottom'])}</div>
<div class="m br">florentsantucci.ch</div>
</body></html>"""

if __name__ == "__main__":
    params = json.loads(open(sys.argv[1], encoding="utf-8").read())
    open(sys.argv[2], "w", encoding="utf-8").write(page(params))
