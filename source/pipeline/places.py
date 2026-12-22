import json
from pyproj import Transformer
T=Transformer.from_crs(4326,27700,always_xy=True);E0,N0=519367,185525
E=json.load(open('osm/map.json'))['elements'];I={(e['type'],e['id']):e for e in E}
def xy(e):a,b=T.transform(e['lon'],e['lat']);return round(a-E0,1),round(b-N0,1)
def ok(x,n):return -800<x<660 and -420<n<1140
W=[];P=[]
KEY=('leisure','natural','landuse','barrier','amenity','man_made','tourism','water','waterway','playground','sport','artwork_type','name','surface','height','material','highway','area')
for e in E:
  t=e.get('tags') or {}
  if 'building' in t and t.get('leisure') is None:continue
  if e['type']=='node':
    if any(k in t for k in('leisure','natural','amenity','barrier','man_made','tourism','playground','advertising','emergency')) and t.get('natural')!='tree':
      x,n=xy(e)
      if ok(x,n):P.append((x,n,{k:v for k,v in t.items() if k in KEY or k in('advertising','emergency','capacity','backrest','direction','bicycle_parking','covered')}))
  elif e['type']=='way':
    if any(t.get(k) for k in('leisure','natural','landuse','barrier','waterway','water','playground')) or t.get('amenity') in('parking','fountain','bicycle_parking') or (t.get('area')=='yes'):
      p=[xy(I['node',q]) for q in e['nodes'] if('node',q) in I]
      if p and any(ok(*c) for c in p):W.append((e['id'],p,{k:v for k,v in t.items() if k in KEY}))
json.dump(dict(W=W,P=P),open('places_raw.json','w'))
import math
def ar(p):return abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1])))/2
for i,p,t in W:
  if t.get('landuse') in('residential','retail','railway','commercial','industrial'):continue
  cx=sum(c[0] for c in p)/len(p);cn=sum(c[1] for c in p)/len(p);print(i,(round(cx),round(cn)),'A%d'%ar(p) if p[0]==p[-1] else 'len%d'%sum(math.dist(a,b) for a,b in zip(p,p[1:])),t)
print('NODES')
import collections
c=collections.defaultdict(list)
for x,n,t in P:c[tuple(sorted((k,v) for k,v in t.items() if k in('leisure','amenity','barrier','man_made','tourism','playground','advertising','natural','emergency')))].append((round(x),round(n)))
for k,v in c.items():print(k,len(v),v[:6])
