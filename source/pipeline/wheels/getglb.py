import json,urllib.request,os,sys
from concurrent.futures import ThreadPoolExecutor as P
D=os.path.dirname(os.path.abspath(__file__))+'/dl/'
W=[('bins',6,'wheelie'),('bins',21,'euro'),('bins',26,'skip'),('ebike',9,'ebike'),('digger',18,'digger'),('digger',4,'digger2'),('moped',13,'derbi'),('bins',19,'pair')]
def g(w):
  o=json.load(open(D+w[0]+'.json'))[w[1]];u=f"https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/{o['c']}/{o['u']}.glb";f=D+f'glb/{w[2]}.glb'
  if not os.path.exists(f):open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'osm-3d-scene/1.0'}),timeout=50).read())
  return w[2],o['n'],o['by'],o['lic'],o['url'],o['f'],os.path.getsize(f)
with P(4) as ex:
  for r in ex.map(g,W):print(r)
