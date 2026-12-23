"""Draw a family of projected torus knots as smooth cubic curves."""
from pathlib import Path
from math import pi, sin, cos
svg = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
<defs>
<linearGradient id="g" x2=".83" y2=".84">
<stop stop-color="#85fff0"/><stop offset=".34" stop-color="#35deca"/>
<stop offset=".65" stop-color="#4bbce3"/><stop offset="1" stop-color="#425ea9"/>
</linearGradient>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#315769"/></pattern>
</defs>
<circle cx="300" cy="300" r="280" fill="url(#dots)" opacity=".55"/>
<g fill="none" stroke="#234554"><circle cx="300" cy="300" r="258"/><circle cx="300" cy="300" r="220" stroke-dasharray="3 7"/>
<path d="M300 20v560M20 300h560" stroke-dasharray="2 8"/></g>
<g fill="none" stroke="url(#g)" stroke-width="1.25" transform="rotate(-22 300 300)">''']
def point(t,u):
    r = 133 + 55*cos(3*t+u) + 36*u
    return complex(300+r*cos(2*t),300+r*sin(2*t)*.94+72*sin(3*t+u))
def xy(z):
    return f'{z.real:.1f} {z.imag:.1f}'
for j in range(50):
    u = j/49*2.4-.85
    pts = [point(i*pi/12,u) for i in range(24)]
    d = 'M'+xy(pts[0])
    for i,b in enumerate(pts):
        a,c,f = pts[i-1],pts[(i+1)%24],pts[(i+2)%24]
        d += 'C' + ' '.join(map(xy,(b+(c-a)/6,c-(f-b)/6,c)))
    svg.append(f'<path d="{d}Z"/>')
svg.append('</g></svg>')
(Path(__file__).resolve().parent.parent/'field.svg').write_text('\n'.join(svg),encoding='utf8')
