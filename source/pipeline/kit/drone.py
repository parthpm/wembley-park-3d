import sys;sys.path.insert(0,sys.argv[1]+'/sound.tools')
from sdf import *
W=sys.argv[1]
# a folding camera drone seen from behind: +z is the tail, y up, x right. half of it is modelled and mirrored through |x|
MF=(.205,.012,-.150);MR=(.185,-.012,.175)   # motor positions, front pair high, rear pair low
def full(P,want=False):
  P=P.copy();P[...,0]=np.abs(P[...,0]);x,y,z=P[...,0],P[...,1],P[...,2]
  b=rbox(P,(0,.004,.010),(.047,.030,.108),.024);b=smin(b,rbox(P,(0,.020,-.030),(.036,.022,.075),.018),.020);b=smin(b,rbox(P,(0,-.004,-.098),(.040,.022,.026),.016),.016)
  b=np.maximum(b,(y*.98+z*.10-.041))      # flat deck that falls towards the tail
  bat=np.maximum(np.abs(rbox(P,(0,.026,.052),(.034,.030,.066),.010))-.0006,-(y-.006));  # battery outline
  b=b+.0011*np.exp(-(rbox(P,(0,.030,.055),(.033,.040,.062),.012)/.0011)**2)*(y>.010)*1.0
  # grip ridges on the battery latch, vents at the tail
  b=b+.0016*np.clip(np.cos(z*6.2832/.0052),0,1)*(np.abs(z-.030)<.013)*(x>.026)*(np.abs(y-.018)<.007)
  vent=np.maximum(np.maximum(np.abs(x)-.030,np.abs(y+.004)-.0125),.100-z);b=smax(b,-np.maximum(vent,np.maximum(np.abs(((y+.004)/.0062+.5)%1-.5)*.0062-.0019,0)-.0001),.0008)
  st=np.maximum(np.maximum(np.abs(x)-.0105,np.abs(y-.0225)-.0042),.104-z);b=smax(b,-(st-.0008),.0012)
  # hinge knuckles and arms, slightly bowed and tapering, with a panel line where the arm meets the hinge
  hf,_,_=cap(P,(.046,-.012,-.070),(.046,.024,-.070),.0165,.0165);hr,_,_=cap(P,(.044,-.020,.076),(.044,.010,.076),.0155,.0155)
  a1,t1,_=cap(P,(.050,.010,-.071),(MF[0],MF[1]-.004,MF[2]),.0125,.0088,(1,1.28,1));a2,t2,_=cap(P,(.048,-.008,.078),(MR[0],MR[1]-.002,MR[2]),.0118,.0084,(1,1.28,1))
  a1=a1*.85+.0008*np.exp(-((t1-.10)/.008)**2);a2=a2*.85+.0008*np.exp(-((t2-.10)/.008)**2)
  arm=np.minimum(smin(a1,hf,.006),smin(a2,hr,.006))
  mt=[]
  for(m,top) in((MF,.030),(MR,.026)):
    q=np.hypot(x-m[0],z-m[2]);can=np.maximum(q-.0165,np.abs(y-m[1]-.010)-.0125);boss=np.maximum(q-.0185,np.abs(y-m[1]+.006)-.0105);boss=smin(boss,arm,.010)
    arm=boss;g=np.maximum(q-.0150,np.abs(y-m[1]-.0035)-.0011);arm=np.maximum(arm,-g*0-1);mt.append((can,q,m))
  legf,_,_=cap(P,(MF[0],MF[1]-.012,MF[2]),(MF[0]-.002,MF[1]-.066,MF[2]+.006),.0085,.0050,(1,1,.75));legf=legf*.85
  legr,_,_=cap(P,(MR[0],MR[1]-.012,MR[2]),(MR[0]-.001,MR[1]-.030,MR[2]),.0075,.0060);arm=smin(arm,np.minimum(legf,legr),.006)
  # rear sensors in shallow rounded pockets
  s1=np.hypot(x-.0275,(y-.0205)*1.0);pk=np.maximum(s1-.0082,.1105-z);b=smax(b,-pk,.0010);eye=np.linalg.norm(P-np.array([.0275,.0205,.107]),axis=-1)-.0072
  cans=np.minimum(mt[0][0],mt[1][0]);cans=cans+.0010*np.clip(np.cos(np.arctan2(np.where(np.abs(z-MF[2])<.05,z-MF[2],z-MR[2]),np.where(np.abs(z-MF[2])<.05,x-MF[0],x-MR[0]))*12),0,1)*(cans>-.004)
  d=np.minimum(smin(b,arm,.004),np.minimum(cans,eye))
  if not want:return d
  line=np.abs(rbox(P,(0,.030,.055),(.033,.040,.062),.012))
  mat=np.where(eye<=d+.0006,.75,np.where(cans<=d+.0004,.5,np.where(((np.abs(x)<.031)&(np.abs(y+.004)<.0135)&(z>.112))|((np.abs(x)<.0113)&(np.abs(y-.0225)<.005)&(z>.105)),1.,np.where((line<.0012)&(y>.012),.25,0.))))
  leg=np.where((y<np.where(z<0,MF[1]-.045,MR[1]-.022))&(x>.12),1,0.);ao=np.clip((full(P+np.array([0,0,0]))+0)*0+1,0,1)
  return mat,leg,arm<b,line
if __name__=='__main__':
  v,t,N=mesh(full,(-.235,-.085,-.182),(.235,.055,.205),.0015,17000);m,l,a,ln=full(v[None],True)
  # occlusion from the field itself: how much room there is along the normal
  o=0
  for r in(.004,.010,.022):o=o+np.clip(full((v+N*r)[None])[0]/r,0,1)/3
  np.savez(W+'/sound.out/drone.npz',v=v,t=t,n=N,a=np.stack([m[0],l[0],a[0].astype(float),o],1));print('drone',len(v),len(t))
