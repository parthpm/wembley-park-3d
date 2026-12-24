# hand.py <out.npz> [picture.png]: the rider's right hand closed round the grip. Bike frame, z from the middle of the grip.
# A finger is three straight bones round a round bar, so every bone is a tangent to the circle (radius of grip + half a finger): the joints follow from the lengths of the bones.
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from nets import *
BAR=np.array([.311,1.116]);RB=.0190# just under the ribs of the grip (.0194): cloth is pressed into them
SQ=.0016# how much a finger flattens where it presses
def wrap(phi,r,L,rm):
  a=RB+r-SQ;R=[rm];p=[phi];A=lambda q:np.arccos(np.clip(a/q,-1,1));
  for l in L:
    t=np.sqrt(max(0,R[-1]**2-a*a));q=np.hypot(a,l-t);p.append(p[-1]-A(R[-1])-np.sign(l-t)*A(q));R.append(q)
  return [(BAR[0]+q*np.cos(b),BAR[1]+q*np.sin(b)) for q,b in zip(R,p)]
d2=np.radians
# where the brake blade runs under the index finger (17a_ridekit.js, z = .2485), and a finger laid over it
LEV=np.array([.3725,1.0913]);RL=.0052
IDX=[(.3225,1.1525),None,(LEV[0]+.0074,LEV[1]+.0178),(LEV[0]+.0186,LEV[1]-.0008)]
def knee(a,b,l1,l2):
  a,b=np.array(a),np.array(b);d=b-a;D=min(np.linalg.norm(d),l1+l2-1e-5);e=d/np.linalg.norm(d);x=(l1*l1-l2*l2+D*D)/(2*D);return tuple(a+e*x+np.array([-e[1],e[0]])*np.sqrt(max(0,l1*l1-x*x)))
IDX[1]=knee(IDX[0],IDX[2],.0460,.0285)
R=[.0112,.0117,.0113,.0101]
F=[IDX,wrap(d2(83),R[1],(.0465,.0285,.0225),.0378),wrap(d2(80),R[2],(.0435,.0270,.0220),.0368),wrap(d2(75),R[3],(.0350,.0215,.0200),.0346)]
FZ=[[-.0355,-.0362,-.0365,-.0362],[-.0118,-.0128,-.0128,-.0120],[.0112,.0104,.0098,.0094],[.0318,.0322,.0312,.0300]]
WR=(.216,1.1335,.006);UP=np.array([-.18,.98,0]);UP/=np.linalg.norm(UP)
pol=lambda r,a,z:(BAR[0]+r*np.cos(d2(a)),BAR[1]+r*np.sin(d2(a)),z)
TH=[(.256,1.1275,-.021),pol(.0385,163,-.0415),pol(.0372,221,-.0492),pol(.0318,283,-.0475)];TR=[.0165,.0143,.0128,.0112]
def fingers(P):
  o=[]
  for i,(f,z) in enumerate(zip(F,FZ)):
    q=[(a[0],a[1],b) for a,b in zip(f,z)];r=R[i];d=None;L=0
    for j in range(3):
      e,t,v=cap(P,q[j],q[j+1],r*(1.06-.05*j),r*(1.01-.05*j));dx,dy=q[j+1][0]-q[j][0],q[j+1][1]-q[j][1];ln=np.hypot(dx,dy);up=v@np.array([-dy/ln,dx/ln,0]);al=L+t*ln
      if d is None:d,S,N_=e,al,up
      else:k=e<d;S=np.where(k,al,S);N_=np.where(k,up,N_);d=smin(d,e,.007)
      L+=ln
    l1=np.hypot(f[1][0]-f[0][0],f[1][1]-f[0][1]);l2=l1+np.hypot(f[2][0]-f[1][0],f[2][1]-f[1][1]);w=0
    for c,a in((l1,.00075),(l2,.00055)):# cloth stretched over a bent joint outside, heaped into folds inside
      x=S-c;w=w+np.exp(-(x/.0068)**2)*(-.0011*np.clip(N_/r-.2,0,1)+a*np.cos(x*6.2832/.0036)*np.clip(.25-N_/r,0,1))
    o.append((d+w,S,N_,l1,l2))
  return o
def palm(P):
  d=None
  for i,(f,z) in enumerate(zip(F,FZ)):
    e,_,_=cap(P,(WR[0]+.010,WR[1]+.001,WR[2]+z[0]*.42),(f[0][0]-.002,f[0][1]-.0015,z[0]),.0150,.0128);d=e if d is None else smin(d,e,.014)
  e,_,_=cap(P,(.2885,1.1375,-.030),(.2890,1.1365,.030),.0150,.0145);d=smin(d,e,.016)# the pad behind the knuckles, on the grip
  e,_,_=cap(P,(.262,1.1290,-.018),(.262,1.1285,.028),.0168,.0160);d=smin(d,e,.018)
  return d
def thumb(P):
  d=None;S=0
  for j in range(3):
    e,t,_=cap(P,TH[j],TH[j+1],TR[j],TR[j+1]);ln=np.linalg.norm(np.subtract(TH[j+1],TH[j]));al=S+t*ln;S+=ln
    if d is None:d,SS=e,al
    else:SS=np.where(e<d,al,SS);d=smin(d,e,.007)
  return d,SS
WA,WB=np.array([.150,1.110,.014]),np.array([.216,1.1335,.006])
def wrist(P):
  ax=WB-WA;L=np.linalg.norm(ax);ax/=L;q=P-WA;s=q@ax;o=q-s[...,None]*ax;n=np.linalg.norm(o*np.array([1,1.25,.86]),axis=-1)
  r=np.interp(s,[0,.012,.030,.036,.040,.058,.062,.070],[.0365,.0355,.0325,.0322,.0325,.0325,.0310,.0300]);return np.maximum(n-r,np.maximum(-s,s-L-.012)*.9)*.9,s
