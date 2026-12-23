# repose.py <old rider.js> <new rider.js>
# Sets the baked cyclist right on the bike, from the baked frames themselves (the skinned original is not in the project):
#   how each corner of the trousers and shoes follows pelvis, thighs, calves and feet is solved from the 16 pedalling frames; then new bone poses are put in:
#   ball of the foot locked to the pedal with an ankle that works, hips 45 mm lower so that the knee stays bent at the bottom, shoulders and head square to the bars, both hands on the grips,
#   and at a stop the left shoe flat on the road (the bike leans STAND rad)
import sys,os,json,zlib,base64,itertools,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from dec import load
STAND=.15
h,q,P,N,uv,I,sk,lg,_=load(sys.argv[1]);V=P/8000;LK=np.array(q['lk']).reshape(17,4,3);n=q['nv'];leg=lg>127
sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));nrm=lambda a:a/np.linalg.norm(a)
def fit(A,B):
  a,b=A.mean(0),B.mean(0);U,S,Vt=np.linalg.svd((A-a).T@(B-b));R=Vt.T@np.diag([1,1,np.sign(np.linalg.det(Vt.T@U.T))])@U.T;return R,b-R@a
def rmin(a,b):
  a,b=nrm(a),nrm(b);v=np.cross(a,b);K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+a@b)
def rax(k,t):
  k=nrm(np.array(k,float));K=np.array([[0,-k[2],k[1]],[k[2],0,-k[0]],[-k[1],k[0],0]]);return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
def two(A,L1,L2,T,pole):
  d=T-A;D=min(np.linalg.norm(d),(L1+L2)*.9985);e=nrm(d);x=(L1*L1-L2*L2+D*D)/(2*D);pp=nrm(pole-e*(pole@e));return A+e*x+pp*np.sqrt(max(0,L1*L1-x*x)),A+e*D,np.linalg.norm(d)/(L1+L2)
# ---- how the legs hang on their bones
m=np.where(leg)[0];X=V[:16][:,m];I0=[(np.eye(3),np.zeros(3))]*16;G=[I0];J=[]
for sg,ti,ax,az,ank in((-1,0,-.6,-.1,(.110,.415,-.125)),(1,2,.8,0.,(-.220,.415,.125))):
  side=(np.sign(X[0][:,2])==sg);hip,kn=LK[0,ti],LK[0,ti+1];Rs=[rmin(np.array([ax,-1,az]),LK[f,ti+1]-LK[f,ti]) for f in range(16)];th=[(R@Rs[0].T,LK[f,ti]-R@Rs[0].T@hip) for f,R in enumerate(Rs)]
  cf=side&(X[0][:,1]<kn[1]-.12)&(X[0][:,1]>.45);ft=side&(X[0][:,1]<.355);G+=[th,[fit(X[0][cf],X[f][cf]) for f in range(16)],[fit(X[0][ft],X[f][ft]) for f in range(16)]];J.append((hip,kn,np.array(ank)))
sub=[s for k in(1,2,3,4) for s in itertools.combinations(range(7),k)]
def solve():
  Wt=np.zeros((len(m),7));E=np.zeros(len(m))
  Q=np.stack([np.stack([X[0]@G[b][f][0].T+G[b][f][1] for f in range(16)],1).reshape(len(m),-1) for b in range(7)],2)# corner x 48 x bone
  Y=X.transpose(1,0,2).reshape(len(m),-1)
  for i in range(len(m)):
    A=np.r_[Q[i],np.full((1,7),5.)];b=np.r_[Y[i],5.];AA=A.T@A;Ab=A.T@b;best=(1e9,)
    for s in sub:
      s=list(s)
      try:x=np.linalg.solve(AA[np.ix_(s,s)]+1e-7*np.eye(len(s)),Ab[s])
      except np.linalg.LinAlgError:continue
      if x.min()<-1e-3:continue
      e=((A[:,s]@x-b)**2).sum()+1e-7*len(s)
      if e<best[0]:best=(e,s,x)
    Wt[i,best[1]]=np.maximum(best[2],0);E[i]=np.sqrt(best[0]/16)
  return Wt/Wt.sum(1,keepdims=True),E
