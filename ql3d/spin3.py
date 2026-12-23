import sys,cv2,numpy as np,os
from PIL import Image
from scipy import ndimage as nd
from cut import matte
for k in ['cobalt']:
    os.makedirs(f'site/s/{k}',exist_ok=True)
    M=[]
    for i in range(1,37):
        im=Image.open(f'/tmp/quietlux/img/{k}/{i:02d}.jpg').convert('RGB');m=np.asarray(matte(im));M.append((im,m))
    U=np.max([m for _,m in M],0);ys,xs=np.where(U>90);b=(max(0,xs.min()-4),max(0,ys.min()-4),min(im.width,xs.max()+4),min(im.height,ys.max()+4))
    for i,(im,m) in enumerate(M):
        a=np.clip((m.astype(float)-60)/130,0,1);c=np.asarray(im).astype(float);S=nd.binary_opening(nd.binary_erosion(a>.55,iterations=2),iterations=2);H=S.shape[0];Y=np.arange(H)[:,None]/H
        mx=c.max(-1);mn=c.min(-1);sat=(mx-mn)/(mx+1);core=nd.binary_erosion(S,iterations=30);med=np.median(c[core&(sat>.55)&((c[...,2]>c[...,0]*1.6) if k=='cobalt' else (c[...,0]>c[...,2]*2.4))],0)
        seed=(sat>.25)&(Y>.62)&((c[...,0]>c[...,2]*1.05) if k=='cobalt' else (c[...,2]>c[...,0]*.75))&(mx>110);seed|=(k=='cobalt')&(c[...,1]>c[...,2]*.8)&(sat>.2)&(mx>90);seed|=(k=='cobalt')&(c[...,0]>c[...,2]*.7)&(sat>.25)&(mx>90);prot=nd.binary_dilation(nd.binary_opening(seed,iterations=1),iterations=24)
        X=np.arange(S.shape[1])[None];L=np.where(S.any(1),S.argmax(1),0)[:,None];R=np.where(S.any(1),S.shape[1]-1-S[:,::-1].argmax(1),0)[:,None];near=np.clip((62-np.minimum(X-L,R-X))/18,0,1)
        b2=med.min();t=np.clip((mn-b2*1.5-12)/(250-b2*1.5-12),0,1);t=nd.gaussian_filter(t*near*S*~prot,1.4)[...,None];u=np.clip((c-t*250)/np.maximum(1-t,.3),0,255);w=np.clip((t-.3)/.35,0,1);c=np.where(t>.02,u*(1-w)+med*(.95-.35*t)*w,c)
        ii=nd.distance_transform_edt(~nd.binary_erosion(S,iterations=2),return_distances=False,return_indices=True);c=c[ii[0],ii[1]];a=nd.gaussian_filter(S.astype(float),.8);o=Image.fromarray(c.astype(np.uint8));o.putalpha(Image.fromarray((a*255).astype(np.uint8)));o.crop(b).save(f'site/s/{k}/{i+1:02d}.webp',quality=80,alpha_quality=70,method=4)
    print(k,b,flush=True)