def bar(P):return np.hypot(P[...,0]-BAR[0],P[...,1]-BAR[1])-RB
def full(P,want=False):
  fin=fingers(P);pm=palm(P);th,ts=thumb(P);wd,ws=wrist(P);d=pm;back=np.clip(((P-np.array([.27,1.142,0]))@UP)/.012,0,1);pts=np.full(P.shape[:-1],1e3)
  for i in range(3):# three raised points on the back of the hand
    z1=(FZ[i][0]+FZ[i+1][0])/2;a=np.array([.303,z1]);b=np.array([.254,z1*.62+.002]);q=np.stack([P[...,0]-a[0],P[...,2]-a[1]],-1);dd=b-a;t=np.clip((q@dd)/(dd@dd),0,1);pts=np.minimum(pts,np.hypot(q[...,0]-t*dd[0],q[...,1]-t*dd[1]))
  d=d-.0009*np.exp(-(pts/.0016)**2)*back
  x=P[...,0]+.25*P[...,2]*np.sin(P[...,2]*60);d=d+(-.0009*np.exp(-((x-.240)/.004)**2)-.0008*np.exp(-((x-.229)/.0035)**2)-.0005*np.exp(-((x-.253)/.004)**2))*np.clip(1-np.abs(P[...,2])/.05,0,1)+.0004*noise(P,150)*np.clip((.30-P[...,0])/.04,.15,1)
  for i in range(4):# knuckles under the cloth
    e=np.linalg.norm(P-np.array([F[i][0][0]+.001,F[i][0][1]+.0035,FZ[i][0]]),axis=-1)-(R[i]*.93);d=smin(d,e,.010)
  d=smin(d,th,.011);fd=fin[0][0]
  for q in fin[1:]:fd=smin(fd,q[0],.0016)
  d=smin(d,fd,.008);d=smin(d,wd,.008);st=np.maximum(wd-.0016,np.abs(ws-.047)-.0095);d=smin(d,st,.0012)
  lev=np.linalg.norm(np.stack([P[...,0]-LEV[0],(P[...,1]-LEV[1])*1.15],-1),axis=-1)-RL;d=np.maximum(d,-np.where(P[...,2]<-.02,lev,1.));d=np.maximum(d,-bar(P))
  if not want:return d
  D=np.array([q[0] for q in fin]);dm=D.min(0);k=D.argmin(0);pick=lambda j:np.choose(k,[q[j] for q in fin]);S,N_=pick(1),pick(2);rr=np.choose(k,R)
  # distance to the seam between the cloth of the back and the leather of the palm: + cloth, - leather; one smooth number, so that the seam is a clean line
  a=N_+.12*rr;b=P[...,1]-(1.1335+(P[...,0]-.216)*.19)+.0022;c=np.clip((dm-pm+.004)/.008,0,1);sd=a*(1-c)+b*c;sd=np.where(th<np.minimum(pm,dm)-.0005,np.minimum(sd,-(np.minimum(pm,dm)-th)),sd)
  l1,l2=F and pick(3),pick(4);flex=np.where((k==0)&(dm<pm+.004),np.clip((S-.006)/(l2-.008),0,1),0);flex=flex*flex*(3-2*flex)
  tw=np.where((th<np.minimum(pm,dm))&(ts>.012),np.clip(ts/.12,0,1),0)
  return np.clip(np.where(back>.3,pts,9)/.006,0,1),np.clip(sd/.012*.5+.5,0,1),flex,np.clip(ws/.08,0,1),tw
# the bare forearm as arm.py makes it, without its muscles: how far a point lies outside it, and which way is out
def arm(P):
  A=np.array([.232,1.139,.004]);M=np.array([.085,1.086,.036]);E=np.array([-.135,.999,.118]);T=(E-A)/np.linalg.norm(E-A);X=np.cross(T,[0,1,0]);X/=np.linalg.norm(X);Y=np.cross(X,T)
  t=(M-A)/np.linalg.norm(M-A);s=(P-A)@t;o=P-A-s[:,None]*t;u,w=o@X,o@Y;rx=np.interp(s,[0,.04,.09,.17],[.0305,.0295,.0325,.04]);ry=np.interp(s,[0,.04,.09,.17],[.0215,.022,.027,.0355]);n=np.linalg.norm(o,axis=1);q=np.sqrt((u/rx)**2+(w/ry)**2)
  return n-n/np.maximum(q,1e-6),o/np.maximum(n,1e-6)[:,None]
def snug(v,w):# the knitted end of the glove closes on the arm: 2 mm of wool all round at its edge
  d,o=arm(v);k=np.clip(1-w*.08/.034,0,1);k=k*k*(3-2*k);return v-o*(np.maximum(d-.0021,0)*k)[:,None]
if __name__=='__main__':
  print('joints',[[tuple(np.round(p,4)) for p in f] for f in F])
  v,t,N=mesh(full,(.142,1.060,-.080),(.412,1.190,.064),.00125,9000);x,y,z,w,tw=[q[0] for q in full(v[None],True)];v=snug(v,w);np.savez(sys.argv[1],v=v,t=t,n=N,a=np.stack([x,y,z,w],1));print('hand',len(v),len(t))
  r=np.hypot(v[:,0]-BAR[0],v[:,1]-BAR[1]);g=np.abs(v[:,2])<.062;print('nearest to the bar %.2f mm (grip 19.4)'%(r[g].min()*1e3))
