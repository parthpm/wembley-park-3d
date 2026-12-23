import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import tifffile,numpy as np,json,cv2,math,sys,logging,base64
logging.disable(50)
from scipy import ndimage as nd
from shapely.geometry import Polygon,MultiPolygon,LineString,Point,box
from shapely.ops import unary_union,polygonize,linemerge
from shapely import make_valid,STRtree
from pyproj import Transformer
T=Transformer.from_crs(4326,27700,always_xy=True)
FZ,DT,LZ=[tifffile.imread(f'lidar/{n}.tif').astype(np.float32) for n in('dsm','dtm','lz')]
for g in(FZ,DT,LZ):g[g<-50]=np.nan
E0,N0,Y0=519367,185525,32.0   # local origin: stadium centre, y=ASL-32
W,Hh=1600,1650
def px(x,n):return x+E0-518500, 186710-(n+N0)
els=json.load(open('osm/map.json'))['elements'];I={(e['type'],e['id']):e for e in els}
def nd_xy(e):
  a,b=T.transform(e['lon'],e['lat']);return a-E0,b-N0
def wpts(e):return [nd_xy(I['node',n]) for n in e['nodes'] if('node',n) in I]
def polys(e):
  if e['type']=='way':
    p=wpts(e);
    if len(p)<4 or e['nodes'][0]!=e['nodes'][-1]:return []
    g=make_valid(Polygon(p))
  else:
    o=[LineString(wpts(I['way',m['ref']])) for m in e['members'] if m['type']=='way' and m['role']!='inner' and('way',m['ref']) in I and len(wpts(I['way',m['ref']]))>1]
    i=[LineString(wpts(I['way',m['ref']])) for m in e['members'] if m['type']=='way' and m['role']=='inner' and('way',m['ref']) in I]
    g=unary_union(list(polygonize(unary_union(o)))) if o else Polygon()
    if i:g=g.difference(unary_union(list(polygonize(unary_union(i)))))
  return [q for q in getattr(g,'geoms',[g]) if q.geom_type=='Polygon' and q.area>4]
def mask(p,pad=0):
  m=np.zeros((Hh,W),np.uint8)
  f=lambda r:np.round(np.array([px(*c[:2]) for c in r.coords])*16).astype(np.int32)
  cv2.fillPoly(m,[f(p.exterior)]+[f(r) for r in p.interiors],1,shift=4);return m
ndsm=np.nan_to_num(FZ-DT);
def r1(v):return round(float(v),1)
def ring(r):
  c=list(r.coords)[:-1];return [r1(v) for p in c for v in p[:2]]
B=[];seen=[]
EXC={912489,27784957,116537666,377915368,3808860,287131774,287131758,287131759}
blds=[]
for e in els:
  t=e.get('tags',{})
  if e['type']=='node' or 'building' not in t or e['id'] in EXC or t.get('name')=='Olympic Office Centre':continue
  for p in polys(e):blds.append((p,t,e['id']))
blds.sort(key=lambda b:b[0].area)
tree=STRtree([b[0] for b in blds])
LV={'Solar':1.7,'Luna':1.7,'Canvas - Arthur House':20,'Alameda':15,'Repton Gardens':1.4,'Elvin Gardens':1.4,'Canada Gardens':1.4,'Achillea House':14,'Galium House':17,'Pullman House':21,'Pearce House':13,'Wealdstone Court':13,'Mundo Pixar Experience':4,'2 Oasis Way':12,'1 Oasis Way':15,'Marigold Apartments':16,'Zinnia Apartments':14,'Bluebell Apartments':12,'Cosmos Apartment':13,'Poppy Apartments':18}
need=[]
occupied=np.zeros((Hh,W),np.uint8)
def clean_poly(p,ang,tol=2.2):
  "rectilinearise: rotate, simplify, snap near-axis edges, rotate back"
  c,s=math.cos(ang),math.sin(ang)
  q=np.array(p.exterior.simplify(tol).coords)[:-1]
  if len(q)<4:return p
  r=np.c_[q[:,0]*c+q[:,1]*s,-q[:,0]*s+q[:,1]*c]
  for _ in range(2):
    for i in range(len(r)):
      j=(i+1)%len(r);d=r[j]-r[i]
      if abs(d[1])<.38*abs(d[0]):m=(r[i,1]+r[j,1])/2;r[i,1]=r[j,1]=m
      elif abs(d[0])<.38*abs(d[1]):m=(r[i,0]+r[j,0])/2;r[i,0]=r[j,0]=m
  o=make_valid(Polygon(np.c_[r[:,0]*c-r[:,1]*s,r[:,0]*s+r[:,1]*c]))
  if o.geom_type!='Polygon':
    o=max((g for g in getattr(o,'geoms',[]) if g.geom_type=='Polygon'),key=lambda g:g.area,default=p)
  return o.simplify(.3)
