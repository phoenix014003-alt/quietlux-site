import cv2,numpy as np,glob,json,random,sys
sys.path.insert(0,'/home/claude/ww/art')
import cut
from shapely.geometry import Polygon,MultiPolygon
from shapely.ops import unary_union
OUT='/home/claude/ww/site/a/';R=random.Random(3)
N={'kibble':'1798094653115-fre4sd','leash':'1798094653115-gayj4y','harness':'1798094653116-39nn0i','jute':'1798094653116-y2rikl','post':'1798094653116-2vxxmu','plush':'1798094653116-9l043q','whiskas':'1798094653116-osvt2p','yarn':'1798094653116-j4s18h'}
def rp(id):
    im=cv2.imread(glob.glob(cut.D+id+'*')[0]);g=(im[:,:,1]>235)&(im[:,:,2]<150)&(im[:,:,0]<110);r=[i for i in range(im.shape[0]) if g[i,10]] or [im.shape[0]];c=[i for i in range(im.shape[1]) if g[10,i]] or [im.shape[1]];return im[:r[0]-3,:c[0]-3]
C={ # name: (threshold, add polys, cut polys, border)
'poodle':(.6,[],[[(832,285),(1100,230),(1100,720),(700,720),(770,470),(805,400)]]),
'manet':(.6,[[(0,690),(60,640),(260,600),(560,520),(700,520),(830,568),(884,640),(884,826),(600,856),(200,838),(20,792)]],[]),
'pointer':(.5,[[(738,6),(1204,6),(1204,330),(980,330),(955,250),(760,240),(738,150)]],[]),
'bull':(.62,[],[[(392,540),(470,515),(560,520),(588,600),(598,650),(500,720),(420,700),(400,600)],[(395,690),(520,690),(520,750),(418,748)],[(640,580),(720,560),(720,690),(690,640)],[(560,690),(720,684),(720,730),(560,730)]]),
'lady':(.5,[],[]),'angora':(.32,[[(640,600),(720,590),(740,650),(700,720),(660,690)]],[]),'nap':(.5,[],[]),'tabby':(.55,[],[]),'butter':(.7,[],[[(60,520),(150,560),(240,640),(360,700),(330,760),(40,760)]]),'terrier':(.5,[],[[(640,560),(774,560),(774,905),(700,905)]]),
'pug':(2,[[(350,104),(372,80),(440,66),(600,62),(722,98),(832,130),(902,190),(948,285),(942,385),(882,525),(842,640),(832,760),(850,832),(960,833),(1040,848),(1078,888),(1096,930),(1086,1050),(1062,1140),(1010,1185),(900,1180),(790,1150),(702,1112),(690,1070),(640,1000),(560,900),(530,868),(508,826),(236,822),(214,806),(238,700),(214,560),(170,470),(120,380),(103,290),(130,218),(200,158)]],[]),
'misse':(.5,[[(900,570),(955,530),(978,604),(1018,680),(1024,716),(984,729),(988,692),(944,628)],[(925,370),(1010,348),(1062,304),(1070,312),(1018,366),(925,396)]],[[(800,0),(1300,0),(1300,900),(1030,900),(1026,728),(1018,684),(978,606),(950,530),(930,450),(918,398),(928,366),(905,330),(800,300)],[(820,650),(905,600),(944,640),(984,692),(982,730),(1000,800),(820,800)]]),
'kibble':(.5,[],[]),'biscuit':(.5,[],[]),'kong':(.5,[],[]),'ball':(.5,[],[]),'leash':(.5,[],[]),'collar':(.5,[],[]),'plush':(.5,[],[]),'yarn':(.5,[],[]),'bowl':(.5,[],[]),
'harness':(.3,[[(370,690),(500,735),(855,730),(915,768),(912,812),(640,818),(560,880),(462,857),(490,812),(485,765),(400,722)]],[]),
'jute':(.5,[[(225,488),(305,494),(690,496),(780,488),(902,612),(920,782),(880,838),(700,844),(250,836),(100,812),(78,766),(110,612)]],[]),
'sherpa':(.5,[[(103,250),(150,160),(300,118),(520,113),(740,128),(862,148),(862,546),(480,555),(200,542),(143,500),(108,330)]],[]),
'post':(.5,[[(335,170),(450,180),(456,800),(336,790)],[(137,790),(170,742),(300,703),(520,700),(640,752),(656,800),(602,872),(420,906),(250,892),(150,842)]],[]),
'whiskas':(.5,[[(0,60),(80,25),(170,48),(330,185),(440,290),(478,400),(533,396),(505,590),(428,690),(434,722),(480,750),(610,778),(610,915),(230,915),(120,832),(55,720),(62,690),(110,652),(240,640),(180,600),(0,420)]],[]),
'donut':(.5,[[(100,330),(140,280),(230,240),(300,205),(320,212),(480,198),(620,184),(700,194),(752,260),(764,330),(742,396),(640,482),(500,518),(380,532),(230,522),(130,462),(103,400)]],[]),
'teaser':(.5,[[(252,46),(270,48),(300,6),(326,40),(345,90),(470,150),(547,133),(487,235),(482,290),(557,390),(542,440),(487,475),(482,537),(320,547),(215,539),(128,510),(118,470),(150,420),(163,300),(188,200),(250,130)]],[])}
def polyfill(p,s): m=np.zeros(s,np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255);return m
def bake(name,im,m,bd=None,ep=None,pivot=None,ext=1.0):
    h,w=im.shape[:2];S=max(w,h);bd=bd or S*.017;pad=int(bd*2.6);cs,_=cv2.findContours(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5))),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)[0:2]
    hi=_[0] if _ is not None else [];P=[Polygon(c[:,0]).buffer(0) for i,c in enumerate(cs) if len(c)>20 and hi[i][3]<0];H=[Polygon(c[:,0]).buffer(0) for i,c in enumerate(cs) if len(c)>20 and hi[i][3]>=0]
    big=max(p.area for p in P);g=unary_union([p for p in P if p.area>big*.03]);hs=[x for x in H if x.area>S*S*.004]
    if hs: g=g.difference(unary_union(hs))
    inner=g.buffer(S*.002).simplify(S*.0022).buffer(-S*.0035)
    o=g.buffer(bd,join_style=1).simplify(ep or S*.0085)
    outs=[o] if o.geom_type=='Polygon' else list(o.geoms)
    if len(outs)>1:o=unary_union([x.buffer(bd*.8) for x in outs]).buffer(-bd*.5).simplify(S*.0085);outs=[o] if o.geom_type=='Polygon' else [max(o.geoms,key=lambda x:x.area)]
    o=outs[0];x0,y0,x1,y1=[int(v) for v in(o.bounds[0]-3,o.bounds[1]-3,o.bounds[2]+4,o.bounds[3]+4)];W,Hh=x1-x0,y1-y0;sc=4
    def ras(G):
        q=np.zeros((Hh*2,W*2),np.uint8)
        for p in ([G] if G.geom_type=='Polygon' else G.geoms):
            cv2.fillPoly(q,[np.array([((a-x0)*2,(b-y0)*2) for a,b in p.exterior.coords],np.int32)],255)
            for i in p.interiors: cv2.fillPoly(q,[np.array([((a-x0)*2,(b-y0)*2) for a,b in i.coords],np.int32)],0)
        return cv2.resize(q,(W,Hh),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    ao,ai=ras(o),ras(inner);can=np.zeros((Hh,W,3),np.float32);sx,sy=max(0,x0),max(0,y0);ex,ey=min(w,x1),min(h,y1);src=cv2.copyMakeBorder(im,pad,pad,pad,pad,cv2.BORDER_REPLICATE)[y0+pad:y1+pad,x0+pad:x1+pad].astype(np.float32)
    src=np.clip((src-128)*1.06+134,0,255);pap=np.full((Hh,W,3),(226,243,253),np.float32);n=np.random.default_rng(1).normal(0,2.2,(Hh,W,1));pap+=n
    sh=np.clip(cv2.GaussianBlur(ai,(0,0),S*.004)-ai,0,1)[...,None];pap*=1-.28*sh
    rgb=pap*(1-ai[...,None])+src*ai[...,None];out=np.dstack([np.clip(rgb,0,255),ao*255]).astype(np.uint8)
    from PIL import Image
    Image.fromarray(cv2.cvtColor(out,cv2.COLOR_BGRA2RGBA)).save(OUT+name+'.webp',quality=86,method=6)
    d={'w':W,'h':Hh,'p':[[round((a-x0)/W,4),round((b-y0)/Hh,4)] for a,b in list(o.exterior.coords)[:-1]]}
    if o.interiors:d['i']=[[[round((a-x0)/W,4),round((b-y0)/Hh,4)] for a,b in list(i.coords)[:-1]] for i in o.interiors if Polygon(i).area>S*S*.003]
    if pivot:d['v']=[round((pivot[0]-x0)/W,4),round((pivot[1]-y0)/Hh,4)]
    d['o']=[x0,y0];return d
if __name__=='__main__':
    M={}
    for k,(t,add,sub) in C.items():
        if k in N: im=rp(N[k]);mm=cut.mask(im)
        else:
            f=k if glob.glob(f'art/{k}.png') else 'p_'+k;im=cv2.imread(f'art/{f}.png');mm=cv2.imread(f'art/{f}.m.png',0).astype(np.float32)/255
        m=((mm>t)*255).astype(np.uint8)
        if k=='leash':
            h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);red=(((h[:,:,0]<8)|(h[:,:,0]>172))&(h[:,:,1]>150)&(h[:,:,2]>90)).astype(np.uint8)*255;m=cv2.morphologyEx(red,cv2.MORPH_CLOSE,np.ones((13,13)))|polyfill([(436,712),(466,700),(516,735),(500,780),(470,782),(440,850),(420,868),(385,864),(380,835),(445,765)],m.shape)
        if k=='misse':
            im=im.copy();rng=np.random.default_rng(2)
            for poly,c0,c1 in((add[0],(118,160,188),(150,190,212)),(add[1],(140,186,212),(165,206,226))):
                pm=polyfill(poly,m.shape);pm=cv2.GaussianBlur(pm,(0,0),1.2).astype(np.float32)[...,None]/255;yy=np.linspace(0,1,im.shape[1])[None,:,None];ys,xs=np.where(pm[...,0]>.5);g=(np.mgrid[0:m.shape[0],0:m.shape[1]][0]-ys.min())/(np.ptp(ys)+1);col=np.array(c1)*(1-g[...,None])+np.array(c0)*g[...,None]
                dark=(im.astype(int).sum(2)<330)[...,None];col=col+cv2.GaussianBlur(rng.normal(0,30,(*m.shape,1)).astype(np.float32),(0,0),2.2)[...,None]*1.5;im=np.where(dark,(im*(1-pm)+col*pm),im).astype(np.uint8)
        for p in sub: m&=~polyfill(p,m.shape)
        for p in add: m|=polyfill(p,m.shape)
        if k=='terrier':
            hp=polyfill([(96,320),(125,90),(200,52),(300,62),(400,70),(540,50),(625,90),(668,200),(655,330),(610,430),(560,520),(430,566),(300,556),(200,545),(150,425)],m.shape);np_=polyfill([(180,440),(600,440),(640,600),(640,905),(60,905),(80,640),(150,520)],m.shape)
            M['terrierH']=bake('terrierH',im,m&hp,bd=13,pivot=(385,520));M['terrierB']=bake('terrierB',im,m&np_,bd=13,pivot=(385,520))
        if k=='lady':
            pp=polyfill([(40,600),(110,520),(180,455),(262,470),(300,548),(180,612),(150,700),(60,705)],m.shape);M['ladyP']=bake('ladyP',im,m&pp,bd=12,pivot=(255,515));bb=m&~polyfill([(30,600),(110,520),(172,470),(205,500),(215,560),(180,612),(150,710),(30,710)],m.shape);M['ladyB']=bake('ladyB',im,bb,bd=12,pivot=(255,515))
        M[k]=bake(k,im,m)
    M.pop('terrier',None)
    open('src/cuts.js','w').write('export const CUT='+json.dumps(M,separators=(',',':')))
    print({k:(v['w'],v['h'],len(v['p'])) for k,v in M.items()})
