import gzip,json,urllib.request,collections,time,os
from concurrent.futures import ThreadPoolExecutor as P
B='https://huggingface.co/datasets/allenai/objaverse/resolve/main/';H={'User-Agent':'osm-3d-scene/1.0'}
def get(u,t=25):return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=t).read()
t0=time.time()
def js(n):
  f='meta/'+n.replace('/','_')
  if not os.path.exists(f):open(f,'wb').write(get(B+n))
  return json.loads(gzip.decompress(open(f,'rb').read()))
with P(2) as ex:lv,pa=ex.map(js,['lvis-annotations.json.gz','object-paths.json.gz'])
C=['car_(automobile)','minivan','bus_(vehicle)','cab_(taxi)','pickup_truck','race_car'];print({k:len(lv.get(k,[])) for k in C})
u2={u:k for k in C[:4] for u in lv.get(k,[])};ch=collections.defaultdict(list)
for u in u2:ch[pa[u].split('/')[1]].append(u)
cs=sorted(ch,key=lambda c:-len(ch[c]));print(len(cs),'chunks')
out=[]
def one(c):
  if time.time()-t0>70:return []
  try:m=js(f'metadata/{c}.json.gz')
  except Exception as e:return []
  r=[]
  for u in ch[c]:
    a=m.get(u)
    if a and a['license'] in('by','cc0') and 1500<a.get('faceCount',0)<160000:
      im=sorted(a['thumbnails']['images'],key=lambda i:abs(i['width']-448))[0]['url'];r.append(dict(u=u,k=u2[u],n=a['name'],by=a['user']['username'],url=a['viewerUrl'],lic=a['license'],f=a['faceCount'],likes=a.get('likeCount',0),im=im,p=pa[u]))
  return r
with P(12) as ex:
  for r in ex.map(one,cs[:130]):out+=r
json.dump(out,open('cand.json','w'));print(len(out),round(time.time()-t0));print(collections.Counter(o['k'] for o in out))
