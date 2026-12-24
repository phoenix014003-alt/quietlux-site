from cut import *
P={'kibble':'1798094505398-zs2osx','biscuit':'1798094505398-8623z7','kong':'1798094505398-58xfl4','ball':'1798094505398-a7ztq4','leash':'1798094505398-iy0vv4','collar':'1798094505399-4wvbjs','harness':'1798094505399-ytk9am','jute':'1798094505399-w4614n','sherpa':'1798094514957-ag62by','post':'1798094514957-fxhogd','bowl':'1798094514957-0yqrvh','whiskas':'1798094514957-tygke9','teaser':'1798094514957-r2nvjh','plush':'1798094514957-j31oqe','yarn':'1798094514958-hcdtns','donut':'1798094514958-ojnqt2'}
def rp(k):
    im=cv2.imread(glob.glob(D+P[k]+'*')[0]);g=(im[:,:,1]>235)&(im[:,:,2]<150)&(im[:,:,0]<110);r=np.where(~g[:,10])[0].max();c=np.where(~g[10])[0].max()
    r=[i for i in range(im.shape[0]) if g[i,10]][0] if g[:,10].any() else r+1;c=[i for i in range(im.shape[1]) if g[10,i]][0] if g[10].any() else c+1
    return im[:r-3,:c-3]
T=[]
for k in P:
    im=rp(k);m=mask(im);cv2.imwrite(f'p_{k}.png',im);cv2.imwrite(f'p_{k}.m.png',(m*255).astype(np.uint8));v=(im*m[...,None]+np.array([80,200,255])*(1-m[...,None])).astype(np.uint8);h=300;v=cv2.resize(v,(int(v.shape[1]*h/v.shape[0]),h));cv2.putText(v,k,(5,25),0,.8,(0,0,0),2);T.append(v)
rows=[];r=[];w=0
for v in T:
    if w+v.shape[1]>1500: rows.append(r);r=[];w=0
    r.append(v);w+=v.shape[1]
rows.append(r);W=1500;cv2.imwrite('/tmp/prod.jpg',np.vstack([np.hstack(r+[np.zeros((300,max(0,W-sum(x.shape[1] for x in r)),3),np.uint8)])[:,:W] for r in rows]))
