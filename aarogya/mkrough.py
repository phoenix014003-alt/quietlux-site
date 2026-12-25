# 1) cut the headline font by hand: walk every outline and let the edge wander  2) brush and paper shapes for the interface
import math,random
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
def h(i,s):return (math.sin(i*127.1+s*311.7)*43758.5453)%1
def n1(x,s):i=math.floor(x);f=x-i;f=f*f*(3-2*f);return h(i,s)*(1-f)+h(i+1,s)*f
for src,dst in(('lens','lens'),('lens-rs','lens-rs')):
    f=TTFont(f'/tmp/al_v1/site/f/{src}.woff2');gs=f.getGlyphSet();cm={v:k for k,v in f.getBestCmap().items()}
    for gi,name in enumerate(f.getGlyphOrder()):
        g=f['glyf'][name]
        if g.numberOfContours==0:continue
        r=DecomposingRecordingPen(gs);gs[name].draw(r);cont=[];cur=None
        for op,a in r.value:
            if op=='moveTo':cur=[a[0]];cont.append(cur)
            elif op=='lineTo':
                p=cur[-1];q=a[0];L=math.dist(p,q);k=max(1,round(L/26));cur+= [(p[0]+(q[0]-p[0])*i/k,p[1]+(q[1]-p[1])*i/k) for i in range(1,k+1)]
            elif op=='qCurveTo':
                p=cur[-1];pts=list(a);on=[]
                for i in range(len(pts)-1):
                    c=pts[i];e=pts[i+1] if i==len(pts)-2 else((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);on.append((c,e))
                for c,e in on:
                    L=math.dist(p,c)+math.dist(c,e);k=max(2,round(L/26))
                    for i in range(1,k+1):t=i/k;cur.append(((1-t)**2*p[0]+2*t*(1-t)*c[0]+t*t*e[0],(1-t)**2*p[1]+2*t*(1-t)*c[1]+t*t*e[1]))
                    p=e
        pen=TTGlyphPen(None);w=f['hmtx'][name][0]
        for ci,c in enumerate(cont):
            if len(c)>1 and math.dist(c[0],c[-1])<2:c=c[:-1]
            N=len(c)
            if N<3:continue
            d=0;out=[]
            for i,(x,y) in enumerate(c):
                a,b=c[i-1],c[(i+1)%N];tx,ty=b[0]-a[0],b[1]-a[1];l=math.hypot(tx,ty) or 1;s=gi*7+ci;per=N
                ph=i/N;w1=(math.sin(ph*math.tau*3+s)*.5+math.sin(ph*math.tau*7+s*2.3)*.5)
                j=w1*4.2+(h(i,s)-.5)*9
                out.append((round(x-ty/l*j),round(y+tx/l*j)))
            # keep points as a soft curve: midpoints on, points off
            mid=lambda p,q:((p[0]+q[0])/2,(p[1]+q[1])/2)
            pen.moveTo(tuple(map(round,mid(out[-1],out[0]))))
            for i in range(N):pen.qCurveTo(out[i],tuple(map(round,mid(out[i],out[(i+1)%N]))))
            pen.closePath()
        f['glyf'][name]=pen.glyph();f['glyf'][name].recalcBounds(f['glyf']);f['hmtx'][name]=(w,f['glyf'][name].xMin)
    f['maxp'].recalc(f);f.flavor='woff2';f.save(f'site/f/{dst}.woff2')
random.seed(5)
def wob(W,H,r,a,seed,step=9,jit=.6):
    pts=[]
    def seg(x0,y0,x1,y1):
        L=math.hypot(x1-x0,y1-y0);k=max(2,int(L/step));[pts.append((x0+(x1-x0)*i/k,y0+(y1-y0)*i/k)) for i in range(k)]
    def arc(cx,cy,s):[pts.append((cx+r*math.cos(s+i/5*math.pi/2),cy+r*math.sin(s+i/5*math.pi/2))) for i in range(5)]
    m=a*1.5+1;seg(m+r,m,W-m-r,m);arc(W-m-r,m+r,-math.pi/2);seg(W-m,m+r,W-m,H-m-r);arc(W-m-r,H-m-r,0);seg(W-m-r,H-m,m+r,H-m);arc(m+r,H-m-r,math.pi/2);seg(m,H-m-r,m,m+r);arc(m+r,m+r,math.pi)
    o=[]
    for i,(x,y) in enumerate(pts):
        k=(n1(i*.23,seed)-.5)*2*a+(h(i,seed)-.5)*a*jit;k2=(n1(i*.23,seed+9)-.5)*2*a+(h(i,seed+4)-.5)*a*jit;o.append((x+k,y+k2))
    return o
def smooth(o):
    N=len(o);s='M%.1f %.1f'%((o[-1][0]+o[0][0])/2,(o[-1][1]+o[0][1])/2)
    for i in range(N):s+='Q%.1f %.1f %.1f %.1f'%(*o[i],(o[i][0]+o[(i+1)%N][0])/2,(o[i][1]+o[(i+1)%N][1])/2)
    return s+'Z'
def svg(n,W,H,b):open(f'site/i/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="none">{b}</svg>')
import os;os.makedirs('site/i',exist_ok=True)
# one loaded brush, pulled left to right: solid body, split bristles at both ends
def swash(n,W,H,seed):
    random.seed(seed);b=''
    rows=15
    for i in range(rows):
        t=i/(rows-1);y=H*(.05+.9*t);e=abs(t-.5)*2;x0=W*(.012+.035*e*e+random.random()*.022);x1=W*(1-.012-.05*e*e-random.random()*.05);hh=H/rows*1.7;s=random.random()*3
        b+=smooth([(x0,y-hh*.2),(x0+W*.03,y-hh*.55),(W*.3,y-hh*.6+math.sin(s)*.8),(W*.65,y-hh*.55+math.cos(s)*.8),(x1-W*.03,y-hh*.42),(x1,y),(x1-W*.04,y+hh*.36),(W*.6,y+hh*.55),(W*.3,y+hh*.6),(x0+W*.02,y+hh*.5),(x0-W*.004,y+hh*.15)])
    svg(n,W,H,f'<path d="{b}"/>')
swash('b1',300,80,3);swash('b2',300,80,11);swash('b3',160,80,21)
svg('sheet',600,760,f'<path d="{smooth(wob(600,760,5,2.6,3,7,1.2))}"/>');svg('sheet2',600,300,f'<path d="{smooth(wob(600,300,5,2.4,8,7,1.2))}"/>')
def ink(n,W,H,r,w,seed):
    a=wob(W,H,r,1.5,seed,12,.4);c=(W/2,H/2);q=[(c[0]+(x-c[0])*(1-2*(w+(n1(i*.3,seed+3)-.5)*w*1.1)/W),c[1]+(y-c[1])*(1-2*(w+(n1(i*.3,seed+3)-.5)*w*1.1)/H)) for i,(x,y) in enumerate(a)]
    svg(n,W,H,f'<path fill-rule="evenodd" d="{smooth(a)}{smooth(q)}"/>')
ink('k1',220,80,16,2.6,4);ink('k2',600,90,12,2.4,14);ink('k3',90,90,42,3,24)
