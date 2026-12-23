import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import json
d=json.load(open('places_raw.json'));O=[];N=[]
def kind(t,i):
  L,NA,LU,B,A=[t.get(k) for k in('leisure','natural','landuse','barrier','amenity')]
  if i==116539074:return None
  if NA=='water':return 'brookpoly' if t.get('water')=='river' else 'pond'
  if t.get('waterway'):return 'brook'
  if L=='playground' or 'Play' in t.get('name','') :return 'play'
  if L=='dog_park':return 'dog'
  if L=='fitness_station':return 'gym'
  if L=='pitch':return {'padel':'padel','tennis':'muga'}.get(t.get('sport'),'pitch')
  if L in('park','garden'):return 'park'
  if L=='outdoor_seating':return 'seats'
  if A=='parking':return 'cars'
  if A=='fountain':return 'jets'
  if NA in('wood',):return 'wood'
  if NA in('scrub','shrubbery'):return 'scrub'
  if NA=='tree_row':return 'treerow'
  if LU=='flowerbed':return 'bed'
  if LU=='construction':return 'site'
  if LU in('grass','recreation_ground'):return 'park' if LU=='grass' else None
  if B in('hedge','fence','wall','retaining_wall','bollard'):return B
for i,p,t in d['W']:
  k=kind(t,i)
  if k:O.append(dict(i=i,k=k,p=[v for c in (p[:-1] if p[0]==p[-1] and k not in('fence','wall','hedge','retaining_wall') else p) for v in c],n=t.get('name','')))
for x,n,t in d['P']:
  k=t.get('amenity') or t.get('leisure') or t.get('tourism') or t.get('man_made') or t.get('barrier') or t.get('advertising')
  if k in('bench','bicycle_parking','waste_basket','recycling','toilets','drinking_water','artwork','bicycle_repair_station','fountain','cafe','restaurant','fast_food','pub','bollard','obelisk','taxi','food_court','column'):N.append([x,n,k])
import collections;print(collections.Counter(o['k'] for o in O),collections.Counter(n[2] for n in N))
open(ROOT+'data/places.js','w').write('// Parks, ponds, play areas, courts, planting and street furniture: OpenStreetMap contributors, ODbL.\nwindow.WPLACES='+json.dumps(dict(W=O,N=N),separators=(',',':'))+';')