for it in range(3):
  Wt,E=solve()
  for b in(2,3,5,6):
    c=Wt[:,b]>.97
    if it<2 and c.sum()>8:G[b]=[fit(X[0][c],X[f][c]) for f in range(16)]
print('legs follow the bones to within',E.mean().round(5),'m, worst',E.max().round(4))
# ---- shoes: where the ball of the foot and the heel meet the ground in frame 0
SH=[]
for sg,b in((-1,3),(1,6)):
  c=np.where(Wt[:,b]>.97)[0];p=X[0][c];x0,x1=p[:,0].min(),p[:,0].max();L=x1-x0;lo=lambda a,b_:p[(p[:,0]>x0+a*L)&(p[:,0]<x0+b_*L)][:,1].min();yb,yh=lo(.55,.8),lo(.02,.25);pt=np.arctan2(yb-yh,.55*L);yw=0.
  ball=np.array([x0+.70*L,yb,(p[p[:,0]>x0+.5*L][:,2].min()+p[p[:,0]>x0+.5*L][:,2].max())/2]);print('shoe',sg,'length',L.round(3),'toe up by',np.degrees(pt).round(1),'ball',ball.round(3),'z',p[:,2].min().round(3),p[:,2].max().round(3));SH.append((ball,pt,p[:,2].min() if sg>0 else p[:,2].max()))
pitch=lambda a:np.radians(13+11*np.cos(a-np.radians(140)))# toes down: least as the foot comes forward, most just past the bottom
# ---- the body above
DX,DY=.015,-.045;LEAN=.045# m the shoulders come forward: enough weight on the bars to keep the elbows soft
def spine(f):
  Y=[1.05,1.12,1.45,1.55,1.65,1.75,1.9];o=[]
  for y in Y:
    p=V[f][(~leg)&(sk==0)&(abs(V[f][:,1]-y)<.05)&(abs(V[f][:,2])<.25)];o.append(((p[:,0].min()+p[:,0].max())/2,(p[:,2].min()+p[:,2].max())/2))
  o=np.array(o);return lambda y:(np.interp(y,Y,o[:,0]),np.interp(y,Y,o[:,1]))
def upper(p,f,sp,roll,dy,dx,dz=0):# square up: more turn the higher; rock of the hips fades out below the chest
  y=p[:,1];yaw=np.radians(np.interp(y,[1.0,1.12,1.45,1.6,1.75],[7,7,9.5,9.5,9]));cx,cz=sp(y);X_,Z_=p[:,0]-cx,p[:,2]-cz;c,s=np.cos(yaw),np.sin(yaw)
  # facing right by yaw: right side back. Turn it to the left again
  o=np.stack([cx+X_*c+Z_*s,y,cz*.4+Z_*c-X_*s],1);r=roll*(1-sst(1.10,1.38,y));o[:,1]+=o[:,2]*r;o[:,2]-=(y-.98)*r;o+=[dx,dy,dz];o[:,0]+=LEAN*np.interp(y,[1.02,1.12,1.5],[0,.12,1]);return o
