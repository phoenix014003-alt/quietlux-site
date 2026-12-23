import numpy as np,cv2
from scipy import ndimage as nd
from PIL import Image
B='/tmp/quietlux/img/sp/'
def biggest(f): l,n=nd.label(f);return l==1+np.argmax(nd.sum(f,l,range(1,n+1)))
def save(k,im,f): 
    a=cv2.GaussianBlur(nd.binary_erosion(f,iterations=1).astype(np.float32),(0,0),1.2);cv2.imwrite(k+'.png',np.dstack([im,(a*255).astype(np.uint8)]))
if __name__=='__main__':
    # jade: chroma
    im=cv2.imread(B+'jade.jpg');lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(float);f=np.hypot(lab[...,1]-128,lab[...,2]-128)>9;old=np.asarray(Image.open('jade.png'))[...,3]
    f=biggest(nd.binary_opening(nd.binary_closing(f,iterations=8),iterations=4));save('jade',im,nd.binary_fill_holes(f))
    from cut import matte
    for k in('noirtee','tee'):
        p='/tmp/quietlux/img/'+('sp/noirtee.jpg' if k=='noirtee' else 'g/p/tee.jpg');im=cv2.imread(p);m=np.asarray(matte(Image.open(p).convert('RGB')))
        print(k,im.shape);save(k,im,nd.binary_fill_holes(biggest(nd.binary_closing(m>30,iterations=6))))
    im=cv2.imread(B+'noirhood.jpg');cv2.imwrite('/tmp/nh.jpg',cv2.convertScaleAbs(im,alpha=2.2,beta=20))
    im=cv2.imread('melt.png',-1);im[:92,:,3]=0;cv2.imwrite('melt.png',im)
