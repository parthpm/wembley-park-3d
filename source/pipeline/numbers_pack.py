"""python3 numbers_pack.py pack|open [far] [life]
Lists of 16-bit numbers in data/far.js and data/life.js, packed field by field: all heights together, all first corners, all steps from corner to corner. Each as low bytes, then high bytes, one deflated block.
NUMS in src/00a_town.js reads it; src/04b_far.js and src/17f_l1_pose.js put the lists together as they were. pack reads its own work back and compares every byte before it writes; open undoes it."""
import sys,json,base64,zlib,gzip,os,numpy as np
R=os.path.dirname(os.path.abspath(__file__))+'/../../data/';b64=lambda b:base64.b64encode(b).decode();raw=lambda s:np.frombuffer(base64.b64decode(s),'<i2').astype(np.int64)
wrap=lambda a:((np.asarray(a,np.int64)+32768)&65535)-32768;step=lambda a:np.diff(a,prepend=0)
class Out:
    def __init__(o):o.S=[]
    def put(o,a):a=wrap(a);z=((a<<1)^(a>>63))&0xffff;o.S.append((len(a),(z&255).astype(np.uint8).tobytes()+(z>>8).astype(np.uint8).tobytes()))
    def done(o):return [[n for n,_ in o.S],b64(zlib.compress(b''.join(b for _,b in o.S),9))]
class In:
    def __init__(o,z):o.N=iter(z[0]);o.b=np.frombuffer(zlib.decompress(base64.b64decode(z[1])),np.uint8).astype(np.int64);o.at=0
    def get(o):n=next(o.N);v=o.b[o.at:o.at+n]|o.b[o.at+n:o.at+2*n]<<8;o.at+=2*n;return (v>>1)^-(v&1)
def grid(a,w):g=a.reshape(-1,w);u=np.pad(g,((1,0),(1,0)));return (u[1:,1:]-u[:-1,1:]-u[1:,:-1]+u[:-1,:-1]).ravel()
ungrid=lambda d,w:np.cumsum(np.cumsum(d.reshape(-1,w),0),1).ravel()
back=lambda a:b64(wrap(a).astype('<i2').tobytes())
def lines(o,v,head,extra=None):
    """records of `head` numbers, extra(h) numbers more, then as many corners as the low byte of the first says"""
    H=[];K=[];A=[];D=[];i=0
    while i<len(v):
        h=v[i:i+head];i+=head;H.append(h)
        if extra and extra(h):K.append(v[i:i+4]);i+=4
        m=int(h[0])&(255 if extra else 65535);p=v[i:i+2*m].reshape(-1,2);assert m and len(p)==m;i+=2*m;A.append(p[0]);D.append(np.diff(p,axis=0))
    for M,st in((H,(0,0,1,0,0,1)),(K,(1,1,0,0))):
        if M:M=np.array(M);[o.put(step(M[:,j]) if st[j] else M[:,j]) for j in range(M.shape[1])]
    A=np.array(A);D=np.concatenate(D);[o.put(step(A[:,j])) for j in(0,1)];[o.put(D[:,j]) for j in(0,1)]
def unlines(q,head,extra=None):
    H=[np.cumsum(x) if s else x for x,s in((q.get(),s) for s in (0,0,1,0,0,1)[:head])];K=[np.cumsum(x) if s else x for x,s in((q.get(),s) for s in (1,1,0,0))] if extra else None
    A=[np.cumsum(q.get()) for _ in(0,1)];D=[q.get() for _ in(0,1)];o=[];k=d=0
    for i in range(len(H[0])):
        h=[wrap(x[i]) for x in H];o+=h
        if extra and extra(h):o+=[x[k] for x in K];k+=1
        m=int(h[0])&(255 if extra else 65535);x,y=A[0][i],A[1][i];o+=[x,y]
        for e in range(m-1):x+=D[0][d];y+=D[1][d];d+=1;o+=[x,y]
    return np.array(o)
kind=lambda h:int(h[1])&255
def far(D):
    o=Out();O=D['o'];lines(o,raw(D.pop('b')),6,kind);lines(o,raw(D.pop('r')),2);t=raw(D.pop('t')).reshape(-1,3);[o.put(t[:,j]) for j in range(3)];o.put(grid(raw(D.pop('ter')),D['nx']));o.put(grid(raw(O.pop('h')),O['nx']))
    u=np.frombuffer(base64.b64decode(D.pop('u')),np.uint8).astype(np.int64);assert len(u)%2==0;o.put(u[::2]|u[1::2]<<8);D['z']=o.done()
def unfar(D):
    q=In(D.pop('z'));O=D['o'];D['b']=back(unlines(q,6,kind));D['r']=back(unlines(q,2));D['t']=back(np.stack([q.get() for _ in range(3)],1).ravel());D['ter']=back(ungrid(q.get(),D['nx']));O['h']=back(ungrid(q.get(),O['nx']));D['u']=back(q.get())
def life(D):
    o=Out();q=raw(D.pop('q')).reshape(-1,88);o.put(np.diff(q,axis=0,prepend=0).T.ravel());h=raw(D.pop('h')).reshape(-1,3);o.put(np.diff(h,axis=0,prepend=0).T.ravel());D['z']=o.done()
def unlife(D):
    i=In(D.pop('z'))
    for k,s in(('q',88),('h',3)):D[k]=back(np.cumsum(i.get().reshape(s,-1),1).T.ravel())
W=dict(far=('WEMBLEY_FAR',far,unfar),life=('WLIFE',life,unlife));wire=lambda t:len(gzip.compress(t.encode(),6));js=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
for n in sys.argv[2:] or W:
    v,f,uf=W[n];s=open(R+n+'.js').read();k='window.'+v+'=';i=s.index(k)+len(k);e=s.rindex('}')+1;D=json.loads(s[i:e])
    if sys.argv[1]=='pack':assert 'z' not in D,'packed already';f(D);C=json.loads(js(D));uf(C);assert C==json.loads(s[i:e]),'does not come back the same'
    else:uf(D)
    o=s[:i]+js(D)+s[e:];open(R+n+'.js','w').write(o);print(n,'as sent',wire(s),'->',wire(o))
