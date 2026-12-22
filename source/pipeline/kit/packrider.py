import json,base64,numpy as np,sys
e=lambda b:base64.b64encode(b).decode()
from scipy.spatial import cKDTree
W=sys.argv[1];f=W+'/sound/wembley-rider.js';s=open(f).read();h,b=s.split('window.WRIDER=',1);o=json.loads(b.rstrip().rstrip(';'))
d=lambda k,t:np.frombuffer(base64.b64decode(o[k]),t);n,F=o['nv'],16
import subprocess;oo=subprocess.check_output(['git','-C',W+'/sound','show','df83da8:wembley-rider.js']).decode();oo=json.loads(oo.split('window.WRIDER=',1)[1].rstrip().rstrip(';'));P=np.frombuffer(base64.b64decode(oo['p']),np.int16).reshape(F,n,3)/8000;Z=np.load(W+'/sound.out/rider17.npz');V=Z['v']
sig=lambda A:A[[0,4,8,12]].transpose(1,0,2).reshape(A.shape[1],-1)
off=(P[0].min(0)-V[0].min(0));print('offset',off);D,vi=cKDTree(sig(V[:16])).query(sig(P));print('match err max',D.max(),'mean',D.mean())
bn=Z['bn'];sk=np.zeros(V.shape[1]);V=V.copy()
for a,b in((0,1),(2,3)):
  A=bn[0,a];B=bn[0,b];d_=B-A;L=np.linalg.norm(d_);u=d_/L;s0=(V[0]-A)@u;o0=V[0]-A-s0[:,None]*u;r0=np.linalg.norm(o0,axis=1);sd=np.sign(V[0,:,2])==np.sign(B[2]);arm=sd&(r0<.10)&(s0>L*.30)&(V[0,:,0]>-.02);t0=s0/L
  sk[arm&(t0>.46)&(t0<.90)]=1;sk[sd&(s0>L*.90)&(np.linalg.norm(V[0]-B,axis=1)<.24)&(V[0,:,0]>.1)]=2
  for f in range(17):# push the sleeve up: bare forearm, then a rolled edge
    A,B=bn[f,a],bn[f,b];u=(B-A)/np.linalg.norm(B-A);s=(V[f]-A)@u;c=A+s[:,None]*u;oo_=V[f]-c;r=np.linalg.norm(oo_,axis=1)+1e-9
    tgt=np.interp(t0,[.46,.7,.95],[.043,.036,.029]);k=np.where(arm&(sk==1),np.minimum(1,tgt/r*.55+.45*tgt/np.maximum(r,.03)),1.);k=np.where(arm&(t0>.34)&(t0<=.46),1.10,k);V[f]=c+oo_*k[:,None]
print('skin',(sk==1).sum(),'glove',(sk==2).sum(),bn[0].round(2).tolist())
t=Z['t'].reshape(-1,3);fn=np.cross(V[:,t[:,1]]-V[:,t[:,0]],V[:,t[:,2]]-V[:,t[:,0]]);vn=np.zeros_like(V)
for c in range(3):np.add.at(vn,(slice(None),t[:,c]),fn)
vn/=np.linalg.norm(vn,axis=2,keepdims=True)+1e-9
N0=d('nr',np.int8)[:n*3].reshape(n,3)/127;print('normal agreement',(N0*vn[0][vi]).sum(1).mean())
o['p']=e((V[:,vi]*8000).round().astype(np.int16).tobytes());o['nr']=e((vn[:,vi]*127).round().astype(np.int8).tobytes());
from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
I_=np.frombuffer(base64.b64decode(oo['i']),np.uint16).reshape(-1,3);E2=np.r_[I_[:,[0,1]],I_[:,[1,2]]];K_,lb=connected_components(coo_matrix((np.ones(len(E2)),(E2[:,0],E2[:,1])),(n,n)),False);leg=np.zeros(n)
for c in range(K_):
  q=lb==c;y=P[0][q,1]
  if y.max()<1.13 and y.min()<.45:leg[q]=1
print('leg verts',leg.sum());o['lg']=e((leg*255).astype(np.uint8).tobytes());o['ex']=1;o['lk']=[round(float(q),3) for q in bn[:,4:8].reshape(-1)];o['sk']=e((sk[vi]*100).astype(np.uint8).tobytes())
open(W+'/sound/wembley-rider.js','w').write(h+'window.WRIDER='+json.dumps(o)+';')
