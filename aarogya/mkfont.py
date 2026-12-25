from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
import pathops,sys
F='node_modules/@fontsource-variable/archivo/files/archivo-%s-standard-normal.woff2'
def inst(s):
    f=TTFont(F%s);return instancer.instantiateVariableFont(f,{'wght':800,'wdth':125})
f=inst('latin');gs=f.getGlyphSet();cm=f.getBestCmap()
if len(sys.argv)>1:
    for ch in 'PRB':
        p=RecordingPen();gs[cm[ord(ch)]].draw(p);print(ch,gs[cm[ord(ch)]].width);[print('  ',a,b) for a,b in p.value]
    sys.exit()
def path(ch):
    p=pathops.Path();gs[cm[ord(ch)]].draw(p.getPen(glyphSet=gs));p.simplify();return p
def shape(cmds):
    p=pathops.Path();q=p.getPen()
    for c in cmds:getattr(q,c[0])(*c[1:])
    return p
def swoop(ch,sx,x1,yt,yb,rad):
    """the arm of the bowl dips into the stem: cut the counter's lower left corner down, and flow the underside out of the stem"""
    p=path(ch);T=yt-yb
    cut=shape([('moveTo',(sx,yt+40)),('lineTo',(sx,yt-T*.62)),('curveTo',(sx+8,yt-T*.10),(sx+rad*.45,yt),(x1,yt)),('lineTo',(x1,yt+40)),('closePath',)])
    fill=shape([('moveTo',(sx-30,yb+20)),('lineTo',(sx-30,yb-rad*.62)),('lineTo',(sx,yb-rad*.62)),('curveTo',(sx+6,yb-rad*.16),(sx+rad*.40,yb),(sx+rad*1.15,yb)),('lineTo',(sx+rad*1.15,yb+20)),('closePath',)])
    r=pathops.op(p,cut,pathops.PathOp.DIFFERENCE);
    if ch!='B':r=pathops.op(r,fill,pathops.PathOp.UNION)
    return r
def put(ch,p):
    n=cm[ord(ch)];g=TTGlyphPen(None);p.draw(Cu2QuPen(g,1.0,reverse_direction=False));w=f['hmtx'][n][0];f['glyf'][n]=g.glyph();f['glyf'][n].recalcBounds(f['glyf']);f['hmtx'][n]=(w,f['glyf'][n].xMin)
import json
P=json.load(open('swoop.json'))
for ch,a in P.items():put(ch,swoop(ch,*a))
def name(f,n):
    for r in list(f['name'].names):
        if r.nameID in(1,3,4,6,16,17,25):f['name'].removeNames(nameID=r.nameID)
    for i,v in((1,n),(3,n+' 1.0'),(4,n),(6,n.replace(' ',''))):f['name'].setName(v,i,3,1,0x409)
name(f,'Lens Display');f.flavor='woff2';f.save('site/f/lens.woff2')
from fontTools import subset
e=inst('latin-ext');s=subset.Subsetter();s.populate(unicodes=[0x20B9]);s.subset(e);name(e,'Lens Rupee');e.flavor='woff2';e.save('site/f/lens-rs.woff2')
