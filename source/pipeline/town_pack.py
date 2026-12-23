"""data/data.js, readable or packed: python3 town_pack.py pack | open
pack: outlines, roofs, lines, rails and the ground go into one deflated block (WEMBLEY.z): whole numbers, differences between neighbours, low bytes first and high bytes after.
open: the readable form again, which bake2.py writes and fix_buildings.py and blender_scene.py read. Both ways every number comes back exactly the same: src/00a_town.js divides whole tenths by ten,
which gives the very number that reading the text gave. pack proves it with node before it writes."""
import sys,json,base64,zlib,gzip,os,subprocess,tempfile,numpy as np
R=os.path.dirname(os.path.abspath(__file__));F=R+'/../../data/data.js';s=open(F).read();K='window.WEMBLEY='
i=s.index(K)+len(K);D,e=json.JSONDecoder().raw_decode(s[i:]);head=s[:i];js=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
if 'ter.b64="' in s:D['ter']['b64']=s[s.index('ter.b64="')+9:s.rindex('"')]
def ints(a,k):
    q=[round(v*k) for v in a];assert all(x/k==v for x,v in zip(q,a)),a;return q
def pack():
    S=[]                                                    # streams, in the order 00a_town.js reads them
    def put(a):
        a=np.asarray(a,np.int64);assert not len(a) or abs(a).max()<32768;S.append(((a<<1)^(a>>63))&0xffff)
    def paths(L,st,k=10):
        """many lists of points, st numbers a point: how long each is; where each begins, seen from where the last began; the steps"""
        n=[];a=[[] for _ in range(st)];b=[[] for _ in range(st)];p=[0]*st
        for l in L:
            q=ints(l,k);assert len(q)%st==0;n.append(len(q)//st)
            for j in range(st):
                c=q[j::st]
                if c:a[j].append(c[0]-p[j]);p[j]=c[0];b[j]+=np.diff(c).tolist()
        put(n);put(sum(a,[]));put(sum(b,[]))
    B=D['B'];paths([b.pop('p') for b in B],2);H=[b.pop('h') for b in B];put([len(h) for h in H]);paths([q for h in H for q in h],2)
    r=[b['rf'] for b in B if 'rf' in b];paths([q.pop('v') for q in r],3);T=[q.pop('t') for q in r];put([len(t) for t in T])
    c=[]                                                    # corners of a triangle: how far below the highest number so far
    for t in T:
        h=0
        for v in t:c.append(h-v);h=max(h,v+1)
    put(c)
    A=D['areas'];paths([a.pop('p') for a in A],2);H=[a.pop('h') for a in A];put([len(h) for h in H]);paths([q for h in H for q in h],2)
    paths([l.pop('p') for l in D['lines']],2);C=D.pop('chains');put([len(C)]);paths(C,3)
    t=D['ter'];g=np.frombuffer(base64.b64decode(t.pop('b64')),'<i2').astype(np.int64).reshape(t['nz'],t['nx']);u=np.pad(g,((1,0),(1,0)));d=u[1:,1:]-u[:-1,1:]-u[1:,:-1]+u[:-1,:-1];put(d.ravel())
    b=b''.join((q&255).astype(np.uint8).tobytes()+(q>>8).astype(np.uint8).tobytes() for q in S);D['z']=[[len(q) for q in S],base64.b64encode(zlib.compress(b,9)).decode()];return head+js(D)+';\n'
OPEN="""const fs=require('fs'),[,f,u]=process.argv;globalThis.window=globalThis;globalThis.Q=new Map();eval(fs.readFileSync(f,'utf8'));
(async()=>{await(Object.getPrototypeOf(async()=>{}).constructor('D',fs.readFileSync(u,'utf8')))(WEMBLEY);const D=WEMBLEY;const t=D.ter;t.b64=Buffer.from(t.th.buffer).toString('base64');delete t.th;fs.writeSync(1,JSON.stringify(D))})()"""
def opened(text):
    with tempfile.NamedTemporaryFile('w',suffix='.js') as a:
        a.write(text);a.flush();r=subprocess.run(['node','-e',OPEN,a.name,R+'/../src/00a_town.js'],capture_output=True,text=True)
        if r.returncode or not r.stdout:raise SystemExit('open: '+r.stderr[:900])
        return json.loads(r.stdout)
z=lambda s:len(gzip.compress(s.encode(),6))
if sys.argv[1]=='pack':
    assert 'z' not in D,'packed already';W=json.loads(js(D));o=pack();got=opened(o)
    def same(a,b,w=''):
        if isinstance(a,dict):assert a.keys()==b.keys(),(w,a.keys()^b.keys());[same(a[k],b[k],w+'.'+k) for k in a]
        elif isinstance(a,list):assert len(a)==len(b),(w,len(a),len(b));[same(x,y,w+f'[{n}]') for n,(x,y) in enumerate(zip(a,b))]
        else:assert a==b,(w,a,b)
    same(W,got);open(F,'w').write(o);print(f'the same number for number; as sent {z(s)} -> {z(o)}')
else:
    D=opened(s);t=D['ter'].pop('b64');open(F,'w').write(head+js(D)+';\nwindow.WEMBLEY.ter.b64="'+t+'";');print('open')
