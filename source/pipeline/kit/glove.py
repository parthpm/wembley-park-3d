import sys;sys.path.insert(0,sys.argv[1]+'/sound.tools')
from sdf import *
W=sys.argv[1]
FW=[-.0365,-.0125,.0115,.0335]
F=[[(.319,1.1555),(.361,1.1505),(.3845,1.1305),(.391,1.108)],[(.322,1.158),(.364,1.1515),(.3875,1.1300),(.3935,1.106)],[(.320,1.1555),(.3545,1.1410),(.3565,1.1125),(.3385,1.0935)],[(.3145,1.1495),(.3465,1.1365),(.3495,1.1115),(.3335,1.0945)]]
R=[.0118,.0122,.0118,.0108]
WR=(.216,1.1335,.006);UP=np.array([-.18,.98,0]);UP/=np.linalg.norm(UP)
def parts(P):
  fin=[];w=P[...,2]
  for i,(f,z) in enumerate(zip(F,FW)):
    sp=[z,z*1.04,z*1.03,z*1.0];q=[(a[0],a[1],b) for a,b in zip(f,sp)];r=R[i];d=None;L=0;S=None;N_=None
    for j in range(3):
      e,t,o=cap(P,q[j],q[j+1],r*(1.05-.05*j),r*(1.0-.05*j));ln=np.linalg.norm(np.subtract(q[j+1],q[j]));tn=np.array([-(q[j+1][1]-q[j][1]),q[j+1][0]-q[j][0],0]);tn/=np.linalg.norm(tn);up=o@tn;al=L+t*ln
      if d is None:d,S,N_=e,al,up
      else:
        k=e<d;S=np.where(k,al,S);N_=np.where(k,up,N_);d=smin(d,e,.006)
      L+=ln
    # soft wrinkles where the finger bends, fuller pads between
    l1=.0425;l2=l1+.031;wr=0
    for c,a in((l1,.00065),(l2,.0005)):
      x=S-c;wr=wr+a*np.exp(-(x/.0065)**2)*np.cos(x*6.2832/.0036)*np.clip(N_/r+.35,0,1)
    d=d+wr;fin.append((d,S,N_))
  return fin
def palm(P):
  d=None
  for i,(f,z) in enumerate(zip(F,FW)):
    e,_,_=cap(P,(WR[0]+.012,WR[1]+.001,WR[2]+z*.42),(f[0][0]-.004,f[0][1]-.003,z),.0150,.0128);d=e if d is None else smin(d,e,.016)
  e,_,_=cap(P,(.270,1.1285,-.024),(.266,1.129,.028),.0165,.0160);d=smin(d,e,.018)
  e,_,_=cap(P,(.236,1.128,-.010),(.276,1.123,-.036),.0165,.0165);d=smin(d,e,.016)
  return d
def thumb(P):
  q=[(.262,1.126,-.030),(.291,1.1225,-.0535),(.319,1.1045,-.0590),(.341,1.0935,-.0545)];d=None;r=[.0165,.0142,.0126,.0112];S=0;SS=None
  for j in range(3):
    e,t,o=cap(P,q[j],q[j+1],r[j],r[j+1]);ln=np.linalg.norm(np.subtract(q[j+1],q[j]));al=S+t*ln;S+=ln
    if d is None:d,SS=e,al
    else:SS=np.where(e<d,al,SS);d=smin(d,e,.006)
  x=SS-.074;return d+.0005*np.exp(-(x/.007)**2)*np.cos(x*6.28/.0037)
def wrist(P):
  ax=np.array([.216-.150,1.1335-1.110,-.008]);L=np.linalg.norm(ax);ax/=L;q=P-np.array([.150,1.110,.014]);s=q@ax;o=q-s[...,None]*ax;n=np.linalg.norm(o*np.array([1,1.25,.86]),axis=-1)
  r=np.interp(s,[0,.012,.030,.036,.040,.058,.062,.070],[.0365,.0355,.0325,.0322,.0325,.0325,.0310,.0300]);return np.maximum(n-r,np.maximum(-s,s-L-.012)*.9)*.9,s
def bar(P):return np.hypot(P[...,0]-.311,P[...,1]-1.116)-.0192
def full(P,want=False):
  fin=parts(P);pm=palm(P);th=thumb(P);wd,ws=wrist(P)
  d=pm
  # three raised points on the back of the hand, and skin-of-fabric folds towards the wrist
  up=(P-np.array([.27,1.142,0]))@UP;back=np.clip(up/.012,0,1)
  pts=1e3*np.ones(P.shape[:-1])
  for i in range(3):
    z1=(FW[i]+FW[i+1])/2;a=np.array([.306,1.17,z1]);b=np.array([.256,1.16,z1*.62+.002]);q=P-a;dd=b-a;t=np.clip((q[...,0]*dd[0]+q[...,2]*dd[2])/(dd[0]**2+dd[2]**2),0,1);pts=np.minimum(pts,np.hypot(q[...,0]-t*dd[0],q[...,2]-t*dd[2]))
  d=d-.0011*np.exp(-(pts/.0016)**2)*back
  x=P[...,0]+.25*P[...,2]*np.sin(P[...,2]*60);d=d+(-.0009*np.exp(-((x-.240)/.004)**2)-.0008*np.exp(-((x-.229)/.0035)**2)-.0005*np.exp(-((x-.253)/.004)**2))*np.clip(1-np.abs(P[...,2])/.05,0,1)+.00045*noise(P,170)*np.clip((.30-P[...,0])/.04,.25,1)
  d=smin(d,th,.011)
  fd=None
  for q in fin:fd=q[0] if fd is None else smin(fd,q[0],.0022)
  d=smin(d,fd,.009);d=smin(d,wd,.008)
  # strap across the wrist
  _,o=seg(P,(.150,1.110,.014),(.216,1.1335,.006));
  st=np.maximum(wd-.0016,np.abs(ws-.047)-.0095);d=smin(d,st,.0012)
  d=np.maximum(d,-bar(P))
  if not want:return d
  dm=np.minimum.reduce([q[0] for q in fin]);k=np.argmin([q[0] for q in fin],0);S=np.choose(k,[q[1] for q in fin]);N_=np.choose(k,[q[2] for q in fin]);onf=dm<np.minimum(pm,th)+.001
  upn=np.where(onf,N_/.0118,(P[...,1]-(1.1335+(P[...,0]-.216)*.19))/.016)
  mat=np.where(st<.0009,.66,np.where((ws<.0385)&(wd<.002),.33,np.where((upn<-.12)|(th<np.minimum(pm,dm)-.0005),1.,0.)))
  seam=np.where(mat>.3,9.,np.minimum(np.abs(upn+.12)*.0118,np.where(back>.3,np.abs(pts),9)))
  seam=np.minimum(np.where((mat==.33)|(mat==.66),9.,seam),.006);seam=np.where((np.abs(upn+.12)*.0118<seam)&(mat!=.33)&(mat!=.66),np.abs(upn+.12)*.0118,seam)
  flex=np.where((k<2)&onf,np.clip((S-.004)/.022,0,1),0);return mat,np.clip(seam/.006,0,1),flex,ws
if __name__=='__main__':
  v,t,N=mesh(full,(.140,1.055,-.085),(.415,1.19,.075),.0011,9000);m,s,f,ws=full(v[None],True)
  A=np.stack([m[0],s[0],f[0],np.clip(ws[0]/.08,0,1)],1);print('glove',len(v),len(t))
  np.savez(W+'/sound.out/glove.npz',v=v,t=t,n=N,a=A)
  import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
