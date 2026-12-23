import onnxruntime as ort,numpy as np,glob,os
from PIL import Image
S=ort.InferenceSession('/tmp/isnet.onnx',providers=['CPUExecutionProvider']);inp=S.get_inputs()[0].name
def matte(im):
    a=np.asarray(im.convert('RGB').resize((1024,1024),Image.LANCZOS),np.float32)/255-.5
    m=S.run(None,{inp:a.transpose(2,0,1)[None]})[0][0,0];m=(m-m.min())/(m.max()-m.min());return Image.fromarray((m*255).astype(np.uint8)).resize(im.size,Image.LANCZOS)
if __name__=='__main__':
    B='/tmp/quietlux/img/'
    for k in ['palm','neon','lagoon','sunset','tee']+[os.path.basename(f)[:-4] for f in sorted(glob.glob(B+'sp/*.jpg'))]:
        f=B+('g/p/' if os.path.exists(B+f'{k}/01.jpg') and not os.path.exists(B+f'sp/{k}.jpg') else 'sp/')+k+'.jpg'
        im=Image.open(f).convert('RGB');m=matte(im);o=im.copy();o.putalpha(m);o.save(f'/home/claude/qx/{k}.png');print(k,im.size,flush=True)
