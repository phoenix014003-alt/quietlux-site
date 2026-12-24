import random,math,sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import Polygon
def flat(font,ch):
    gs=font.getGlyphSet();n=font.getBestCmap().get(ord(ch));
    if not n: return None,0
    p=DecomposingRecordingPen(gs);gs[n].draw(p);C=[];c=[]
    for op,a in p.value:
        if op=='moveTo': c=[a[0]]
        elif op=='lineTo': c.append(a[0])
        elif op=='qCurveTo':
            pts=list(a)
            if pts[-1] is None:
                pts=pts[:-1];m=((pts[-1][0]+pts[0][0])/2,(pts[-1][1]+pts[0][1])/2);c=[m];pts=pts+[m]
            p0=c[-1]
            for i in range(len(pts)-1):
                q=pts[i];e=pts[i+1] if i==len(pts)-2 else((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2)
                for t in(.25,.5,.75,1):c.append(((1-t)**2*p0[0]+2*t*(1-t)*q[0]+t*t*e[0],(1-t)**2*p0[1]+2*t*(1-t)*q[1]+t*t*e[1]))
                p0=e
        elif op=='curveTo':
            p0=c[-1];p1,p2,e=a
            for t in(.17,.33,.5,.67,.83,1):u=1-t;c.append(tuple(u**3*p0[i]+3*u*u*t*p1[i]+3*u*t*t*p2[i]+t**3*e[i] for i in(0,1)))
        elif op in('closePath','endPath'):C.append(c)
    return C,gs[n].width
def build(src,out,eps,jit,name='Wagcut',sq=1.0,grow=0,rot=2.2,seed=4):
    f=TTFont(src);u=f['head'].unitsPerEm;k=1000/u;R=random.Random(seed)
    G={'.notdef':TTGlyphPen(None).glyph(),'space':TTGlyphPen(None).glyph()};M={'.notdef':(500,0),'space':(250,0)};cm={32:'space'};order=['.notdef','space']
    caps='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    todo=[(c,c) for c in caps+"0123456789&.,!?'-/:+%’()"]+[(c.lower(),c) for c in caps]
    for ch,s in todo:
        C,w=flat(f,s)
        if C is None: continue
        polys=[Polygon([(x*k*sq,y*k) for x,y in c]).buffer(0) for c in C if len(c)>3]
        polys=[p for p in polys if p.area>200];polys.sort(key=lambda p:-p.area);shape=None
        for p in polys: shape=p if shape is None else shape.symmetric_difference(p)
        small=ch in ".,'’:-"
        shape=shape.buffer(grow,join_style=2);a=R.uniform(-rot,rot) if not small else 0
        gn='g%04x'%ord(ch);pen=TTGlyphPen(None);cx,cy=shape.centroid.x,shape.centroid.y;ca,sa=math.cos(math.radians(a)),math.sin(math.radians(a))
        for g in(getattr(shape,'geoms',[shape])):
            for i,ring in enumerate([g.exterior,*g.interiors]):
                e=eps*(.62 if small or i else 1);rr=Polygon(ring).simplify(e);pts=list(rr.exterior.coords)[:-1];j=jit*(.4 if small else 1)
                pts=[(x+R.uniform(-j,j),y+R.uniform(-j,j)) for x,y in pts];pts=[(cx+(x-cx)*ca-(y-cy)*sa,cy+(x-cx)*sa+(y-cy)*ca) for x,y in pts]
                q=Polygon(pts)
                if not q.is_valid: q=rr;pts=list(rr.exterior.coords)[:-1]
                ccw=q.exterior.is_ccw
                if (i==0)==ccw: pts=pts[::-1]
                pen.moveTo(tuple(map(round,pts[0])));[pen.lineTo(tuple(map(round,z))) for z in pts[1:]];pen.closePath()
        G[gn]=pen.glyph();M[gn]=(round(w*k*sq+grow*1.0),0);cm[ord(ch)]=gn;order.append(gn)
    P=TTGlyphPen(None)  # rupee, cut by hand
    for c in ([(30,716),(560,728),(548,610),(452,612),(462,566),(556,570),(546,462),(440,458),(398,366),(300,318),(560,-8),(352,-12),(66,300),(62,392),(214,398),(268,452),(34,446),(38,560),(284,566),(262,612),(26,604)],):
        P.moveTo(c[0]);[P.lineTo(q) for q in c[1:]];P.closePath()
    G['rupee']=P.glyph();M['rupee']=(590,0);cm[0x20B9]='rupee';order.append('rupee')
    fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(order);fb.setupCharacterMap(cm);fb.setupGlyf(G)
    M={g:(M[g][0],(G[g].xMin if hasattr(G[g],'xMin') and G[g].numberOfContours else 0)) for g in order}
    fb.setupHorizontalMetrics(M);fb.setupHorizontalHeader(ascent=900,descent=-200);fb.setupNameTable({'familyName':name,'styleName':'Regular'});fb.setupOS2(sTypoAscender=900,sTypoDescender=-200,usWinAscent=950,usWinDescent=250);fb.setupPost();fb.save(out)
    return len(order)
if __name__=='__main__':
    import glob
    for n,(e,j) in {'lilita-one':(26,9),'bowlby-one':(30,10),'dela-gothic-one':(28,9),'rubik-mono-one':(30,10)}.items():
        s=glob.glob(f'node_modules/@fontsource/{n}/files/{n}-latin-400-normal.woff2')[0]
        print(n,build(s,f'/tmp/{n}.ttf',e,j,name='W'+n.replace('-',''),grow=6))
