import gzip,json,re,glob,urllib.request
from concurrent.futures import ProcessPoolExecutor as PP,ThreadPoolExecutor as P
from PIL import Image,ImageDraw
R=re.compile(r"routemaster|double.?deck|london.*(bus|taxi|cab)|black cab|\btx4\b|citaro|enviro ?400|city bus|underground.*train|tube train|subway (train|car)|metro (train|car|wagon)|london underground|prius|corsa|yaris|\bgolf (mk|gti|[4-8vr])|focus (st|rs|mk|20)|fiesta|toyota (auris|aygo|corolla)|kia|hyundai (tucson|i\d)|transit van|ford transit|nissan (leaf|qashqai|micra|juke)|honda (jazz|civic)|model [3y]\b",re.I)
def one(f):
  try:m=json.loads(gzip.decompress(open(f,'rb').read()))
  except Exception:return []
  return [dict(u=u,n=a['name'],by=a['user']['username'],url=a['viewerUrl'],lic=a['license'],f=a['faceCount'],likes=a.get('likeCount',0),im=min(a['thumbnails']['images'],key=lambda i:abs(i['width']-448))['url'],c=re.search(r'000-\d+',f)[0]) for u,a in m.items() if a['license'] in('by','cc0') and 3000<a.get('faceCount',0)<400000 and R.search(a['name']) and a['thumbnails']['images'] and not re.search('toy|voxel|cartoon|wheel|engine|logo|station|entrance|rally|wrc|sign|map|ticket',a['name'],re.I)]
if __name__=='__main__':
  with PP(10) as ex:L=[x for r in ex.map(one,glob.glob('meta/metadata_*')) for x in r]
  L.sort(key=lambda o:-o['likes']);L=L[:70];json.dump(L,open('c4.json','w'))
  def g(o):
    try:return urllib.request.urlopen(urllib.request.Request(o['im'],headers={'User-Agent':'Mozilla/5.0'}),timeout=10).read()
    except Exception:return None
  import io
  with P(20) as ex:I=list(ex.map(g,L))
  s=Image.new('RGB',(14*142,5*104))
  for i,(o,b) in enumerate(zip(L,I)):
    if not b:continue
    m=Image.open(io.BytesIO(b)).convert('RGB');m.thumbnail((140,90));x,y=(i%14)*142,(i//14)*104;s.paste(m,(x,y));ImageDraw.Draw(s).text((x+1,y+90),f"{i} {o['f']//1000}k {o['n'][:16]}",fill='yellow')
  s.save('s4.png');print(len(L))
  C=json.load(open('c3.json'))
  def dl(i):
    o=C[i];b=urllib.request.urlopen(urllib.request.Request(f"https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/{o['c']}/{o['u']}.glb",headers={'User-Agent':'osm-3d-scene/1.0'}),timeout=40).read();open(f'glb/a{i}.glb','wb').write(b);return i,o['n'],o['by'],o['lic'],len(b)>>20
  with P(9) as ex:
    for r in ex.map(dl,[28,31,76,8,73,22,98,4]):print(*r)
