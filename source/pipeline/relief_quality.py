"""python3 relief_quality.py <relief.js as it was before> [quality 60]   writes data/relief.js (computers only: normals and roughness of the scanned surfaces)
Judged on lit surfaces, not on the picture files: brick from 1.3 m, paving from .7 m in low sun and in rain. Always start from the first version (git show a1ef58ab:data/relief.js), or losses add up.
A picture that would not get smaller stays as it was."""
import sys,json,base64,io,gzip,os
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__))+'/../../data/';s=open(sys.argv[1]).read();q=int(sys.argv[2]) if len(sys.argv)>2 else 60;K='window.WRELIEF=';i=s.index(K)+len(K);e=s.rindex(']')+1
def f(u):
    r=base64.b64decode(u.split(',')[1]);o=io.BytesIO();Image.open(io.BytesIO(r)).convert('RGB').save(o,'WEBP',quality=q,method=6);b=o.getvalue();return 'data:image/webp;base64,'+base64.b64encode(min(b,r,key=len)).decode()
t=s[:i]+json.dumps([f(u) for u in json.loads(s[i:e])],separators=(',',':'))+s[e:];open(R+'relief.js','w').write(t);print('as sent',len(gzip.compress(s.encode(),6)),'->',len(gzip.compress(t.encode(),6)))
