# people_pack.py <dump.json> <old wembley-people.js> <faces.js> <out dir>
# Splits the people into what the first picture needs (wembley-people.js: middle and far bodies, movements, small pictures)
# and what makes them finer once the ride has begun (wembley-people2a.js to 2d.js: near bodies, full pictures, normals), and packs both:
# whole numbers, differences between neighbours, high and low bytes apart, deflate.
# dump.json holds the finished meshes and measurements of every body, read from a running page (welded, lip ring removed, hair marked).
import sys,json,base64,io,zlib,gzip,struct,numpy as np
from PIL import Image
D=json.load(open(sys.argv[1]));s=open(sys.argv[2]).read();O=json.loads(s[s.index('{',s.index('window.WPPL')):s.rindex('}')+1]);f=open(sys.argv[3]).read();WF=json.loads(f[f.index('{'):f.rindex('}')+1]);OUT=sys.argv[4]+'/'
HEAD="// People: Microsoft Rocketbox avatars and motion capture, MIT licence, https://github.com/microsoft/Microsoft-Rocketbox\n// Packed by source/pipeline/people_pack.py\n"
ub=lambda s,t:np.frombuffer(base64.b64decode(s),t)
def zz(a):a=np.asarray(a,np.int32);a=((a+32768)&65535)-32768;return((a<<1)^(a>>31)).astype(np.uint32)&0xffff
def planes(a):a=np.asarray(a,np.uint32);return(a&255).astype(np.uint8).tobytes()+(a>>8).astype(np.uint8).tobytes()
def dl(a):a=np.asarray(a,np.int64);return zz(np.diff(a,prepend=0))
def octa(n):
    n=n/np.abs(n).sum(1,keepdims=True);x,y,z=n.T;m=y<0;X=np.where(m,(1-abs(z))*np.where(x<0,-1,1),x);Z=np.where(m,(1-abs(x))*np.where(z<0,-1,1),z);return np.stack([np.round(X*127),np.round(Z*127)],1).astype(np.int32)
def mesh(p,uv,oc,si,sw,c,ix,hair=None,skin=True):
    """p in 1/16000 m, uv 0-1, oc two signed bytes, up to four bones"""
    ix=np.asarray(ix).reshape(-1,3);seen={};order=[]
    for i in ix.ravel():
        if i not in seen:seen[i]=len(order);order.append(i)
    o=np.array(order);r=np.array([seen[i] for i in ix.ravel()]);hw=0;code=np.empty(len(r),np.int64)
    for k,i in enumerate(r):
        code[k]=hw-i
        if i==hw:hw+=1
    b=planes(code)
    for k in range(3):b+=planes(dl(p[o,k]))
    q=np.round(uv[o]*8191).astype(int)
    for k in range(2):b+=planes(dl(q[:,k]))
    for k in range(2):b+=(np.diff(oc[o,k],prepend=0)&255).astype(np.uint8).tobytes()
    b+=c[o].astype(np.uint8).tobytes()
    if skin:
        for k in range(4):b+=si[o,k].astype(np.uint8).tobytes()
        for k in range(3):b+=np.minimum(255,np.round(sw[o,k]/4)*4).astype(np.uint8).tobytes()
    else:b+=si[o,0].astype(np.uint8).tobytes()
    if hair is not None:b+=np.packbits(hair.astype(np.uint8),bitorder='little').tobytes()
    return b,len(o),len(ix)
def dumped(m,T=None):
    p=np.round(ub(m['position'],'<f4').reshape(-1,3)*16000).astype(int);n=ub(m['normal'],'<f4').reshape(-1,3);uv=ub(m['uv'],'<f4').reshape(-1,2);si=ub(m['skI'],'u1').reshape(-1,4).copy();sw=ub(m['skW'],'u1').reshape(-1,4).astype(int);c=ub(m['aC'],'<f4');ix=ub(m['i'],'<u2').astype(int)
    # strongest bone first; the last weight is what is left
    od=np.argsort(-sw,1,kind='stable');si=np.take_along_axis(si,od,1);sw=np.take_along_axis(sw,od,1);si[sw==0]=0;h=None
    if T is not None:
        ix=ix[:len(ix)-len(T)*4];k={}
        for a in np.array(T,int).reshape(-1,3):k[tuple(a)]=k.get(tuple(a),0)+1
        h=np.array([tuple(a) in k for a in ix.reshape(-1,3)]);assert h.sum()==len(T)//3,(h.sum(),len(T)//3)
    return mesh(p,uv,octa(n),si,sw,c,ix,h)
