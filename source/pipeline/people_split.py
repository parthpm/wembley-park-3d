"""python3 people_split.py split | join | fine
split: data/people.js keeps what everybody needs from the first picture on: movements, bones, the coarse bodies, the small pictures. What is seen from less than 17 m, the middle body and its pictures,
goes into a file per body: data/people1-<body>.js for computers, people1-<body>-p.js for phones. Phones get the picture at the size they show it (384 x 256) and, from data/people2a.js to 2d.js,
the fine normals and masks (288 x 192): four sheets below one another in one grey picture, because a colour picture would store them at half that size again.
fine: data/people2a.js to 2d.js, as people_pack.py writes them, become a file per body, data/people2-<body>.js, the same bytes; split and join read either.
join: one data/people.js again, for people_runs.mjs. Run split last, after people_pack.py, stillpack.py and people_runs.mjs."""
import sys,json,base64,io,gzip,zlib,os,numpy as np
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__))+'/../../data/';HEAD='// Microsoft Rocketbox avatars, MIT licence, https://github.com/microsoft/Microsoft-Rocketbox\n';K='window.WPPL=';F=R+'people.js'
s=open(F).read();i=s.index(K);D=json.loads(s[i+len(K):s.rindex('}')+1]);Z=zlib.decompress(base64.b64decode(D['z']));js=lambda o:json.dumps(o,separators=(',',':'));b64=lambda b:base64.b64encode(b).decode()
wire=lambda t:len(gzip.compress(t.encode(),6))
class Block:
    """slices of one block, put together anew: every [offset, length, ...] gets its new place"""
    def __init__(o):o.B=[];o.n=0
    def add(o,b):o.B.append(b);o.n+=len(b);return [o.n-len(b),len(b)]
    def done(o):return b64(zlib.compress(b''.join(o.B),9))
def repack(D,get):
    o=Block()
    for A in D['an'].values():
        for k in 'qhf':A[k]=o.add(get(A[k]))
    for a in D['av']:
        for k in('h','y','lo','xl','xx','m','t'):
            if k in a:a[k]=o.add(get(a[k]))+a[k][2:]
    D['fc']=o.add(get(D['fc']));D['z']=o.done()
def save(D):
    t=s[:i]+K+js(D)+';\n';open(F,'w').write(t);return wire(t)
cut=lambda r:Z[r[0]:r[0]+r[1]]
def fine():
    P={}
    for f in 'abcd':
        if os.path.exists(R+f'people2{f}.js'):t=open(R+f'people2{f}.js').read();P.update(json.loads(t[t.index('={}),')+5:t.rindex('}')+1]))
    for n in range(len(D['av'])):
        if str(n) not in P:t=open(R+f'people2-{n}.js').read();P[str(n)]=json.loads(t[t.index(']=')+2:t.rindex('}')+1])
    return P
if sys.argv[1]=='fine':
    P=fine();w=0
    for n,q in P.items():t=HEAD+f'(window.WPPL2??={{}})[{n}]={js(q)};\n';open(R+f'people2-{n}.js','w').write(t);w+=wire(t)
    [os.remove(R+f'people2{f}.js') for f in 'abcd' if os.path.exists(R+f'people2{f}.js')];print(len(P),'files, as sent',w)
elif sys.argv[1]=='split':
    assert 'lo' in D['av'][0],'split already';half=lambda a:np.asarray(Image.fromarray(a).resize((288,192),Image.BOX));P2={};pc=ph=0
    def webp(m,q,aq=80):b=io.BytesIO();m.save(b,'WEBP',quality=q,alpha_quality=aq,method=6,exact=True);return b.getvalue()
    P2=fine()
    for n,a in enumerate(D['av']):
        lo=a.pop('lo');mesh=zlib.compress(cut(lo),9);t=cut(a.pop('t'))
        def out(name,parts):
            j=HEAD+f'(window.WPPL1??={{}})[{n}]={{"m":[{len(mesh)},{lo[2]},{lo[3]}],"i":{js([len(p) for p in parts])},"z":"{b64(mesh+b"".join(parts))}"}};\n';open(R+name,'w').write(j);return wire(j)
        pc+=out(f'people1-{n}.js',[t])
        q=P2[str(n)];b=base64.b64decode(q['z']);at=q['m'][0]+q['i'][0];S=[]
        for l in q['i'][1:]:x=np.asarray(Image.open(io.BytesIO(b[at:at+l])).convert('RGB'));S+=[half(x[...,0]),half(x[...,1])];at+=l
        small=Image.open(io.BytesIO(t)).convert('RGBa').resize((384,256),Image.BOX).convert('RGBA');ph+=out(f'people1-{n}-p.js',[webp(small,78),webp(Image.fromarray(np.vstack(S)).convert('RGB'),60)])
    repack(D,cut);print('people.js as sent',wire(s),'->',save(D),' a file per body: computers',pc,' phones',ph)
else:
    M={}
    for n,a in enumerate(D['av']):
        t=open(R+f'people1-{n}.js').read();q=json.loads(t[t.index(']=')+2:t.rindex('}')+1]);b=base64.b64decode(q['z']);x=zlib.decompress(b[:q['m'][0]]);M[n,'lo']=x;M[n,'t']=b[q['m'][0]:];a['lo']=[(n,'lo'),len(x)]+q['m'][1:];a['t']=[(n,'t'),q['i'][0]]
    repack(D,lambda r:M[r[0]] if isinstance(r[0],tuple) else cut(r));print('joined, as sent',save(D))
