# split.py <folder with the full files> <output folder>
# Takes what the packers write (cars, nature, kit, rider) and cuts it in two: what the first picture needs, and what can follow while you ride.
#   wembley-cars.js      middle versions of every vehicle, their exact bounds, seated people at half size
#   wembley-car-<k>.js   body and wheel of one vehicle, seen from less than 40 m
#   wembley-seats.js     seated people, full size
#   wembley-nature.js    leaves and plants at half size, bark          wembley-nature2.js   the full sheets
#   wembley-kit.js       glove, sleeve, arm                            wembley-drone.js     the drone
#   wembley-rider.js     the rider: each frame stored as the difference from where the last two frames were heading
import sys,re,json,zlib,base64,io
import numpy as np
from PIL import Image
S,O=sys.argv[1:3];rd=lambda n:open(f'{S}/wembley-{n}.js').read();b64=lambda b:base64.b64encode(b).decode();raw=base64.b64decode
z=lambda *a:b64(min((zlib.compress(b''.join(x.tobytes() for x in a),9,),(lambda c:c.compress(b''.join(x.tobytes() for x in a))+c.flush())(zlib.compressobj(9,8,15,9))),key=len))
dump=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
def var(s,n):
  i=s.index('window.'+n+'=')+len(n)+8;return json.JSONDecoder().raw_decode(s[i:].lstrip())[0]
def head(s):return ''.join(l+'\n' for l in s.split('\n') if l.startswith('//'))
def write(n,t):
  open(f'{O}/wembley-{n}.js','w').write(t);import gzip;print(f'{n:14s}{len(t)/1e3:8.0f} kB  gz {len(gzip.compress(t.encode(),6))/1e3:6.0f}')
def pic(u):return Image.open(io.BytesIO(raw(u.split(',',1)[1])))
def half(u,q,aq,srgb):
  # the same averages the graphics card makes for its next smaller picture: channel by channel, colour in linear light
  a=np.asarray(pic(u)).astype(np.float64)/255;f=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);g=lambda c:np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
  if srgb:a[...,:3]=f(a[...,:3])
  a=(a[::2,::2]+a[1::2,::2]+a[::2,1::2]+a[1::2,1::2])/4
  if srgb:a[...,:3]=g(a[...,:3])
  b=io.BytesIO();Image.fromarray((a*255+.5).astype(np.uint8)).save(b,'WEBP',quality=q,alpha_quality=aq,method=6,exact=True);return 'data:image/webp;base64,'+b64(b.getvalue())
def zz(v,bits):
  v=v.astype(np.int32);h=1<<(bits-1);v=(v+h&(2*h-1))-h;return((v<<1)^(v>>31))&(2*h-1)
def lohi(v):v=v.astype(np.uint16);return[(v&255).astype(np.uint8),(v>>8).astype(np.uint8)]
d1=lambda v:np.diff(v.astype(np.int32),prepend=0,axis=-1)
# ---- cars
s=rd('cars');C=var(s,'WCARS')
for d in C:
  m=d['body'];n=m['v'];b=np.frombuffer(zlib.decompress(raw(m['z'])),np.uint8);p=np.zeros((n,3),np.float32)
  for a in range(3):
    o=a*n*2;v=np.cumsum(b[o:o+n].astype(np.int64)+(b[o+n:o+2*n].astype(np.int64)<<8))&65535;p[:,a]=np.where(v>32767,v-65536,v)/4000
  lo,hi=p.min(0).astype(float),p.max(0).astype(float);c=(lo+hi)*.5;d['b']=[*lo,*hi];d['s']=[*c,float(np.sqrt(((p.astype(float)-c)**2).sum(1).max()))]
  m=d['wheel'];n=m['v']
  write('car-'+d['k'],f"// {d['n']} by {d['by']}, CC BY 4.0, {d['url']}\n(window.WCARN??={{}}).{d['k']}="+dump({'body':d.pop('body'),'wheel':d.pop('wheel')})+';')
