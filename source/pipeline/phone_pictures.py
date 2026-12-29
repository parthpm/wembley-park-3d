"""Pictures at the size a phone shows them: python3 phone_pictures.py [name ...]   writes data/<name>-p.js beside data/<name>.js
Phones used to load the computer's pictures and make them smaller on arrival. Here that is done once, with a better filter than the browser's.
Everything that is no picture, or that a phone uses in full, goes over unchanged. Run it after any change to one of the files; the sizes below belong to the code that reads them."""
import sys,json,base64,io,gzip,os
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
R=os.path.dirname(os.path.abspath(__file__))+'/../../data/';X=ThreadPoolExecutor(4)
raw=lambda u:base64.b64decode(u.split(',')[1])
def small(u,size,q,aq=85):
    m=Image.open(io.BytesIO(raw(u)));b=io.BytesIO()
    if m.mode=='RGBA':m=m.convert('RGBa').resize(size,Image.BOX).convert('RGBA')  # colour counts as much as it covers; what is empty stays black
    else:m=m.convert('RGB').resize(size,Image.BOX)
    m.save(b,'WEBP',quality=q,alpha_quality=aq,method=6,exact=True);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
each=lambda f,L:list(X.map(f,L))
def tex(D):
    for s,u in zip(D['sky'],each(lambda s:small(s['img'],(1024,256) if s['k']=='blue' else (2048,512),90),D['sky'])):s['img']=u
def rider(D):D['tex']=small(D['tex'],(737,368),86,90)
def nature(D):D['bark']=each(lambda u:small(u,(256,256),82),D['bark'])
def rooms(D):
    D['a']=small(D['a'],(512,512),86)
    for q,u in zip(D['s'],each(lambda q:small(q[0],(256,256),84),D['s'])):q[0]=u
def faces(D):
    s=(179,146);D['face']=each(lambda u:small(u,s,86,90),D['face']);D['x'],D['y']=s
    h=D['hair'];D['hair']=dict(zip(h,each(lambda u:small(u,(256,256),80),h.values())));D['hw']=256
def crowd(D):D['crowd']=small(D['crowd'],(1680,840),82,90)
def match(D):
    # nobody comes nearer than the touchline: the close-up bodies stay at home, and a man is as tall as a thumbnail
    for a in D['av']:a['l']=a['l'][1:]
    t=D['tex']
    for k in('fb','ma','fa'):t[k]=small(t[k],(512,512),82)
    for k in('h0','h1','h2','h3','o1','o2','o3'):t[k]=small(t[k],(256,256),82,88)
W=dict(match=('WMATCH',match),tex=('WTEX',tex),rider=('WRIDER',rider),nature=('WNAT',nature),rooms=('WROOMS',rooms),faces=('WFACE',faces),crowd=('WMCROWD',crowd));z=lambda s:len(gzip.compress(s.encode(),6))
for n in sys.argv[1:] or W:
    v,f=W[n];s=open(R+n+'.js').read();k='window.'+v+'=';i=s.index(k);D=json.loads(s[i+len(k):s.rindex('}')+1]);f(D)
    o=s[:i]+k+json.dumps(D,separators=(',',':'),ensure_ascii=False)+s[s.rindex('}')+1:];open(R+n+'-p.js','w').write(o);print(f'{n:8} as sent {z(s)/1e6:.3f} -> {z(o)/1e6:.3f} MB')
