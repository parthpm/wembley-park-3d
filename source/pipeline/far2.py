# Wider city: house by house. Inputs: OS OpenMap Local TQ (OGL v3), EA LIDAR 4 m surface/terrain (OGL v3),
# open terrain tiles beyond 3 km (Mapzen/Tilezen terrarium on AWS). usage: far2.py <os shapefile dir> <lidar dir> <dem.npy> <out js>
import sys,numpy as np,cv2,math,base64,io,json,shapefile,tifffile,logging,time,shapely
logging.disable(50);from shapely.geometry import Polygon,LineString;from shapely.ops import split as cut
from scipy.spatial import cKDTree;from scipy import ndimage as nd;from PIL import Image
OS,LI,DEM,OUT=sys.argv[1:5];E0,N0=519367,185525;t0=time.time();rs=np.random.default_rng(5)
def say(*a):print(*a,round(time.time()-t0,1),flush=True)
WD=np.nan_to_num(tifffile.imread(LI+'/wd.tif').astype(np.float32));WT=tifffile.imread(LI+'/wt.tif').astype(np.float32);X0,N1=516300-E0,189200-N0;nds=WD-WT
def rd(f,b,rec=None):
  r=shapefile.Reader(OS+'/TQ_'+f)
  for s in r.iterShapeRecords(bbox=(b[0]+E0,b[1]+N0,b[2]+E0,b[3]+N0)):
    ps=list(s.shape.parts)+[len(s.shape.points)];A=[np.array(s.shape.points[a:b_])-(E0,N0) for a,b_ in zip(ps,ps[1:])]
    yield (A,s.record[rec] if rec else None)
BB=(X0,-2835,X0+6200,N1);core=(-842,-456,712,1180);near=(-430,-280,470,920)
inb=lambda b,x,n:b[0]<x<b[2] and b[1]<n<b[3]
# ---- roads
HW={'Restricted Local Access Road':1.9,'Local Access Road':1.9,'Shared Use Carriageway':2.2,'Local Road':2.9,'Minor Road':3.6,'B Road':4.2,'A Road':4.8,'Primary Road':6}
def hw(c):
  if 'Motorway' in c:return 11
  if 'Dual' in c:return 9.5 if 'Primary' in c else 7
  return HW.get(c,2.9)
roads=[(p,hw(c)) for A,c in rd('Road',BB,3) for p in A];rails=[p for A,c in rd('RailwayTrack',BB) for p in A]
def dens(p,s=1.):
  o=[]
  for a,b in zip(p,p[1:]):
    L=np.hypot(*(b-a));k=max(1,int(L/s));o.append(a+(b-a)*np.arange(k)[:,None]/k)
  return np.vstack(o+[p[-1:]])
SC=2600/6200;M,MH=2600,round(6500*SC);gx=X0+(np.arange(M)+.5)/SC;gn=N1-(np.arange(MH)+.5)/SC;PX=np.stack(np.meshgrid(gx,gn),-1).reshape(-1,2).astype(np.float32)
sdf=np.full(len(PX),99,np.float32)
for w in sorted({w for _,w in roads}):
  t=cKDTree(np.vstack([dens(p) for p,v in roads if v==w]));d,_=t.query(PX,distance_upper_bound=40,workers=6);sdf=np.minimum(sdf,np.where(np.isinf(d),99,d)-w)
SDF=sdf.reshape(MH,M);say('sdf',len(roads))
sd=lambda x,n:SDF[min(MH-1,max(0,int((N1-n)*SC))),min(M-1,max(0,int((x-X0)*SC)))]
# ---- buildings -> near-rectangular parts
def obb(P):
  c=np.array(P.minimum_rotated_rectangle.exterior.coords)[:4];a,b=c[1]-c[0],c[2]-c[1];la,lb=np.hypot(*a),np.hypot(*b)
  if la<lb:a,la,lb=b,lb,la
  return math.atan2(a[1],a[0]),la,lb,c.mean(0)
