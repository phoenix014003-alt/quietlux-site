import sys,cv2,numpy as np,os
from PIL import Image
from scipy import ndimage as nd
from cut import matte
for k in ['palm','neon','cobalt','lagoon','sunset','crimson']:
    os.makedirs(f'site/s/{k}',exist_ok=True)
    M=[]
    for i in range(1,37):
        im=Image.open(f'/tmp/quietlux/img/{k}/{i:02d}.jpg').convert('RGB');m=np.asarray(matte(im));M.append((im,m))
    U=np.max([m for _,m in M],0);ys,xs=np.where(U>90);b=(max(0,xs.min()-4),max(0,ys.min()-4),min(im.width,xs.max()+4),min(im.height,ys.max()+4))
    for i,(im,m) in enumerate(M):
        a=np.clip((m.astype(float)-60)/130,0,1);o=im.copy();o.putalpha(Image.fromarray((a*255).astype(np.uint8)));o.crop(b).save(f'site/s/{k}/{i+1:02d}.webp',quality=80,alpha_quality=70,method=4)
    print(k,b,flush=True)
