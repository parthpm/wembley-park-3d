import sys,json,re,zlib,base64,numpy as np
def load(f):
  s=open(f).read();i=s.index('window.WRIDER=')+14;h=s[:i-14];q=json.JSONDecoder().raw_decode(s[i:])[0]
  raw=base64.b64decode(q['z'])
  try:b=zlib.decompress(raw)
  except zlib.error:b=zlib.decompress(raw,-15)
  b=np.frombuffer(b,np.uint8);n,F=q['nv'],q['nf'];T=F+q.get('ex',0);J=n*T*3
  uz=lambda v:((v>>1)^-(v&1))
  g16=lambda o,m:uz(b[o:o+m].astype(np.int32)|(b[o+m:o+2*m].astype(np.int32)<<8))
  P=np.zeros((T,n,3),np.int32);N=np.zeros((T,n,3),np.int32);v=g16(0,J).reshape(3,T,n);w=uz(b[J*2:J*3].astype(np.int32)).reshape(3,T,n)
  c16=lambda a:((np.cumsum(a,-1)+32768)&65535)-32768;c8=lambda a:((np.cumsum(a,-1)+128)&255)-128
  v=np.cumsum(v,-1);w=np.cumsum(w,-1)
  for f in range(T):
    pst=lambda A:0 if f==0 else A[0] if f==1 or f>=F else 2*A[f-1]-A[f-2]
    P[f]=((pst(P)+v[:,f].T+32768)&65535)-32768;N[f]=((pst(N)+w[:,f].T+128)&255)-128
  at=J*3;uv=np.zeros((n,2),np.int32)
  for a in range(2):uv[:,a]=np.cumsum(g16(at,n))&65535;at+=n*2
  I=np.cumsum(g16(at,q['ni']))&65535;at+=q['ni']*2
  sk=np.cumsum(uz(b[at:at+n].astype(np.int32)))&255;at+=n;lg=np.cumsum(uz(b[at:at+n].astype(np.int32)))&255;at+=n
  return h,q,P,N,uv,I.reshape(-1,3),sk,lg,len(b)-at
if __name__=='__main__':
  h,q,P,N,uv,I,sk,lg,r=load(sys.argv[1]);print({k:(v if len(str(v))<200 else len(v)) for k,v in q.items()},'left',r);V=P/8000
  print(V.shape,I.shape,V[0].min(0),V[0].max(0),V[16].min(0),V[16].max(0),np.unique(sk),np.unique(lg),(lg>127).sum())
  L=np.array(q['lk']).reshape(-1,4,3);print(L.shape);print(L[0]);print(L[16])
  # lowest shoe corners per frame, each side, against the pedal
  nl=np.linalg.norm(N[0],axis=1);print('normal len',nl.min(),nl.max())
  for f in range(16):
    a=2*np.pi*f/16
    o=[]
    for sg,ph in((-1,0),(1,np.pi)):
      m=(np.sign(V[0,:,2])==sg)&(lg>127)&(V[4 if sg<0 else 12,:,1]<.30);p=V[f][m];px,py=.02+.165*np.cos(a+ph),.30-.165*np.sin(a+ph);k=np.abs(p[:,0]-px)<.05
      o.append((m.sum(),round(px,3),round(py,3),'sole over pedal',round(p[k][:,1].min()-py,3) if k.any() else None,'x',p[:,0].min().round(3)-round(px,3),p[:,0].max().round(3)-round(px,3),'z',p[:,2].min().round(3),p[:,2].max().round(3)))
    print(f,o)
