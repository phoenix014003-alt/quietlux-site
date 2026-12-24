import sys,json;sys.path.insert(0,'/home/claude/ww/art')
from bake import *
def part(k,side):
    im0=cv2.imread(glob.glob(cut.D+'*-'+k+'-*')[0]);q=im0[:,:584] if side==0 else im0[:,593:]
    g=(q[:,:,1]>225)&(q[:,:,2]<160)&(q[:,:,0]<120);r=[i for i in range(q.shape[0]) if g[i,8:30].all()] or [q.shape[0]];c=[i for i in range(q.shape[1]) if g[8:30,i].all()] or [q.shape[1]];return q[:r[0]-3,:max(20,c[0]-3)].copy()
M={}
def go(n,im,m):M[n]=bake(n,im,m,bd=max(im.shape)*.014)
im=part('f8tb8x',0);m=polyfill([(80,560),(84,490),(58,430),(56,380),(75,320),(115,270),(190,240),(300,226),(390,240),(462,292),(508,370),(530,450),(542,545),(584,620),(584,876),(146,876),(150,780),(176,700),(200,668),(150,612),(100,590)],im.shape[:2]);go('raincoat',im,m)
im=part('55j84v',1);m=((cut.mask(im)>.5)*255).astype(np.uint8);m[386:]=0;m[338:,428:]=0;f=np.zeros_like(m);cv2.ellipse(f,(196,372),(36,32),12,0,360,255,-1);cv2.ellipse(f,(385,361),(40,36),-20,0,360,255,-1);m[384:,234:350]=0;m|=f;go('bear',im,m)
im=part('qcqfls',1);w=np.zeros(im.shape[:2],np.uint8);w[700:790,205:285]=255;im=cv2.inpaint(im,w,7,cv2.INPAINT_TELEA)
w[:]=0;w[200:228,200:296]=255;im=cv2.inpaint(im,w,4,cv2.INPAINT_TELEA);m=((cut.mask(im)>.5)*255).astype(np.uint8);go('flask',im,m)
p='/home/claude/ww/src/cuts.js';d=json.loads(open(p).read().split('=',1)[1]);d.update(M);d.pop('stone',0);open(p,'w').write('export const CUT='+json.dumps(d,separators=(',',':')))
from PIL import Image
o=Image.new('RGB',(1100,520),(255,224,179));x=0
for n in M:
    i=Image.open(OUT+n+'.webp');i=i.resize((int(i.width*500/i.height),500));o.paste(i,(x,8),i);x+=i.width+12
o.save('/tmp/b3.jpg')
