# Regenerates the rose wall (assets/images/flower-left.svg / flower-right.svg). Run: python3 tools/make_flower_wall.py
# Tweak PALETTES, STEP or SIZE to change the look. Each rose is a <use> of a few hand-built rose symbols, so files stay small.
import math, random
PALETTES = [  # dark, mid, light, outline  (white is listed 3x so it appears more often, like the reference)
 ("#e4d6c8","#f7f0e6","#fffbf4","#bba996"),("#e4d6c8","#f7f0e6","#fffbf4","#bba996"),("#e4d6c8","#f7f0e6","#fffbf4","#bba996"),
 ("#d9708f","#f19ab3","#fbc6d3","#b94d70"),("#d9708f","#f19ab3","#fbc6d3","#b94d70"),("#cf5f82","#e8829f","#f6b3c4","#a8425f"),
 ("#c0694f","#dc8f74","#efb89f","#9a4a36"),("#c0694f","#dc8f74","#efb89f","#9a4a36"),("#cc7a62","#e6a28a","#f4c8b4","#a35a44")]
W,H,STEP=1000,1360,74
def symbol(i,pal,rng):
    d,m,l,line=pal
    s=[f'<g id="r{i}"><circle r="1" fill="{d}" stroke="{line}" stroke-width=".04"/>']
    for k in range(5):
        s.append(f'<ellipse cx=".5" rx=".55" ry="{rng.uniform(.38,.48):.2f}" fill="{m}" stroke="{line}" stroke-width=".035" transform="rotate({k*72+rng.uniform(-10,10):.0f})"/>')
    s.append(f'<circle r=".58" fill="{m}" stroke="{line}" stroke-width=".035"/>')
    for k in range(4):
        s.append(f'<ellipse cx=".26" rx=".34" ry=".28" fill="{l}" stroke="{line}" stroke-width=".03" transform="rotate({k*90+30+rng.uniform(-15,15):.0f})"/>')
    pts=" ".join(f"{.3*t/40*math.cos(t/40*20):.3f},{.3*t/40*math.sin(t/40*20):.3f}" for t in range(41))
    s.append(f'<polyline points="{pts}" fill="none" stroke="{line}" stroke-width=".04" stroke-linecap="round"/></g>')
    return "".join(s)
def make(seed,path):
    rng=random.Random(seed); syms="".join(symbol(i,p,rng) for i,p in enumerate(PALETTES))
    pos=[(x+rng.uniform(-22,22),y+rng.uniform(-22,22)) for y in range(-30,H+60,STEP) for x in range(-30,W+60,STEP)]
    rng.shuffle(pos)
    uses="".join(f'<use href="#r{rng.randrange(len(PALETTES))}" transform="translate({x:.0f} {y:.0f}) rotate({rng.randrange(360)}) scale({rng.uniform(58,88):.0f})"/>' for x,y in pos)
    open(path,"w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><defs>{syms}</defs><rect width="{W}" height="{H}" fill="#b86a7e"/>{uses}</svg>')
make(7,"assets/images/flower-left.svg"); make(21,"assets/images/flower-right.svg")
