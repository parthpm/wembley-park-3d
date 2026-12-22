import numpy as np
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter
import fast_simplification as fs
def smin(a,b,k):
  h=np.clip(k-np.abs(a-b),0,None)/k;return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k):return -smin(-a,-b,k)
def seg(P,a,b):
  a,b=np.array(a,float),np.array(b,float);d=b-a;t=np.clip(((P-a)@d)/(d@d),0,1);return t,P-(a+t[...,None]*d)
def cap(P,a,b,r0,r1,sq=(1,1,1)):
  t,o=seg(P,a,b);o=o*np.array(sq);return np.linalg.norm(o,axis=-1)-(r0+(r1-r0)*t),t,o
def rbox(P,c,h,r,R=None):
  q=P-np.array(c,float)
  if R is not None:q=q@R
  q=np.abs(q)-(np.array(h,float)-r);return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
def rotx(a):c,s=np.cos(a),np.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def rotz(a):c,s=np.cos(a),np.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
def roty(a):c,s=np.cos(a),np.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
_r=np.random.default_rng(3);_G=_r.normal(size=(64,64,64)).astype(np.float32);_G=gaussian_filter(_G,1.0,mode='wrap');_G/=_G.std()
from scipy.ndimage import map_coordinates
def noise(P,f,o=0):
  c=(P*f+o*7.3)%64;return map_coordinates(_G,np.moveaxis(c,-1,0),order=1,mode='grid-wrap')
def mesh(f,lo,hi,h,target,chunk=60):
  lo,hi=np.array(lo,float),np.array(hi,float);n=np.ceil((hi-lo)/h).astype(int)+1;ax=[lo[i]+np.arange(n[i])*h for i in range(3)];V=np.empty(n,np.float32)
  for i in range(0,n[0],chunk):
    g=np.stack(np.meshgrid(ax[0][i:i+chunk],ax[1],ax[2],indexing='ij'),-1);V[i:i+chunk]=f(g)
  v,t,_,_=marching_cubes(V,0,spacing=(h,)*3);v=v+lo
  if len(t)>target:v,t=fs.simplify(v.astype(np.float32),t.astype(np.int32),target_count=target,agg=3)
  v=v.astype(float);e=h*.6;N=np.stack([f((v+d)[None])[0]-f((v-d)[None])[0] for d in np.eye(3)*e],-1);d0=f(v[None])[0]
  N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;v=v-N*np.clip(d0,-h,h)[:,None]
  fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);
  if (fn*N[t[:,0]]).sum()<0:t=t[:,::-1]
  return v,t,N