st=var(s,'WSEAT');write('seats',''.join(l+'\n' for l in head(s).split('\n') if 'Seated' in l)+'window.WSEAT2='+dump(st)+';')
write('cars',head(s)+'window.WSEAT='+dump(half(st,80,80,True))+';\nwindow.WCARS='+dump(C)+';')
# ---- nature
s=rd('nature');N=var(s,'WNAT');F={k:N[k] for k in('leaf','leafN','plant','plantN')};write('nature2',head(s)+'window.WNAT2='+dump(F)+';')
N.update(leaf=half(F['leaf'],56,50,True),plant=half(F['plant'],58,50,True),leafN=half(F['leafN'],60,0,False),plantN=half(F['plantN'],60,0,False));write('nature',head(s)+'window.WNAT='+dump(N)+';')
# ---- kit: corners put in the order the triangles use them, then differences from one to the next
s=rd('kit');K=var(s,'WKIT');E={}
for k,q in K.items():
  P=np.frombuffer(raw(q['p']),'<i2').reshape(-1,3);Nn=np.frombuffer(raw(q['n']),np.int8).reshape(-1,3);A=np.frombuffer(raw(q['a']),np.uint8).reshape(-1,4);I=np.frombuffer(raw(q['i']),'<u2').astype(np.int64)
  u,f=np.unique(I,return_index=True);od=u[np.argsort(f)];nw=np.zeros(len(P),np.int64);nw[od]=np.arange(len(od));P,Nn,A,I=P[od],Nn[od],A[od],nw[I];hi=np.maximum.accumulate(np.concatenate([[-1],I[:-1]]))
  L=[]
  for a in range(3):L+=lohi(zz(d1(P[:,a]),16))
  for a in range(3):L.append(zz(d1(Nn[:,a]),8).astype(np.uint8))
  for a in range(4):L.append(zz(d1(A[:,a]),8).astype(np.uint8))
  L+=lohi(hi+1-I);E[k]=dict(v=len(P),i=len(I),z=z(*L))
write('drone',head(s)+'window.WDRONE='+dump(E.pop('drone'))+';');write('kit',head(s)+'window.WKIT='+dump(E)+';')
# ---- rider
s=rd('rider');q=var(s,'WRIDER');n,F=q['nv'],q['nf'];T=F+q.get('ex',0)
def frames(x):
  R=[]
  for f in range(T):R.append(x[f]-(0 if f==0 else x[0] if f>=F else x[0] if f==1 else 2*x[f-1]-x[f-2]))
  return R
P=np.frombuffer(raw(q['p']),'<i2').reshape(T,n,3).astype(np.int32);Nn=np.frombuffer(raw(q['nr']),np.int8).reshape(T,n,3).astype(np.int32);pp=frames(P);nn=frames(Nn)
v=np.concatenate([d1(pp[f][:,a]) for a in range(3) for f in range(T)]);w=np.concatenate([d1(nn[f][:,a]) for a in range(3) for f in range(T)]).astype(np.int32)
uv=np.frombuffer(raw(q['uv']),'<u2').reshape(-1,2).astype(np.int32);I=np.frombuffer(raw(q['i']),'<u2').astype(np.int32)
sk=np.frombuffer(raw(q['sk']),np.uint8);lg=np.frombuffer(raw(q['lg']),np.uint8)
o={k:q[k] for k in q if k not in('p','nr','uv','i','sk','lg')};o['ni']=len(I)
o['z']=z(*lohi(zz(v,16)),zz(w,8).astype(np.uint8),*lohi(zz(d1(uv[:,0]),16)),*lohi(zz(d1(uv[:,1]),16)),*lohi(zz(d1(I),16)),zz(d1(sk),8).astype(np.uint8),zz(d1(lg),8).astype(np.uint8))
write('rider',head(s)+'window.WRIDER='+dump(o)+';')
