import sys;sys.path.insert(0,sys.argv[1]+'/sound.tools')
from sdf import *
W=sys.argv[1];A=np.array([.232,1.139,.004]);M=np.array([.085,1.086,.036]);E_=np.array([-.135,.999,.118])
def axisq(P):
  # two straight pieces, blended: gives arc length s, and offsets in a frame that rolls with the forearm
  L1=np.linalg.norm(M-A);t1,o1=seg(P,A,M);t2,o2=seg(P,M,E_);d1=np.linalg.norm(o1,axis=-1);d2=np.linalg.norm(o2,axis=-1);k=(d2<d1)[...,None];return np.where(d2<d1,L1+t2*np.linalg.norm(E_-M),t1*L1),np.where(k,o2,o1)
def full(P,want=False):
  s,o=axisq(P);T=E_-A;T=T/np.linalg.norm(T);X=np.cross(T,[0,1,0]);X/=np.linalg.norm(X);Y=np.cross(X,T);u,v=o@X,o@Y;a=np.arctan2(u,v)
  rx=np.interp(s,[0,.04,.09,.17,.26,.42],[.0305,.0295,.0325,.0400,.0465,.0485]);ry=np.interp(s,[0,.04,.09,.17,.26,.42],[.0215,.0220,.0270,.0355,.0425,.0460])
  q=np.sqrt((u/rx)**2+(v/ry)**2);d=(q-1)*np.minimum(rx,ry)
  # ulna knob on the little-finger side, extensor tendons and two veins on top
  k=np.linalg.norm(P-(A+T*.034-X*(-1)*.021*1+Y*.011),axis=-1)-.0085;d=smin(d,k,.012)
  mus=.0016*np.cos(a*2.0+.6)*np.clip((s-.08)/.08,0,1);d=d-mus
  for j,(c0,c1,w) in enumerate(((-.25,.45,.05),(.35,-.05,.09))):
    c=c0+(c1-c0)*np.clip(s/.2,0,1)+.12*np.sin(s*70+j*2);d=d-.0007*np.exp(-((a-c)*np.minimum(rx,ry)/.0019)**2)*np.clip(v/.01,0,1)
  d=d-.0004*np.cos(a*9)*np.exp(-(s/.05)**2)*np.clip(v/.01,0,1)+.00025*noise(P,220)
  d=np.maximum(d,.050-(P-A)@T)
  if not want:return d
  return s,a,v
if __name__=='__main__':
  v,t,N=mesh(full,(-.16,.945,-.05),(.255,1.17,.18),.0018,5200);s,a,_=full(v[None],True)
  np.savez(W+'/sound.out/arm.npz',v=v,t=t,n=N,a=np.stack([np.clip(s[0]/.45,0,1),a[0]/6.2832+.5,a[0]*0,a[0]*0],1));print('arm',len(v),len(t))