# arms, in the first frame
hand={-1:(sk>150)&(V[0][:,2]<0),1:(sk>150)&(V[0][:,2]>0)};Lu,Lf=.283,.262
SJ={-1:np.array([-.178,1.520,-.205]),1:np.array([-.243,1.553,.196])};WJ={-1:np.array([.215,1.16,-.295]),1:np.array([.161,1.194,.290])}
tor=(~leg)&(sk==0)&(V[0][:,1]>1.36)&(V[0][:,1]<1.6)&(abs(V[0][:,2])<.17)
HT={s:fit(V[0][hand[s]],V[16][hand[s]]) for s in(-1,1)}# the grip of the standing frame is the good one, on both sides
print('hand off by',{s:(V[16][hand[s]].mean(0)-V[0][hand[s]].mean(0)).round(3).tolist() for s in(-1,1)})
WO={-1:(0,-.010,0),1:(0,-.026,.018)}# forearms run into the cuffs of the close-up gloves
def arms(p,p0,S,Wr,hx,rep):# p: corners after the body has moved, S and Wr: joints there, hx: the hand's own transform, frame 0 -> grip
  o=p.copy()
  for s in(-1,1):
    pole=np.array([-.35,-.8,s*.62]);E0,W0,_=two(S[s],Lu,Lf,Wr[s],pole);R,t=hx[s];W1=R@WJ0[s]+t+np.array(WO[s]);E1,W1b,k=two(S[s],Lu,Lf,W1,pole);rep.append((round(float(k),3),E1.round(3).tolist(),W1.round(3).tolist()))
    Ru=rmin(E0-S[s],E1-S[s]);Rf=rmin(W0-E0,W1-E1);u1=nrm(E0-S[s]);u2=nrm(W0-E0);sd=(~leg)&(np.sign(p0[:,2])==s)&(p0[:,1]<1.62);r=p-S[s];a=r@u1;ax_=np.linalg.norm(r-np.outer(a,u1),axis=1);b=(p-E0)@u2
    # shoulder -> upper arm -> forearm -> hand, each taking over softly; the trunk beside the arm stays
    wu=sst(-.05,.12,a)*np.maximum(sst(.165,.215,abs(p[:,2])),sst(-.02,.08,p[:,0]))*(1-sst(.15,.20,ax_)*(b<0))*sd;wf=sst(-.05,.05,b)*wu;wh=np.where(hand[s],1.,sst(Lf-.045,Lf+.01,b))*np.where(sd,1,0)*(p0[:,0]>.05)
    wh=np.where(hand[s],1.,wh)[:,None];wu,wf=wu[:,None],wf[:,None]
    up=S[s]+r@Ru.T;fo=E1+(p-E0)@Rf.T;ha=p0@R.T+t;o=o*(1-wu)+wu*(up*(1-wf)+wf*fo) if s<0 else o*(1-wu)+wu*(up*(1-wf)+wf*fo);o=np.where(hand[s][:,None],ha,o*(1-wh)+wh*ha)
  return o
WJ0=WJ;OUT=[];PIT=[];BLOG=[]
for f in range(17):
  st=f==16;ph=2*np.pi*f/16;roll=0. if st else np.radians(2.0)*np.sin(ph);dy,dx,dz=(-.040,-.005,-.015) if st else (DY,DX,0);sp=spine(f)
  p=upper(V[f],f,sp,roll,dy,dx,dz);R,t=fit(V[0][tor],V[f][tor]);S={s:upper((R@SJ[s]+t)[None],f,sp,roll,dy,dx,dz)[0] for s in SJ};Wr={}
  for s in(-1,1):Rh,th=fit(V[0][hand[s]],V[f][hand[s]]);Wr[s]=upper((Rh@WJ[s]+th)[None],f,sp,roll,dy,dx,dz)[0]
  rep=[]
  # hands turned about the bar until the wrist is in line with the forearm
  hx=HT if st else {s:(lambda R0,t0,Z:(Z@R0,Z@(t0-[.311,1.116,0])+[.311,1.116,0]))(*HT[s],rax((0,0,1),-np.radians(12))) for s in HT};p=arms(p,V[0],S,Wr,hx,rep)
  # pelvis: frame 0 -> here
  hem=(~leg)&(V[0][:,1]<1.2)&(sk==0)&(abs(V[0][:,2])<.2);Rp,tp=fit(V[0][hem],p[hem]);B=[(Rp,tp)];pit=[];kr=[]
  for k,(sg,o) in enumerate(((-1,0),(1,np.pi))):
    hip,kn,an=J[k];ball,pt,edge=SH[k];H=Rp@hip+tp;H_=(Rp@J[1-k][0]+tp);H=np.array([(H[0]+H_[0])/2+.35*(H[0]-H_[0])*st,(J[0][0][1]+J[1][0][1])/2-hip[1]+H[1],H[2]]);L1,L2=np.linalg.norm(kn-hip),np.linalg.norm(an-kn)
    if st and sg<0:# on the road
      d=np.radians(7);gz=-.335;R=rax((1,0,0),STAND)@rax((0,0,1),-(d+pt))@rax((0,1,0),np.radians(6));T=np.array([H[0]+.11,gz*-np.tan(STAND)+.004,gz])
    else:
      a=np.radians(-38) if st else ph+o;d=pitch(a);R=rax((0,0,1),-(d+pt));T=np.array([.02+.165*np.cos(a)+.012*np.sin(d),.30-.165*np.sin(a)+.012*np.cos(d),ball[2]+sg*.028])
    t=T-R@ball;A=R@an+t;K,A2,r_=two(H,L1,L2,A,np.array([1.,.25,sg*(.10 if not(st and sg<0) else -.05)]));kr.append((round(r_,3),round(float(np.degrees(np.arccos(np.clip(nrm(K-H)@nrm(A-K),-1,1)))))));pit.append(d)
    Rt=rmin(Rp@(kn-hip),K-H)@Rp;Rc=rmin(Rt@(an-kn),A-K)@Rt;B+=[(Rt,H-Rt@hip),(Rc,K-Rc@kn),(R,t)]
  p[m]=sum(Wt[:,b,None]*(X[0]@B[b][0].T+B[b][1]) for b in range(7));OUT.append(p);PIT.append(pit);print(f,'legs: reach, knee bend',kr,'arms reach',rep)