def parts(P,k=0):
  mr=P.minimum_rotated_rectangle.area
  if P.area<60 or P.area/mr>.86 or k>4:return[P]
  c=np.array(shapely.geometry.polygon.orient(P).exterior.coords)[:-1];n=len(c);best=None
  for i in range(n):
    a,b,d=c[i-1],c[i],c[(i+1)%n];u,v=b-a,d-b
    if u[0]*v[1]-u[1]*v[0]>-1e-3*np.hypot(*u)*np.hypot(*v):continue
    for q in(u/np.hypot(*u),-v/np.hypot(*v)):
      try:g=[x for x in cut(P,LineString([b-q*.02,b+q*200])).geoms if x.geom_type=='Polygon']
      except Exception:continue
      if len(g)<2 or min(x.area for x in g)<14:continue
      s=sum(x.minimum_rotated_rectangle.area for x in g)
      if best is None or s<best[0]:best=(s,g)
  if best is None or best[0]>mr*.97:return[P]
  return[q for g in best[1] for q in parts(g,k+1)]
mask=np.zeros((MH,M),np.uint8);bl=[]
for f in('Building','ImportantBuilding'):
  for A,_ in rd(f,BB):
    p=A[0]
    if len(p)<4:continue
    P=Polygon(p).buffer(0)
    if P.geom_type!='Polygon' or P.area<12:continue
    cv2.fillPoly(mask,[np.round((np.c_[p[:,0]-X0,N1-p[:,1]]*SC-.5)*16).astype(np.int32)],1,cv2.LINE_8,4);bl.append(P)
say('buildings',len(bl));bld=mask>0
def ht(P):
  x0,y0,x1,y1=P.bounds;a,b,c,d=int((x0-X0)/4),int((N1-y1)/4),int((x1-X0)/4)+1,int((N1-y0)/4)+1;a,b=max(0,a),max(0,b);h=nds[b:d+1,a:c+1];g=WT[b:d+1,a:c+1]
  if not h.size:return 6.5,0
  v=float(np.percentile(h,80));return(v if v>2.2 else 2.6 if P.area<45 else 6.5),float(np.nanpercentile(g,20))-32
rec=[];units=[];cnt=[0]*5
for P in bl:
  c=P.centroid;ic=inb(core,c.x,c.y)
  if inb(near,c.x,c.y):continue
  h,gr=ht(P)
  for Q in parts(P.simplify(.6)):
    if Q.area<10:continue
    a,L,W,ce=obb(Q);r=np.array(Q.simplify(.5).exterior.coords)[:-1]
    if len(r)<3:continue
    if len(r)>60:r=r[::2]
    s=rs.random()
    if Q.area<48 and h<6:ty,ev,rg=4,min(h,2.7),min(h,2.7)+.02
    elif h<12.8 and W<14.5:
      ty=0 if s<.42 or L/W>2.6 else 1;rise=min(W*.5*.82,h*.42);rg=h+rise*.18;ev=rg-rise
      if ev<2.5 or h<4:ev=max(2.5,ev);rg=max(ev+.5,rg)
    elif h<13:ty,ev,rg=2,h-.4,h+min(1.6,W*.03)
    else:ty,ev,rg=3,h,h
    cnt[ty]+=1
    me=[ty,gr,ev,rg,a,r,ic,0,0,ce,L,W2:=Q.area/L/2];
    if not ic:rec.append(me)
    if ty<2 and L<140:
      if ic:rec.append(me)
      k=max(1,round(L/6.4) if L/W>1.75 or L>17 else 2 if L>10.5 else 1);u=np.array([math.cos(a),math.sin(a)]);nn=np.array([-u[1],u[0]]);
      A,B=(np.mean([sd(*(ce+u*q*L+nn*s_*(W2+6)))for q in(-.3,0,.3)])for s_ in(1,-1));f=nn if A<=B else-nn;me[7]=k;me[8]=int(A<=B)
      for i in range(k):
        q=ce+u*((i+.5)/k-.5)*L
        def ray(d,mx,l0):
          t=W2+1.6
          while t<mx:
            z=q+d*t;X_,Y_=int((z[0]-X0)*SC),int((N1-z[1])*SC)
            if not(0<=X_<M and 0<=Y_<MH):break
            if bld[Y_,X_]:return(t-W2)/2
            if SDF[Y_,X_]<l0:return t-W2-1
            t+=1.2
          return mx-W2
        units.append((q[0],q[1],math.atan2(f[1],f[0]),L/k,W2,ray(-f,34+W2,1.8),ray(f,16+W2,2.),gr,ev,rg,ty,int(i==0)|2*int(i==k-1)))
