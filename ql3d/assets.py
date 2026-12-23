import numpy as np,cv2,json,onnxruntime as ort
from PIL import Image
from scipy import ndimage as nd
from cut import matte
from fix2 import biggest
B='/tmp/quietlux/img/sp/'
D=ort.InferenceSession('/tmp/midas.onnx',providers=['CPUExecutionProvider']);ip=D.get_inputs()[0].name
def depth(rgb):
    x=cv2.resize(rgb,(384,384),interpolation=cv2.INTER_AREA).astype(np.float32)/255;x=(x-[.485,.456,.406])/[.229,.224,.225];d=D.run(None,{ip:x.transpose(2,0,1)[None].astype(np.float32)})[0].squeeze();return cv2.resize(d,(rgb.shape[1],rgb.shape[0]),interpolation=cv2.INTER_CUBIC)
K=['palm','neon','lagoon','sunset','tee','cobalt','coral','crimson','fuchsia','jade','lime','melt','noirhood','noirtee','onyx','ribbon','saffron','sage','tangerine','teal','ultra','violet','vortex','wave']
GW,GH=112,140;meta={};buf=[]
rng=np.random.default_rng(1)
for k in K:
    I=np.asarray(Image.open(k+'.png').convert('RGBA')).astype(np.uint8).copy();H,W=I.shape[:2]
    al=I[...,3]
    if k not in K[:5]: # soften the straight photo edges into a fabric fold
        y=np.arange(H);c=lambda p:(10+7*np.sin(y/H*9+p)+5*np.sin(y/H*21+p*2))*W/720
        X=np.arange(W)[None];L=c(1.)[:,None];R=W-1-c(2.6)[:,None];e=np.clip((X-L)/3,0,1)*np.clip((R-X)/3,0,1)
        yy=np.arange(H)[:,None];xb=H-1-(8+6*np.sin(np.arange(W)/W*7))[None]*H/1200;e=e*np.clip((xb-yy)/3,0,1);al=(al*e).astype(np.uint8)
    ys,xs=np.where(al>40);p=6;y0,y1,x0,x1=max(0,ys.min()-p),min(H,ys.max()+p),max(0,xs.min()-p),min(W,xs.max()+p)
    I=I[y0:y1,x0:x1];al=al[y0:y1,x0:x1].copy();rgb=I[...,:3];h,w=al.shape;S=al>128
    if k in K[:5]: S=nd.binary_opening(nd.binary_erosion(S,iterations=max(2,round(h/420))),iterations=3);al=(cv2.GaussianBlur(S.astype(np.float32),(0,0),.9)*255).astype(np.uint8)
    # bleed colour outward so edges never show the studio
    idx=nd.distance_transform_edt(~nd.binary_erosion(S,iterations=4),return_distances=False,return_indices=True);rgb=rgb[idx[0],idx[1]]
    pad=int(.08*h);g=np.full((h+2*pad,w+2*pad,3),120,np.uint8);aa=(al/255.)[...,None];g[pad:-pad,pad:-pad]=(rgb*aa+120*(1-aa));d=depth(g)[pad:-pad,pad:-pad]
    lo,hi=np.percentile(d[S],[4,98]);d=np.clip((d-lo)/(hi-lo),-.2,1.15)
    dt=nd.distance_transform_edt(S)/h;q=np.clip(dt/.11,0,1);infl=np.sqrt(1-(1-q)**2)
    z=(d*.62+.38)*infl if k not in K[:5] else (d*.35+.65)*infl
    z=cv2.GaussianBlur(z.astype(np.float32),(0,0),h*.006)
    # normals: shape plus cloth detail from the photograph
    s=700/h;zs=cv2.resize(z,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);L=cv2.cvtColor(cv2.resize(rgb,(zs.shape[1],zs.shape[0]),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2LAB)[...,0].astype(np.float32)/255
    det=(L-cv2.GaussianBlur(L,(0,0),9));det=np.clip(det,-.12,.12)*(.35 if k in K[:5] else 1.)
    t=zs*700*.17+det*9;gx,gy=cv2.Sobel(t,cv2.CV_32F,1,0,ksize=3)/8,cv2.Sobel(t,cv2.CV_32F,0,1,ksize=3)/8;n=np.dstack([-gx,gy,np.ones_like(gx)]);n/=np.linalg.norm(n,axis=2,keepdims=True)
    Image.fromarray(((n*.5+.5)*255).astype(np.uint8)).resize((round(zs.shape[1]*.8),560)).save(f'site/g/{k}-n.webp',quality=80,method=6)
    hh=min(h,1100 if k in K[:5] else 1000);Image.fromarray(np.dstack([rgb,al])).resize((round(w*hh/h),hh),Image.LANCZOS).save(f'site/g/{k}.webp',quality=84,alpha_quality=80,method=6)
    Image.fromarray(np.dstack([rgb,al])).resize((round(w*520/h),520),Image.LANCZOS).save(f'site/g/{k}-s.webp',quality=80,method=6)
    # grid depth reads outside silhouette as zero
    buf.append((np.clip(cv2.resize(z,(GW,GH),interpolation=cv2.INTER_AREA),0,1.3)*20000).astype('<i2'));meta[k]=round(w/h,4)
np.stack(buf).tofile('site/g/depth.bin');json.dump({'order':K,'w':GW,'h':GH,'ar':meta},open('src_meta.json','w'))
