import numpy as np,cv2
from scipy import ndimage as nd
B='/tmp/quietlux/img/sp/'
for k,thr in (('melt',9),('noirhood',22),('onyx',22),('ribbon',9),('vortex',8),('jade',14)):
    im=cv2.imread(B+k+'.jpg');h,w=im.shape[:2];lab=cv2.cvtColor(cv2.bilateralFilter(im,9,30,9),cv2.COLOR_BGR2LAB).astype(float)
    # background model: smooth light grey fitted from the top corners and sides
    s=np.zeros((h,w),bool);s[:int(h*.05)]=1;s[:int(h*.16),:int(w*.1)]=1;s[:int(h*.16),-int(w*.1):]=1
    y,x=np.mgrid[:h,:w];A=lambda y,x:np.stack([np.ones_like(x,float),x/w,y/h],-1)
    ref=np.median(lab[s],0);d=np.abs(lab-ref);near=(d[...,0]<thr*2.2)&(d[...,1]+d[...,2]<9)
    lbl,n=nd.label(near);ids=set(np.unique(np.r_[lbl[0],lbl[:int(h*.5),0],lbl[:int(h*.5),-1],lbl[-1]]))-{0};bg=np.isin(lbl,list(ids))
    m=np.full((h,w),cv2.GC_PR_FGD,np.uint8);m[bg]=cv2.GC_PR_BGD;m[nd.binary_erosion(bg,iterations=6)]=cv2.GC_BGD;m[nd.binary_erosion(~bg,iterations=40)]=cv2.GC_FGD
    bm,fm=np.zeros((1,65)),np.zeros((1,65));cv2.grabCut(im,m,None,bm,fm,5,cv2.GC_INIT_WITH_MASK)
    f=(m==1)|(m==3);f=nd.binary_opening(f,iterations=5);l,n=nd.label(f);f=l==1+np.argmax(nd.sum(f,l,range(1,n+1)));f=nd.binary_fill_holes(nd.binary_closing(f,iterations=6))
    a=cv2.GaussianBlur(nd.binary_erosion(f,iterations=1).astype(np.float32),(0,0),1.2);cv2.imwrite(k+'.png',np.dstack([im,(a*255).astype(np.uint8)]))