say('parts',len(rec),cnt,'units',len(units))
U=np.array(units)
# ---- ground colour (sRGB)
base=np.zeros((MH,M,3),np.float32);T=cKDTree(U[:,:2]);(d,ix)=T.query(PX,k=2,distance_upper_bound=60,workers=6);d1,d2=d[:,0].reshape(MH,M),d[:,1].reshape(MH,M);pid=np.where(ix[:,0]<len(U),ix[:,0],0).reshape(MH,M);has=np.isfinite(d1);d1=np.where(has,d1,99);d2=np.where(np.isfinite(d2),d2,199)
def nz(s,seed):
  r=np.random.default_rng(seed);return cv2.resize(r.random((max(4,int(MH/s)),max(4,int(M/s))),np.float32),(M,MH),interpolation=cv2.INTER_CUBIC)
n1=nz(2,1);n2=nz(7,2);n3=nz(40,3);n0=np.random.default_rng(9).random((MH,M),np.float32)
G1=np.array([[96,107,58],[84,97,52],[112,114,68],[74,86,46],[122,116,78],[139,130,112],[104,103,84],[88,104,60]],np.float32);R=np.random.default_rng(11).choice(8,len(U)+1,p=[.2,.2,.13,.15,.08,.08,.06,.10]);gar=G1[R[pid]]
V=U[pid];fx,fn=np.cos(V[...,2]),np.sin(V[...,2]);P2=PX.reshape(MH,M,2);along=(P2[...,0]-V[...,0])*fx+(P2[...,1]-V[...,1])*fn;del V
fr=(along>0)&(SDF<14);DR=np.array([[134,126,116],[116,111,106],[142,122,108],[104,112,72],[128,124,118]],np.float32)[np.random.default_rng(12).integers(0,5,len(U)+1)[pid]]
gar=np.where(fr[...,None],DR,gar);pat=(~fr)&(along<0)&(-along<U[pid,4]+3.2);gar=np.where(pat[...,None],gar*.45+np.array([146,138,126])*.55,gar)
hed=np.exp(-((d2-d1)/2.2)**2)*np.where(fr,.35,1);gar=gar*(1-.38*hed[...,None])
gar*=(.80+.40*n1)[...,None]
park=np.stack([88+24*n3+12*n2,99+16*n3+12*n2,56+16*n3+8*n2],-1)*(.90+.20*n1)[...,None]
big=cv2.dilate(((mask>0)&(d1>16)).astype(np.uint8),np.ones((3,3)));big=cv2.blur(cv2.morphologyEx(big,cv2.MORPH_CLOSE,np.ones((15,15))).astype(np.float32),(9,9))
hard=np.stack([126+26*n2,122+25*n2,115+24*n2],-1)*(.84+.30*n1)[...,None]
wg=np.clip((40-d1)/6,0,1);wg[~has]=0;im=park*(1-wg[...,None])+gar*wg[...,None];wh=np.clip(big*2.2,0,1)*(1-np.clip((22-d1)/8,0,1)*.9);im=im*(1-wh[...,None])+hard*wh[...,None]
ip=lambda p,s=SC,x0=X0,n1_=N1:np.round((np.c_[p[:,0]-x0,n1_-p[:,1]]*s-.5)*16).astype(np.int32)
def fill(ps,col,a=1.):
  m=np.zeros((MH,M),np.uint8);cv2.fillPoly(m,[ip(p) for p in ps],255,cv2.LINE_AA,4);m=(m/255.*a)[...,None];im[:]=im*(1-m)+np.array(col,np.float32)*m*(.86+.28*n1)[...,None]
