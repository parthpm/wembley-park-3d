import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import numpy as np,io,base64,json
from PIL import Image
from scipy import ndimage as nd
P=ROOT+'';out=[]
for k in(0,1):
  c=np.asarray(Image.open(f'pack/card{k}_c.png').convert('RGBA')).astype(float);y,x=np.mgrid[0:512,0:512];cy,cx=((330,150),(260,330))[k];rng=np.random.default_rng(k)
  n=nd.gaussian_filter(rng.normal(size=(512,512)),22);n/=n.std();a=c[...,3]*(np.hypot(x-cx,y-cy)+n*26<205);m=np.dstack([c[...,:3],a]).astype(np.uint8)[max(0,cy-256):cy+256,max(0,cx-256):cx+256];q=np.asarray(Image.fromarray(m).resize((512,512))).astype(float);al=q[...,3:]/255;w=nd.gaussian_filter(al[...,0],6)+1e-3;bl=np.dstack([nd.gaussian_filter(q[...,i]*al[...,0],6)/w for i in range(3)]);q[...,:3]=q[...,:3]*al+bl*(1-al)
  b=io.BytesIO();Image.fromarray(q.clip(0,255).astype(np.uint8)).save(b,'WEBP',quality=86,exact=True);out.append('data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode())
s=open(P+'data/tex.js').read()
if '"card":' not in s:s=s[:s.rindex('};')]+',"card":'+json.dumps(out)+'};';open(P+'data/tex.js','w').write(s)
