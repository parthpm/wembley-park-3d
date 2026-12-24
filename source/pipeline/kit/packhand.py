# packhand.py <hand.npz> <kit.js>: puts the hand into data/kit.js, in the order and the differences 17a_ridekit.js reads (as split.py does for the rest)
import sys,json,zlib,base64,numpy as np
Z=np.load(sys.argv[1]);f=sys.argv[2];s=open(f).read();i=s.index('window.WKIT=')+12;h=s[:i];K=json.JSONDecoder().raw_decode(s[i:])[0]
v,t,n,a=Z['v'],Z['t'].astype(int),Z['n'],Z['a']
# triangles one beside the other, so that nearly every new corner is simply the next one
E={}
for j,q in enumerate(t):
  for k in range(3):E.setdefault((min(q[k],q[(k+1)%3]),max(q[k],q[(k+1)%3])),[]).append(j)
seen=np.zeros(len(t),bool);o=[];st=[]
for r in np.argsort(v[t].mean(1)[:,0]):
  if seen[r]:continue
  st=[(r,0)]
  while st:
    j,k0=st.pop()
    if seen[j]:continue
    seen[j]=True;q=np.roll(t[j],-k0);o.append(q)
    for k in(0,2,1):# the last pushed is the next one taken
      for m in E[(min(q[k],q[(k+1)%3]),max(q[k],q[(k+1)%3]))]:
        if not seen[m]:st.append((m,[x for x in range(3) if {t[m][x],t[m][(x+1)%3]}=={q[k],q[(k+1)%3]}][0]))
I=np.array(o).ravel();u,fi=np.unique(I,return_index=True);od=u[np.argsort(fi)];nw=np.zeros(len(v),int);nw[od]=np.arange(len(od));I=nw[I]
# a tenth of a millimetre is enough, and the four values need no more than 5, 7, 6 and 5 bits
P=np.round(v[od]*10000).astype(np.int32)*2;A=np.stack([np.clip(np.round(np.clip(a[od,k],0,1)*255/m)*m,0,255) for k,m in enumerate((8,2,4,8))],1).astype(np.int32)
def zz(v,b):k=1<<(b-1);v=((v+k)&(2*k-1))-k;return((v<<1)^(v>>31))&(2*k-1)
lohi=lambda v:[(v&255).astype(np.uint8),(v>>8).astype(np.uint8)];d1=lambda v:np.diff(v,prepend=0)
hi=np.maximum.accumulate(np.r_[-1,I[:-1]]);L=[]
for k in range(3):L+=lohi(zz(d1(P[:,k]),16))
L+=[np.zeros(len(P),np.uint8)]*3# normals are worked out from the shape when it is read: a third of the file
for k in range(4):L.append(zz(d1(A[:,k]),8).astype(np.uint8))
L+=lohi(hi+1-I);b=b''.join(x.tobytes() for x in L);c=zlib.compressobj(9,8,15,9);z=base64.b64encode(min(zlib.compress(b,9),c.compress(b)+c.flush(),key=len)).decode()
print('hand was',len(K['glove']['z']),'is',len(z),'corners',len(P));K['glove']=dict(v=len(P),i=len(I),z=z);open(f,'w').write(h+json.dumps(K,separators=(',',':'))+';');print('kit.js',len(open(f).read()))