sch=0
for A,c in rd('FunctionalSite',BB,3):
  if c!='Education':continue
  P=Polygon(A[0]).buffer(0)
  if P.geom_type!='Polygon':continue
  fill([A[0]],(108,119,66),.85);sch+=1
  x0,y0,x1,y1=P.bounds
  for _ in range(60): # a marked pitch or two and a tarmac playground where there is room
    q=np.array([rs.uniform(x0,x1),rs.uniform(y0,y1)]);b=rs.choice([0,1,2]);w,l=((50,80),(32,50),(17,30))[b];t=rs.uniform(0,math.pi);c_=np.array([math.cos(t),math.sin(t)]);s_=np.array([-c_[1],c_[0]]);K=np.array([q+c_*i*l/2+s_*j*w/2 for i,j in((1,1),(1,-1),(-1,-1),(-1,1))])
    if not P.contains(Polygon(K)):continue
    m=np.zeros((MH,M),np.uint8);cv2.fillPoly(m,[ip(K)],1,8,4)
    if (bld&(m>0)).any() or (SDF[m>0]<1).any() or(im[m>0].std()>40):continue
    if b==2:fill([K],(98,99,102))
    else:
      cv2.polylines(im,[ip(K)],True,(196,204,180),1,cv2.LINE_AA,4);cv2.polylines(im,[ip(np.array([q+s_*w/2,q-s_*w/2]))],False,(190,198,175),1,cv2.LINE_AA,4)