dt=np.dtype([('p','<i2',3),('uv','<u2',2),('n','i1',2),('si','u1',4),('sw','u1',3),('c','u1')])
def far(q):v=ub(q['v'],dt);return mesh(v['p'].astype(int),v['uv']/65535.,v['n'].astype(int),v['si'].astype(int),v['sw'].astype(int),v['c'].astype(int),ub(q['t'],'<u2').astype(int),skin=False)
raw=lambda u:base64.b64decode(u.split(',')[1]);pic=lambda u,m:Image.open(io.BytesIO(raw(u))).convert(m)
def webp(im,q,aq=80):b=io.BytesIO();im.save(b,'WEBP',quality=q,alpha_quality=aq,method=6,exact=True);return b.getvalue()
B=[];pos=0;size={}
def put(b,k):
    global pos;B.append(b);r=[pos,len(b)];pos+=len(b);size[k]=size.get(k,0)+len(zlib.compress(b,9));return r
J=dict(par=O['par'],ny=O.get('ny'),an={},av=[],face=dict(x=WF['x'],y=WF['y'],hw=WF['hw'],meta=WF['meta'],hair=list(WF['hair']),head=WF['head']))
for g,A in O['an'].items():
    q=np.round(ub(A['q'],'<i2').reshape(-1,22,4)/8).astype(int);n=len(q);b=b''.join(planes(dl(q[:,i,k])) for i in range(22) for k in range(4));J['an'][g]=dict(c=A['c'],hip=A['hip'],n=n,q=put(b,'moves'),h=put(b''.join(planes(dl(ub(A['h'],'<i2').reshape(-1,3)[:,k])) for k in range(3)),'moves'),f=put(ub(A['f'],'u1').tobytes(),'moves'),fn=len(ub(A['f'],'<i2')))
GX=6;GY=-(-len(O['av'])//GX);FC=Image.new('RGBA',(192*GX,128*GY));P2=[]
for i,(a,d) in enumerate(zip(O['av'],D)):
    assert a['n']==d['n'];t=pic(a['tex'],'RGBA');m=np.array(pic(a['msk'],'RGB'))
    lo,nv,nt=dumped(d['lo']);r=dict(n=a['n'],g=a['g'],b=a['b'],hg=d['hg'],lh=round(d['lh'],6),fc=d['uFc'],lm=d['uLm'],G=d['G'],h=put(ub(a['h'],'u1').tobytes(),'bones'),y=put(planes(dl(ub(a['y'],'<i2'))),'bones'),lo=put(lo,'middle')+[nv,nt])
    for k in('xl','xx'):b,nv,nt=far(a[k]);r[k]=put(b,'far')+[nv,nt]
    # which texels are skin and which are cloth or hair, four bits each
    mm=[np.array(Image.fromarray(m[...,k]).resize((288,192),Image.BOX)) for k in(0,1)];r['m']=put(((np.round(mm[0]/17).astype(np.uint8)<<4)|np.round(mm[1]/17).astype(np.uint8)).tobytes(),'masks')
    ch=[c.resize((576,384),Image.BOX) for c in t.split()];r['t']=put(webp(Image.merge('RGBA',ch),62,50),'pictures');FC.paste(t.convert('RGBa').resize((192,128),Image.LANCZOS).convert('RGBA'),(i%GX*192,i//GX*128));J['av'].append(r)
    b,nv,nt=dumped(d['md'],d['T']);z=zlib.compress(b,9);im=[raw(a[k]) for k in('tex','nrm','msk')];P2.append(dict(m=[len(z),nv,nt],i=[len(x) for x in im],z=base64.b64encode(z+b''.join(im)).decode()))
J['fc']=put(webp(FC,70,60),'pictures');z=zlib.compress(b''.join(B),9);J['z']=base64.b64encode(z).decode()
def out(n,t):open(OUT+n,'w').write(HEAD+t);b=(HEAD+t).encode();print(n,round(len(b)/1e6,2),'MB, on the wire',round(len(gzip.compress(b,6))/1e6,2))
js=lambda o:json.dumps(o,separators=(',',':'))
out('wembley-people.js','window.WPPL='+js(J)+';\n');[out(f'wembley-people2{"abcd"[k]}.js','Object.assign(window.WPPL2||(window.WPPL2={}),'+js({i:p for i,p in enumerate(P2) if i%4==k})+');\n') for k in range(4)];print({k:round(v/1e6,3) for k,v in size.items()},'near',sum(p['m'][0] for p in P2)/1e6)