O=np.array(OUT);Q=np.round(O*8000).astype(np.int32)
# normals: as the old ones were made, corners at one place share theirs; the old normal's own twist from the plain one is kept
_,wd=np.unique(P[0],axis=0,return_inverse=True);wd=wd.ravel()
def normals(U):
  fn=np.cross(U[I[:,1]]-U[I[:,0]],U[I[:,2]]-U[I[:,0]]);a=np.zeros((wd.max()+1,3))
  for c in range(3):np.add.at(a,wd[I[:,c]],fn)
  a=a[wd];return a/(np.linalg.norm(a,axis=1,keepdims=True)+1e-12)
print('old normals agree',(normals(V[0])*N[0]/127).sum(1).mean().round(4));NN=np.stack([normals(o) for o in O]);NN=np.round(NN*127).astype(np.int32)
np.savez(os.path.dirname(os.path.abspath(__file__))+'/new.npz',V=O[[0,4,8,12,16]],I=I,ph=np.array([0,.25,.5,.75,.5-38/360]),pit=np.array(PIT)[[0,4,8,12,16]],all=O)
# ---- written as split.py does
z=lambda a:base64.b64encode(min(zlib.compress(a,9),(lambda c:c.compress(a)+c.flush())(zlib.compressobj(9,8,15,9)),key=len)).decode()
def zz(v,b):
  v=np.asarray(v,np.int32);k=1<<(b-1);v=((v+k)&(2*k-1))-k;return((v<<1)^(v>>31))&(2*k-1)
lohi=lambda v:[(v&255).astype(np.uint8),(v>>8).astype(np.uint8)];d1=lambda v:np.diff(v.astype(np.int32),prepend=0)
T,F=17,16;fr=lambda x:[x[f]-(0 if f==0 else x[0] if f>=F or f==1 else 2*x[f-1]-x[f-2]) for f in range(T)];pp,nn=fr(Q),fr(NN)
v=np.concatenate([d1(pp[f][:,a]) for a in range(3) for f in range(T)]);w=np.concatenate([d1(nn[f][:,a]) for a in range(3) for f in range(T)])
q['z']=z(b''.join(x.tobytes() for x in[*lohi(zz(v,16)),zz(w,8).astype(np.uint8),*lohi(zz(d1(uv[:,0]),16)),*lohi(zz(d1(uv[:,1]),16)),*lohi(zz(d1(I.ravel()),16)),zz(d1(sk),8).astype(np.uint8),zz(d1(lg),8).astype(np.uint8)]))
q.pop('lk',None);open(sys.argv[2],'w').write(h+'window.WRIDER='+json.dumps(q,separators=(',',':'))+';');print('size',os.path.getsize(sys.argv[1]),'->',os.path.getsize(sys.argv[2]))
