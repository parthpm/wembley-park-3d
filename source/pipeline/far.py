import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import tifffile,numpy as np,json,cv2,math,base64,shapefile,logging,time
logging.disable(50);from scipy import ndimage as nd
from shapely.geometry import Polygon
t0=time.time()
WD=np.nan_to_num(tifffile.imread('lidar/wd.tif').astype(np.float32));WT=tifffile.imread('lidar/wt.tif').astype(np.float32)
X0,N1=516300-519367,189200-185525 # west,north local
px=lambda x,n:((x-X0)/4,(N1-n)/4)
nds=WD-WT;H,W=nds.shape
B=json.load(open('osmap/b.json'))
out=[];mask=np.zeros((H,W),np.uint8);core=(-842,-456,712,1180)
for g in B['Building']+B['ImportantBuilding']:
  p=np.array(g[0]);
  if len(p)<4:continue
  q=np.array([px(*c) for c in p]);cv2.fillPoly(mask,[np.round(q*16).astype(np.int32)],1,shift=4)
  c=p.mean(0)
  if core[0]<c[0]<core[2] and core[1]<c[1]<core[3]:continue
  P=Polygon(p)
  if not P.is_valid:P=P.buffer(0)
  if P.geom_type!='Polygon' or P.area<28:continue
  P=P.simplify(1.2);r=list(P.exterior.coords)[:-1]
  if len(r)<3 or len(r)>40:r=r[:40]
  x0,y0,x1,y1=[int(v) for v in(q[:,0].min(),q[:,1].min(),q[:,0].max()+1,q[:,1].max()+1)];x0,y0=max(0,x0),max(0,y0)
  hh=nds[y0:y1+1,x0:x1+1];
  if hh.size==0:continue
  h=float(np.percentile(hh,80));h=h if h>2.5 else 6.5
  gr=float(np.nanpercentile(WT[y0:y1+1,x0:x1+1],20))-32
  out.append((r,gr,h))
print('far buildings',len(out),round(time.time()-t0,1))
b=bytearray()
for r,gr,h in out:
  b+=np.array([len(r),round(gr*10),round(h*10)],np.int16).tobytes()+np.round(np.array(r)*2).astype(np.int16).tobytes()
# trees
tz=np.where((nds>4)&(nds<26)&(cv2.dilate(mask,np.ones((3,3)))==0),nds,0);mx=(nd.maximum_filter(tz,3)==tz)&(tz>4);Y,X=np.nonzero(mx);x=X0+X*4+2;n=N1-Y*4-2;z=tz[Y,X]
k=~((x>core[0])&(x<core[2])&(n>core[1])&(n<core[3]));x,n,z=x[k],n[k],z[k];rs=np.random.default_rng(1);s=rs.permutation(len(x))[:26000]
print('far trees',len(x))
T=np.c_[x[s]*2,n[s]*2,z[s]*10].round().astype(np.int16).tobytes()
G=nd.uniform_filter(WT,5)[2::5,2::5];print('terr',G.shape)
TT=np.round((G-32)*50).astype(np.int16)
# ground image
M=2600;sc=M/6200
im=np.zeros((round(6500*sc),M,3),np.uint8);im[:]=(106,120,112)[::1]
def rd(f):
  r=shapefile.Reader('osmap/y/'+f)
  for s in r.iterShapes(bbox=(516300,182700,522500,189200)):
    ps=list(s.parts)+[len(s.points)]
    yield [np.round(np.array([((x-516300)*sc,(189200-y)*sc) for x,y in s.points[a:b]])*16).astype(np.int32) for a,b in zip(ps,ps[1:])]
noise=cv2.resize(np.random.default_rng(2).integers(0,60,(650,620),np.uint8),(M,im.shape[0]),interpolation=cv2.INTER_CUBIC).astype(int)
im=np.clip(im.astype(int)-30+noise[...,None]*np.array([.8,1,.9]),0,255).astype(np.uint8)
for f,c in(('TQ_GreenspaceArea',(58,112,92)),('TQ_Woodland',(44,72,58)),('TQ_SurfaceWater_Area',(92,84,66))):
  try:
    for p in rd(f):cv2.fillPoly(im,p,c,cv2.LINE_AA,4)
  except Exception as e:print(f,e)
for p in rd('TQ_Road'):cv2.polylines(im,p,False,(112,114,116),3,cv2.LINE_AA,4)
cv2.imwrite('far.jpg',im,[1,82]);J=open('far.jpg','rb').read()
e=lambda v:base64.b64encode(v).decode()
s='// Wider area (6.2 x 6.5 km). Buildings, roads: OS OpenMap Local Oct 2026. Heights: EA LIDAR. OGL v3.\nwindow.WEMBLEY_FAR='+json.dumps(dict(n=len(out),b=e(bytes(b)),t=e(T),ter=e(TT.tobytes()),nx=G.shape[1],nz=G.shape[0],x0=X0+10,n0=N1-10,s=20,img='data:image/jpeg;base64,'+e(J)),separators=(',',':'))+';'
open(ROOT+'data/far.js','w').write(s);print('MB',len(s)/1e6,round(time.time()-t0,1))
