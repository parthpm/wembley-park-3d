import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
src=open('bake2.py').read().split("ndsm=np.nan_to_num")[0];exec(src)
import collections
r=lambda v:round(float(v),1);O=dict(stands=[],cross=[],sig=[],bench=[],bin=[],post=[],phone=[],tree=0);c=collections.Counter();N_={e['id']:e for e in els if e['type']=='node'}
road={}
for e in els:
  t=e.get('tags',{})
  if e['type']=='way' and t.get('highway') in('primary','secondary','tertiary','unclassified','residential'):
    q=[n for n in e['nodes'] if n in N_]
    for i,n in enumerate(q):
      a=nd_xy(N_[q[max(0,i-1)]]);b=nd_xy(N_[q[min(len(q)-1,i+1)]]);road[n]=math.atan2(b[1]-a[1],b[0]-a[0])
for e in els:
  if e['type']!='node':continue
  t=e.get('tags',{});x,n=nd_xy(e)
  if not(-838<x<708 and -450<n<1170):continue
  if t.get('amenity')=='bicycle_parking':O['stands'].append([r(x),r(n),int(t['capacity']) if str(t.get('capacity','')).isdigit() else 8])
  if t.get('highway')=='crossing' and e['id'] in road:
    k=t.get('crossing_ref') or t.get('crossing:markings') or t.get('crossing') or '';c[k]+=1;O['cross'].append([r(x),r(n),round(road[e['id']],2),'z' if 'zebra' in str(t) else 's' if 'signal' in k or k in('pelican','puffin','toucan') else 'u'])
  if t.get('highway')=='traffic_signals' and e['id'] in road:O['sig'].append([r(x),r(n),round(road[e['id']],2)])
  a=t.get('amenity')
  if a in('bench','waste_basket','post_box'):O[{'bench':'bench','waste_basket':'bin','post_box':'post'}[a]].append([r(x),r(n)])
  if t.get('man_made')=='telephone_box' or a=='telephone':O['phone'].append([r(x),r(n)])
print({k:len(v) if isinstance(v,list) else v for k,v in O.items()},c)
open(ROOT+'data/street.js','w').write('// Street furniture from OpenStreetMap (ODbL).\nwindow.WSTREET='+json.dumps(O,separators=(',',':'))+';')