wd=[p for A,_ in rd('Woodland',BB) for p in A];fill(wd,(58,70,38))
for p in rails:cv2.polylines(im,[ip(p)],False,(82,88,56),8,cv2.LINE_AA,4)
for p in rails:cv2.polylines(im,[ip(p)],False,(92,84,75),4,cv2.LINE_AA,4)
for p in rails:cv2.polylines(im,[ip(p)],False,(70,64,59),1,cv2.LINE_AA,4)
wa=[p for A,_ in rd('SurfaceWater_Area',BB) for p in A];fill(wa,(66,80,82))
# tree canopy read from the laser survey
can=cv2.resize(np.where((nds>3)&(nds<28),1,0).astype(np.float32),(round(1550*4*SC),round(1625*4*SC)),interpolation=cv2.INTER_LINEAR)[:MH,:M];can=np.clip(can*1.5-.35+.5*(n1-.5),0,1)*(1-cv2.dilate(mask,np.ones((2,2))))*.62;wm=np.zeros((MH,M),np.uint8);cv2.fillPoly(wm,[ip(p) for p in wa],1,8,4);can=can*(1-wm)
im=im*(1-can[...,None])+np.stack([62+26*n1,75+27*n1,40+14*n1],-1)*can[...,None];im+=((n0-.5)*13)[...,None]
im=np.clip(im,0,255).astype(np.uint8);say('ground',sch)
def webp(a,q):
  b=io.BytesIO();Image.fromarray(a).save(b,'WEBP',quality=q,method=6);say('webp',a.shape,len(b.getvalue())//1024,'KB');return'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
Image.fromarray(im).save(OUT+'.ground.png');W1=webp(im,46);S1=webp(np.clip((SDF+8)*8,0,255).astype(np.uint8),72)
# ---- beyond 3 km
Z=1400;S2=Z/14400;ox,on=-7200,7800;B2=(ox,on-14400,ox+14400,on);r2=np.random.default_rng(4)
a=r2.random((Z,Z),np.float32);b=cv2.resize(r2.random((Z//6,Z//6),np.float32),(Z,Z),interpolation=cv2.INTER_CUBIC);o=np.stack([84+34*a+16*b,94+30*a+14*b,58+24*a+8*b],-1);q=lambda p:ip(p,S2,ox,on)
houses=np.zeros((Z,Z),np.uint8)
B3=[]
for f in('Building','ImportantBuilding'):
  for A,_ in rd(f,B2):
    p=A[0];c=p.mean(0);cv2.fillPoly(houses,[q(p)],255,cv2.LINE_AA,4)
    if not inb(BB,*c):
      P=Polygon(p)
      if P.is_valid and P.area>1100:
        g,L,W,ce=obb(P);B3.append((ce[0],ce[1],g,L,min(W,P.area/L)))
say('outer big',len(B3));hb=cv2.blur((houses>40).astype(np.float32),(13,13))[...,None];o=o*(1-.35*np.clip(hb*2.5,0,1))+np.array([112,108,96])*.35*np.clip(hb*2.5,0,1)
for A,c in rd('Road',B2,3):
  w=hw(c)
  if w>2:
    for p in A:cv2.polylines(o,[q(p)],False,(128,126,122),2 if w>4.5 else 1,cv2.LINE_AA,4)
m=(houses/255.)[...,None];RC=np.array([[134,92,76],[118,88,76],[106,98,92],[128,104,88],[140,134,128]],np.float32)[r2.integers(0,5,(Z//3+1,Z//3+1))].repeat(3,0).repeat(3,1)[:Z,:Z];m=m*(1-.75*np.clip(b*1.6-.35,0,1))[...,None];o=o*(1-m)+RC*(.72+.36*a[...,None])*m
for f,c in(('Woodland',(56,68,38)),('SurfaceWater_Area',(70,84,88))):
  z=np.zeros((Z,Z),np.uint8);cv2.fillPoly(z,[q(p) for A,_ in rd(f,B2) for p in A],255,cv2.LINE_AA,4);z=(z/255.)[...,None];o=o*(1-z)+np.array(c)*(.85+.3*a[...,None])*z
o=np.clip(o,0,255).astype(np.uint8);Image.fromarray(o).save(OUT+'.outer.png');W2_=webp(o,50)
H=np.load(DEM)-32;H=nd.gaussian_filter(H,.8)
# ---- trees: tallest first in the open, thinned at random
tz=np.where((nds>4)&(nds<28),nds,0);tz[cv2.resize(mask,(nds.shape[1],nds.shape[0]),interpolation=cv2.INTER_AREA)>0]=0;mx=(nd.maximum_filter(tz,3)==tz)&(tz>4);Y,X=np.nonzero(mx);x=X0+X*4+2.;n=N1-Y*4-2.;z=tz[Y,X];rn=np.random.default_rng(1);x+=rn.uniform(-1.6,1.6,len(x));n+=rn.uniform(-1.6,1.6,len(x))
k=~((x>core[0])&(x<core[2])&(n>core[1])&(n<core[3]));x,n,z=x[k],n[k],z[k];s=rn.permutation(len(x))[:34000];say('trees',len(x));TT=np.c_[x[s]*5,n[s]*5,z[s]*10].round().astype(np.int16).tobytes()
G=nd.uniform_filter(WT,5)[2::5,2::5]
b=bytearray()
for ty,gr,ev,rg,a,r,ic,k,f,ce,L,W2 in rec:
  b+=np.array([len(r)|ty<<8,k|f<<8|int(ic)<<9,round(gr*10),round(ev*10),round(rg*10),round(a*1e4)],np.int16).tobytes()
  if k:b+=np.array([ce[0]*10,ce[1]*10,L*10,W2*100]).round().clip(-32767,32767).astype(np.int16).tobytes()
  b+=np.round(np.array(r)*10).clip(-32767,32767).astype(np.int16).tobytes()
UN=np.c_[(U[:,5].clip(0,40)*6),(U[:,6].clip(0,40)*6)].round().astype(np.uint8) # garden depth behind and in front of every house, in the same order
RD=bytearray()
for p,w in roads:
  p=np.array(LineString(p).simplify(.8).coords)
  if w>2.5 and not inb(core,*p.mean(0)):RD+=np.array([len(p),round(w*10)],np.int16).tobytes()+np.round(p*10).clip(-32767,32767).astype(np.int16).tobytes()
e=lambda v:base64.b64encode(bytes(v)).decode()
D=dict(n=len(rec),b=e(b),u=e(UN.tobytes()),r=e(RD),t=e(TT),ter=e(np.round((G-32)*50).astype(np.int16).tobytes()),nx=G.shape[1],nz=G.shape[0],x0=X0+10,n0=N1-10,s=20,img=W1,sdf=S1,nu=len(U),o=dict(img=W2_,x0=ox,n0=on,s=160,nx=91,h=e(np.round(H*50).astype(np.int16).tobytes()),b=e(np.round(np.array(B3)*[1,1,1e3,1,1]).astype(np.int16).tobytes())))
print({k:(len(v)//1024 if isinstance(v,str) else v) for k,v in D.items() if k!='o'},{k:(len(v)//1024 if isinstance(v,str) else v) for k,v in D['o'].items()})
s='// Wider area. Buildings, roads, woods, water, sites: OS OpenMap Local Oct 2026, contains OS data (c) Crown copyright and database right 2026. Heights: Environment Agency LIDAR. Both Open Government Licence v3.\n// Hills beyond 3 km: Terrain Tiles by Mapzen (AWS Open Data), incl. EU-DEM produced using Copernicus data and information funded by the European Union. Baked by source/pipeline/far2.py.\nwindow.WEMBLEY_FAR='+json.dumps(D,separators=(',',':'))+';'
open(OUT,'w').write(s);say('MB',len(s)/1e6)
