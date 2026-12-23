# adds the standing clips (positions only, normals are rebuilt in the browser) to data/people.js
import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import json,numpy as np,base64,os
P=ROOT+'data/people.js';t=open(P).read();h,b=t.split('window.WPPL=',1);A=json.loads(b.rstrip().rstrip(';'))
for o in A:
  z=np.load(f"bl/ppl/{o['n']}_lo.npz");T=z['t'].reshape(-1,3);uv=z['uv'].copy();m=np.repeat(z['m'],3);uv%=1.0001
  for i,nm in enumerate(str(x) for x in z['mats']):
    k=m==i
    if 'head' in nm:uv[k]=uv[k]*[.5,.5]+[.5,0]
    elif 'opac' in nm:uv[k]=uv[k]*[.5,.5]+[.5,.5]
    else:uv[k]=uv[k]*[.5,1]
  key=np.c_[T.ravel(),np.round(uv*4096)].astype(np.int64);_,ix=np.unique(key,axis=0,return_index=True);vi=T.ravel()[ix];assert len(vi)==o['lo']['nv']
  s=np.load(f"bl/ppl/{o['n']}_still.npz");o['still']={}
  for c in('talk','idle'):
    V=s[c].copy();V[...,2]-=np.sort(V[...,2],1)[:,3:4];o['still'][c]=dict(f=len(V),dur=round(float(s[c+'_dur']),2),p=base64.b64encode((V[:,vi]*8000).round().astype(np.int16).tobytes()).decode())
open(P,'w').write(h+'window.WPPL='+json.dumps(A)+';');print(os.path.getsize(P)/1e6,'MB')
