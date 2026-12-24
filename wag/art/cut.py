import cv2,numpy as np,onnxruntime as ort,glob,os,sys
D=glob.glob('/tmp/claude-tool-results/f1ca*')[0]+'/mcp-remote-devices-blob-'
S={'pugA':'1798094339682-pbdc4c','pugB':'1798094339682-o439ox','poodle':'1798094339682-orrmuo','misse':'1798094292483-jb93vp','dachs':'1798094339683-jfgwjc','manet':'1798094339683-axvs8u','pointer':'1798094339683-8t3hwu','bull':'1798094339683-g3voyy','lady':'1798094347664-9qkcmy','angora':'1798094347664-jm07ln','nap':'1798094347664-47g36b','tabby':'1798094347664-r3mfns','butter':'1798094347665-mowg6m','terrier':'1798094347665-1w5r1b','newf':'1798094347665-cgyueh','play':'1798094347665-btxrq9'}
def rd(k):
    im=cv2.imread(glob.glob(D+S[k]+'*')[0]);g=(im[:,:,1]>235)&(im[:,:,2]<140)&(im[:,:,0]<110)
    cols=np.where(g.mean(0)<.9)[0];rows=np.where(g[:,:200].mean(1)<.9)[0];return im[:rows.max()-2,:cols.max()-2]
ims={k:rd(k) for k in S};a,b=ims.pop('pugA'),ims.pop('pugB');w=min(a.shape[1],b.shape[1]);ims['pug']=np.vstack([a[:,:w],b[:,:w]])
s=ort.InferenceSession('/root/.u2net/isnet-general-use.onnx')
def mask(im):
    x=cv2.cvtColor(cv2.resize(im,(1024,1024),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB).astype(np.float32)/255-.5
    m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0];m=(m-m.min())/(m.max()-m.min());return cv2.resize(m,(im.shape[1],im.shape[0]))
if __name__=='__main__':
    T=[]
    for k,im in ims.items():
        m=mask(im);cv2.imwrite(f'{k}.png',im);cv2.imwrite(f'{k}.m.png',(m*255).astype(np.uint8));v=(im*m[...,None]+np.array([80,200,255])*(1-m[...,None])).astype(np.uint8);h=330;v=cv2.resize(v,(int(v.shape[1]*h/v.shape[0]),h));cv2.putText(v,k,(5,25),0,.8,(0,0,0),2);T.append(v)
    rows=[];r=[];w=0
    for v in T:
        if w+v.shape[1]>1700: rows.append(r);r=[];w=0
        r.append(v);w+=v.shape[1]
    rows.append(r);W=1700;cv2.imwrite('/tmp/cut.jpg',np.vstack([np.hstack(r+[np.zeros((330,max(0,W-sum(x.shape[1] for x in r)),3),np.uint8)])[:,:W] for r in rows]))