def angle(p):
  c=np.array(p.minimum_rotated_rectangle.exterior.coords);d=c[1]-c[0];d2=c[2]-c[1]
  if np.hypot(*d2)>np.hypot(*d):d=d2
  return math.atan2(d[1],d[0])
def emit(p,base,top,t,id,roof=None):
  if p.is_empty or top-base<1.5:return
  for q in getattr(p,'geoms',[p]):
    if q.geom_type!='Polygon' or q.area<6:continue
    q=q.simplify(.25)
    B.append(dict(p=ring(q.exterior),h=[ring(r) for r in q.interiors if Polygon(r).area>6],b=r1(base-Y0),t=r1(top-Y0),n=t.get('name',''),k=t.get('building','yes'),a=round(angle(q),3),r=roof or 0,i=id))
from scipy.spatial import Delaunay
def pitched(p,eave,ridge):
  "hip/gable roof over any footprint: height grows with distance from the wall, ridge = medial axis"
  x0,y0,x1,y1=p.bounds;s=2.;W2,H2=int((x1-x0)*s)+5,int((y1-y0)*s)+5
  if W2*H2>400000:return None
  m=np.zeros((H2,W2),np.uint8);f=lambda r:np.round(np.array([((c[0]-x0)*s+2,(c[1]-y0)*s+2) for c in r.coords])*16).astype(np.int32)
  cv2.fillPoly(m,[f(p.exterior)]+[f(r) for r in p.interiors],1,shift=4)
  d=cv2.distanceTransform(m,cv2.DIST_L2,5);dm=d.max()/s
  if dm<1.2:return None
  L=cv2.Laplacian(cv2.GaussianBlur(d,(3,3),.8),cv2.CV_32F);Y,X=np.nonzero((L<-.38)&(d>1.6))
  if len(X)<1:return None
  o=np.argsort(-d[Y,X]);P=[];
  for i in o:
    q=(X[i],Y[i])
    if all((q[0]-a)**2+(q[1]-c)**2>(2.6*s)**2 for a,c,_ in P):P.append((q[0],q[1],d[Y[i],X[i]]/s))
    if len(P)>60:break
  ex=[];
  for r in [p.exterior]+list(p.interiors):
    c=np.array(r.coords)
    for a,e in zip(c,c[1:]):
      n=max(1,int(np.hypot(*(e-a))//5))
      ex+=[tuple(a+(e-a)*k/n)+(0,) for k in range(n)]
  V=ex+[((a-2)/s+x0,(c-2)/s+y0,z) for a,c,z in P];V=np.array(V)
  try:T=Delaunay(V[:,:2]).simplices
  except Exception:return None
  pp=p.buffer(.05);T=[t for t in T if pp.contains(Point(*V[t,:2].mean(0))) and V[t,2].max()>0]
  if not T or sum(Polygon(V[t,:2]).area for t in T)<.8*p.area:return None
  z=eave+V[:,2]*min(.95,max(.35,(ridge-eave)/dm))
  o=[]
  for t in T:
    a,c,e=V[t]
    if (c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0])<0:t=t[::-1]
    o+=[int(i) for i in t]
  return dict(v=[r1(q) for (x,y,_),zz in zip(V,z) for q in(x,y,zz-Y0)],t=o)
SUB=[((87,337),21),((130,351),9),((85,420),16),((130,405),12),((128,436),26),((101,487),4),((412,412),13),((-89,811),13),((-85,817),8),((-183,874),13),((92,209),1.6)]
for idx,(p,t,id) in enumerate(blds):
  m0=mask(p);occupied|=m0
  x,n=p.representative_point().coords[0];X,Yy=px(x,n)
  if not(5<X<W-5 and 5<Yy<Hh-5):continue
  rp=p
  for j in tree.query(p):
    q=blds[j]
    if j<idx and q[0].area<p.area*.9 and q[0].intersection(p).area>.6*q[0].area and q[1].get('building')!='roof':
      rp=make_valid(rp.difference(q[0].buffer(.05)))
  rp=unary_union([g.buffer(-.6).buffer(.6,join_style=2) for g in getattr(rp,'geoms',[rp]) if g.geom_type=='Polygon' and g.area>12])
  if rp.is_empty:continue
  for q in getattr(rp,'geoms',[rp]):
    if q.geom_type!='Polygon':continue
    m=mask(q)>0
    if m.sum()<6:continue
    me=nd.binary_erosion(m,iterations=1) if m.sum()>60 else m
    if me.sum()<6:me=m
    gr=float(np.nanpercentile(DT[m],15));h=ndsm[me];hm=float(np.median(h))
    lv=t.get('building:levels');lv=float(lv) if lv and lv.replace('.','').isdigit() else None
    L=LV.get(t.get('name'));kind=t.get('building')
    for (sx,sn),sl in SUB:
      if p.contains(Point(sx,sn)) and p.area<3000 and not t.get('name'):L=sl
    if kind in('roof','canopy'):
      hh=max(3.2,hm if hm>2 else 3.5);B.append(dict(p=ring(q.exterior),h=[],b=r1(gr+hh-.35-Y0),t=r1(gr+hh-Y0),n=t.get('name',''),k='canopy',a=round(angle(q),3),r=0,i=id));continue
    if L or hm<2.6 or(lv and lv>=8 and lv*3.05>float(np.percentile(h,85))*1.35):
      if not L and not lv:
        need.append((t.get('name'),kind,round(q.area),round(x),round(n),round(hm,1)))
        ho=t.get('height');H=float(ho) if ho else(14 if kind in('apartments','dormitory') else 7 if q.area>300 else 5 if q.area>50 else 3)
      else:H=(L or lv)*3.15+1
      emit(q,gr,gr+H,t,id);continue
    # small/house: gabled roof
    if q.area<420 and hm<13 and(lv or 2)<4 and kind not in('retail','industrial') and len(q.exterior.coords)<14:
      ev=gr+float(np.percentile(h,35))*.8+.6;rf=pitched(q,ev,gr+float(np.percentile(h,92))+.3) if q.area>28 else None;emit(q,gr,ev,t,id)
      if rf:B[-1]['rf']=rf
      continue
    # multi-level massing by 1D clustering of heights
    sm=cv2.medianBlur(np.where(m,ndsm,0).astype(np.float32),5);hv=sm[me]
    hist,ed=np.histogram(hv[hv>2],bins=np.arange(2,110,1.5))
    hs=nd.gaussian_filter1d(hist.astype(float),1);pk=[]
    for i in range(len(hs)):
      if hs[i]>=hs[max(0,i-3):i+4].max() and hs[max(0,i-1):i+2].sum()>max(45,.07*me.sum()):pk.append((ed[i]+ed[i+1])/2)
    lev=[]
    for v in pk:
      if not lev or v-lev[-1]>4.5:lev.append(v)
      
    if not lev:lev=[hm]
    emitted=False
    ang=angle(q)
    lowest=lev[0]
    emit(q,gr,gr+lowest,t,id);
    for a,b in zip(lev,lev[1:]):
      z=((sm>(a+b)/2)&m).astype(np.uint8);z=cv2.morphologyEx(z,cv2.MORPH_OPEN,np.ones((5,5)));z=cv2.morphologyEx(z,cv2.MORPH_CLOSE,np.ones((5,5)))
      up=z>0
      cs,_=cv2.findContours(z,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
      for c in cs:
        if cv2.contourArea(c)<40:continue
        pp=Polygon([(X+.5-E0+518500,186710-Y-.5-N0) for X,Y in c[:,0,:]]).buffer(.5,join_style=2)
        cp=make_valid(clean_poly(pp,ang)).intersection(q.buffer(-.02))
        if cp.is_empty:continue
        mm=mask(max(getattr(cp,'geoms',[cp]),key=lambda g:g.area))>0
        hz=sm[mm&up];top=float(np.median(hz[hz<np.percentile(hz,60)+6])) if hz.size else b
        # only this level's height
        nxt=[l for l in lev if l>b]
        if nxt:
          w=hz[hz<(b+nxt[0])/2]
          if w.size>20:top=float(np.median(w))
        emit(cp,gr+a-.3,gr+max(top,b-1),t,id)
print('need heights:',need)
brx=unary_union([g.buffer(2) for e in els if e['type']!='node' and(e.get('tags',{}).get('bridge') or e.get('tags',{}).get('man_made')=='bridge') for g in polys(e) if g.area>30])
# structures OSM lacks: Ordnance Survey OpenMap Local, Oct 2026
OSM_U=unary_union([b[0] for b in blds]);osb=json.load(open('osmap/b.json'));seenc=set();cnt=0
gone=unary_union([q for e in els if e['type']!='node' and e.get('tags',{}).get('landuse')=='construction' for q in polys(e)])
for g in osb['Building']+osb['ImportantBuilding']:
  P0=make_valid(Polygon(g[0],[h for h in g[1:] if len(h)>3]))
  for p in getattr(P0,'geoms',[P0]):
    if p.geom_type!='Polygon' or p.area<9:continue
    x,n=p.representative_point().coords[0]
    if not(-838<x<708 and -452<n<1172):continue
    k=(round(p.centroid.x),round(p.centroid.y),round(p.area))
    if k in seenc:continue
    seenc.add(k)
    if p.intersection(OSM_U).area>.3*p.area or p.intersection(gone).area>.5*p.area or p.intersects(Point(0,10).buffer(185)):continue
    if p.intersects(box(-60,764,24,892)):continue
    p=p.simplify(.35);m=mask(p)>0;m[0]=0
    if m.sum()<5:continue
    occupied|=m.astype(np.uint8);h=ndsm[m];gr=float(np.nanpercentile(DT[m],20));p85=float(np.percentile(h,85));p35=float(np.percentile(h,30));cnt+=1
    d=max(0,p.area/(p.length/2)) # mean width proxy
    if p85<2.6:p85,p35=(6.5,5.) if p.area>45 else (2.8,2.4)
    if p.area<30:emit(p,gr,gr+min(p85,3.2),{'building':'shed'},0);continue
    if p85<12.5 and d<13 and p.area<1600:
      ev=gr+max(2.3,min(p35*.92,p85*.72));rf=pitched(p,ev,gr+p85+.3);emit(p,gr,ev+(0 if rf else .5),{'building':'house'},0)
      if rf:B[-1]['rf']=rf;B[-1]['k']='house'
      continue
    emit(p,gr,gr+float(np.median(h)),{'building':'yes' if p85<12 else 'apartments'},0)
bmask=np.zeros((Hh,W),bool)
rail=unary_union([LineString(wpts(e)).buffer(4) for e in els if e['type']=='way' and e.get('tags',{}).get('railway') in('rail','subway') and len(wpts(e))>1])
hw=unary_union([LineString(wpts(e)).buffer(4) for e in els if e['type']=='way' and e.get('tags',{}).get('highway') in('residential','primary','secondary','tertiary','unclassified') and len(wpts(e))>1])
occ=nd.binary_dilation(occupied,iterations=2);lz=np.nan_to_num(LZ-DT);stad=mask(Point(0,10).buffer(190))>0;smooth=nd.generic_gradient_magnitude(cv2.medianBlur(lz.astype(np.float32),3),nd.sobel)/8
print('buildings',len(B),'lidar-only',cnt)
# trees
notb=~(occ|nd.binary_dilation(bmask,iterations=2)|stad)
tz=np.where(notb&(ndsm>3)&(ndsm<28),ndsm,0).astype(np.float32);tz=cv2.GaussianBlur(tz,(5,5),1)
mx=(nd.maximum_filter(tz,size=7)==tz)&(tz>3)
TR=[]
br=unary_union([g for e in els if e['type']!='node' and(e.get('tags',{}).get('bridge') or e.get('tags',{}).get('man_made')=='bridge') for g in(polys(e) or([LineString(wpts(e)).buffer(9)] if e['type']=='way' and len(wpts(e))>1 else []))])
pts=[]
for Y,X in zip(*np.nonzero(mx)):
  x,n=X+.5+518500-E0,186710-Y-.5-N0
  pt=Point(x,n)
  if (lz[max(0,Y-1):Y+2,max(0,X-1):X+2].mean()>tz[Y,X]*.97 and smooth[Y,X]<.25) or br.contains(pt) or rail.contains(pt) or hw.buffer(-1.5).contains(pt):continue
  if -45<x<30 and 190<n<760:continue
  pts.append((x,n,tz[Y,X]))
osmT=[nd_xy(e) for e in els if e['type']=='node' and e.get('tags',{}).get('natural')=='tree']
from scipy.spatial import cKDTree
k=cKDTree(osmT);
pts=[p for p in pts if k.query(p[:2])[0]>4]
TR=[(x,n,8.5 if abs(x)<60 else 9) for x,n in osmT]+pts
print('trees',len(osmT),len(pts))
TRo=[v for x,n,h in TR for v in(r1(x),r1(n),r1(h))]
# terrain 4m, with structure footprint heights
st=4;G=nd.uniform_filter(np.nan_to_num(DT,nan=40),3)
gx=np.arange(-840,713,st);gn=np.arange(1180,-461,-st)   # x cols, n rows (north first)
ter=[]
for n in gn:
  for x in gx:
    X,Y=px(x,n);ter.append(int(round((G[int(np.clip(Y,0,Hh-1)),int(np.clip(X,0,W-1))]-Y0)*100)))
def zs(p,g=DT):
  X,Y=px(*p);X=int(np.clip(X,1,W-2));Y=int(np.clip(Y,1,Hh-2));return float(np.nanmedian(g[Y-1:Y+2,X-1:X+2]))-Y0
lines=[];areas=[];decks=[];ribs=[];rails=[];plats=[];steps=[]
WD=dict(primary=11,secondary=9,tertiary=8,unclassified=7.5,residential=6.5,service=4.5,pedestrian=6,footway=2.4,cycleway=2.4,path=2,steps=3,primary_link=6,tertiary_link=6)
for e in els:
  t=e.get('tags',{})
  if e['type']=='node':continue
  h=t.get('highway');isdeck=t.get('man_made')=='bridge' or(t.get('bridge') in('yes',) and t.get('area')=='yes')
  ps=polys(e) if e['type']=='relation' or(e['type']=='way' and e['nodes'][0]==e['nodes'][-1]) else []
  if isdeck or e['id'] in(12932860,12932894):
    for p in ps:
      m=mask(p)>0;d=(FZ-DT)[m];
      if m.sum()<5:continue
      decks.append(dict(p=ring(p.exterior),h=[ring(r) for r in p.interiors],y=r1(np.nanmedian(FZ[m])-Y0),z=[r1(zs(c,FZ)) for c in list(p.exterior.coords)[:-1]],n=t.get('name',''),i=e['id']))
    continue
  if t.get('railway')=='platform' and ps:
    for p in ps:plats.append(dict(p=ring(p.exterior),y=r1(np.nanmedian([zs(c) for c in p.exterior.coords]))))
    continue
  if e['type']=='way' and t.get('railway') in('rail','subway'):
    q=wpts(e)
    if len(q)>1:rails.append(dict(p=[r1(v) for c in q for v in c],s=t['railway'],nm=t.get('name',''),i=e['id'],br=t.get('bridge','')))
    continue
  c=None
  if ps:
    if h=='pedestrian' or t.get('area:highway')=='footway' or(h=='footway' and t.get('area')=='yes'):c='ped'
    elif t.get('landuse') in('grass','recreation_ground','flowerbed') or t.get('leisure') in('park','garden','dog_park') or t.get('natural') in('scrub','wood','shrubbery','grassland'):c='wood' if t.get('natural') in('scrub','wood','shrubbery') else 'bed' if t.get('landuse')=='flowerbed' else 'grass'
    elif t.get('natural')=='water' or t.get('waterway')=='riverbank':c='water'
    elif t.get('leisure')=='pitch':c='pitch'
    elif t.get('leisure')=='playground':c='play'
    elif t.get('landuse')=='residential':c='resi'
    elif t.get('landuse') in('retail','commercial','industrial','construction'):c='comm'
    elif t.get('landuse')=='railway':c='rail'
    elif t.get('amenity')=='parking' and 'building' not in t:c='park'
    if c:
      for p in ps:areas.append(dict(c=c,p=ring(p.exterior),h=[ring(r) for r in p.interiors],A=round(p.area)))
      continue
  if e['type']=='way' and h in WD and not(t.get('tunnel') and h!='pedestrian'):
    q=wpts(e)
    if len(q)<2:continue
    if h=='steps':steps.append(dict(p=[r1(v) for c in q for v in c],n=t.get('name',''),i=e['id'],w=t.get('width',''),z=[r1(zs(c)) for c in q],zf=[r1(zs(c,FZ)) for c in q],b=t.get('bridge',''),lv=t.get('level',''),inc=t.get('incline','')))
    d=dict(c=h,p=[r1(v) for c in q for v in c],w=WD[h],nm=t.get('name',''),o=1 if t.get('oneway')=='yes' else 0,L=t.get('lanes',''))
    if t.get('bridge') or(t.get('layer') in('1','2') and h!='steps'):
      s=[]
      ls=LineString(q)
      for u in np.arange(0,ls.length+4,6):
        c=ls.interpolate(min(u,ls.length));s.append((c.x,c.y,zs((c.x,c.y),FZ)))
      zz=nd.median_filter([a[2] for a in s],5,mode='nearest');d['r']=[r1(v) for a,z in zip(s,zz) for v in(a[0],a[1],z)];ribs.append(d)
    else:lines.append(d)
  if e['type']=='way' and t.get('waterway') in('stream','river'):lines.append(dict(c='water',p=[r1(v) for c in wpts(e) for v in c],w=5 if t['waterway']=='river' else 3,nm='',o=0,L=''))
sp=polys(I['relation',912489]);sta=polys(I['relation',3808860])
X=[]
# arch apex and roof samples
am=np.unravel_index(np.argmax(np.where(np.isnan(FZ),0,FZ)),FZ.shape);print('apex',am[1]+518500-E0,186710-am[0]-N0,FZ[am])
roof=[]
for a in range(0,360,10):
  roof.append([r1(np.nanmedian(FZ[int(px(0,10+0)[1]-math.sin(math.radians(a))*r)-1:][:3,int(px(0,0)[0]+math.cos(math.radians(a))*r)-1:][:,:3])-Y0) for r in(70,80,90,100,110,120,126,130,134,138,142,146,150,154,160)])
print('roof polar rows (every 30deg):');[print(i*10,r) for i,r in enumerate(roof) if i%3==0]
SITES=[dict(p=ring(q.exterior),n=e['tags'].get('name','')) for e in els if e['type']!='node' and e.get('tags',{}).get('landuse')=='construction' for q in polys(e) if -340<q.centroid.x<330 and 200<q.centroid.y<900]
SHOPS=[[r1(nd_xy(e)[0]),r1(nd_xy(e)[1]),e['tags']['name'],e['tags'].get('shop') or e['tags'].get('amenity')] for e in els if e['type']=='node' and e.get('tags',{}).get('name') and(e['tags'].get('shop') or e['tags'].get('amenity') in('restaurant','cafe','fast_food','pub','bar','bank','pharmacy'))]
out=dict(sites=SITES,shops=SHOPS,B=B,T=TRo,ter=dict(nx=len(gx),nz=len(gn),x0=-840,n0=1180,s=st),lines=lines,areas=areas,decks=decks,ribs=ribs,rails=rails,plats=plats,steps=steps,
 podium=[dict(p=ring(p.exterior),h=[ring(r) for r in p.interiors]) for p in sp],station=[dict(p=ring(p.exterior),h=[ring(r) for r in p.interiors],y=r1(np.nanmedian(FZ[mask(p)>0])-Y0)) for p in sta])
tb=base64.b64encode(np.array(ter,np.int16).tobytes()).decode()
s=json.dumps(out,separators=(',',':'),ensure_ascii=False)
import os;os.makedirs(ROOT+'',exist_ok=True)
open(ROOT+'data/data.js','w').write('// Baked from OpenStreetMap (ODbL) and Environment Agency 1 m LIDAR (OGL v3). x=east m, n=north m, heights m above 32 m ASL.\nwindow.WEMBLEY='+s+';\nwindow.WEMBLEY.ter.b64="'+tb+'";\n')
print('bytes',len(s)+len(tb))
print({k:len(v) for k,v in out.items() if isinstance(v,list)})
print('DECKS');[print(d['i'],d['n'],d['y'],min(d['z']),max(d['z']),Polygon(np.array(d['p']).reshape(-1,2)).bounds) for d in decks]
print('STATION',[ (d['p'],d['y']) for d in out['station']])
print('STEPS near');[print(s) for s in steps if abs(s['p'][0])<330 and -260<s['p'][1]<900]
print('PLATS',[(d['y'],d['p'][:4]) for d in plats]);print('RIBS',[(r['c'],r['nm'],r['r'][:3],r['r'][-3:]) for r in ribs])
print('=====EXTRA')
ar=polys(I['relation',12935232])[0];print('ARENA',ring(ar.exterior));bx=ar.bounds;cx,cy=(bx[0]+bx[2])/2,(bx[1]+bx[3])/2
print('NS',[(round(n),r1(zs((cx,n),FZ))) for n in np.arange(bx[1]-4,bx[3]+5,4)]);print('EW',[(round(x),r1(zs((x,cy),FZ))) for x in np.arange(bx[0]-4,bx[2]+5,5)])
st0=sta[0]
hall=st0.intersection(Polygon([(-80,765),(-80,800),(-64,812),(-28,818),(25,834),(30,828),(-2,770)]))
hl=[q for q in getattr(hall,'geoms',[hall]) if q.geom_type=='Polygon' and q.area>20]
cn=st0.difference(hall);cl=[q for q in getattr(cn,'geoms',[cn]) if q.geom_type=='Polygon' and q.area>20]
out['station']=dict(hall=[ring(q.exterior) for q in hl],can=[dict(p=ring(q.exterior),h=[ring(r) for r in q.interiors],y=r1(np.nanmedian(FZ[mask(q)>0])-Y0)) for q in cl])
print('HALL',out['station']['hall'],[r1(np.nanmedian(FZ[mask(q)>0])-Y0) for q in hl]);print('CAN',[(c['y'],len(c['p'])) for c in out['station']['can']])
# merge rail chains
chains=[]
lm=linemerge(unary_union([LineString(np.array(r['p']).reshape(-1,2)) for r in rails]))
for l in lm.geoms:
  if l.length<30:continue
  s=[]
  for u in np.arange(0,l.length,12):
    c=l.interpolate(u);s.append((c.x,c.y,zs((c.x,c.y))))
  c=l.coords[-1];s.append((c[0],c[1],zs(c)));z=nd.gaussian_filter1d(nd.median_filter([a[2] for a in s],9,mode='nearest'),3)
  chains.append([r1(v) for a,b in zip(s,z) for v in(a[0],a[1],b)])
# longest through routes built greedily: extend chains end-to-end if tangents agree
C=[np.array(c).reshape(-1,3) for c in chains];thru=[]
def ext(path,used):
  while 1:
    e=path[-1];d=path[-1]-path[-2];d=d[:2]/np.hypot(*d[:2]);best=None
    for i,c in enumerate(C):
      if i in used:continue
      for q in(c,c[::-1]):
        if np.hypot(*(q[0]-e)[:2])<1.5:
          t=q[1]-q[0];t=t[:2]/np.hypot(*t[:2]);co=t@d
          if co>.97 and(best is None or co>best[0]):best=(co,i,q)
    if not best:return path
    used.add(best[1]);path=np.vstack([path,best[2][1:]])
taken=set()
for i in sorted(range(len(C)),key=lambda i:-len(C[i])):
  if i in taken:continue
  u={i}|taken;p=ext(C[i],u);p=ext(p[::-1],u);L=np.hypot(*np.diff(p[:,:2],axis=0).T).sum()
  if L>900:thru.append([r1(v) for v in p.ravel()]);taken|=u;print('thru',round(L),p[0][:2],p[-1][:2])
out['chains']=chains;out['thru']=thru;del out['rails']
# exclude arena massing
out['B']=[b for b in out['B'] if b['i']!=12935232]
pr=[ (i*5, r1(zs((i*5,10+0),FZ))) for i in range(0,1)]
s=json.dumps(out,separators=(',',':'),ensure_ascii=False)
open(ROOT+'data/data.js','w').write('// Baked from OpenStreetMap (ODbL) and Environment Agency 1 m LIDAR (OGL v3). x=east m, n=north m, heights m above 32 m ASL.\nwindow.WEMBLEY='+s+';\nwindow.WEMBLEY.ter.b64="'+tb+'";\n')
print('named near', [(b['n'],b['k'],b['b'],b['t']) for b in B if b['n'] and abs(b['p'][0])<330 and -300<b['p'][1]<900])
