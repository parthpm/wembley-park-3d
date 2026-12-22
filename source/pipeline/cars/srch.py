import gzip,json,re,glob,urllib.request,os
from concurrent.futures import ProcessPoolExecutor as PP,ThreadPoolExecutor as P
from PIL import Image,ImageDraw
R=re.compile(r"\b(golf|ford focus|fiesta|focus|corsa|astra|vauxhall|opel|polo|volkswagen|vw|audi|bmw|mercedes|benz|prius|yaris|corolla|toyota|honda civic|civic|nissan|qashqai|leaf|kia|hyundai|skoda|octavia|renault|clio|megane|peugeot|citroen|mini cooper|range rover|land rover|volvo|tesla|model 3|seat leon|hatchback|sedan|suv|estate car|transit|sprinter|vito|delivery van|panel van|black cab|london taxi|tx4|routemaster|double.?decker|london bus|citaro|enviro|london underground|tube train|s stock|1996 stock|subway train|metro train|electric multiple)\b",re.I)
BAD=re.compile(r"toy|cartoon|voxel|low.?poly|wreck|destroyed|rusted|burn|interior|wheel|rim\b|engine|logo|badge|golf (ball|club|course|cart)|club|spoiler|racing|rally|drift|formula|f1|1[89]\d\d|19[0-7]\d|steering|seat\b(?! leon)|crash|gear|key|garage|character|headlight|bumper|plant|leaf(?! )|dash",re.I)
def one(f):
  try:m=json.loads(gzip.decompress(open(f,'rb').read()))
  except Exception:return []
  o=[]
  for u,a in m.items():
    if a['license'] not in('by','cc0') or not 6000<a.get('faceCount',0)<400000:continue
    if R.search(a['name']) and not BAD.search(a['name']):
      im=a['thumbnails']['images']
      if im:o.append(dict(u=u,n=a['name'],by=a['user']['username'],url=a['viewerUrl'],lic=a['license'],f=a['faceCount'],likes=a.get('likeCount',0),im=min(im,key=lambda i:abs(i['width']-448))['url'],c=re.search(r'000-\d+',f)[0]))
  return o
if __name__=='__main__':
  with PP(10) as ex:L=[x for r in ex.map(one,glob.glob('meta/metadata_*')) for x in r]
  L.sort(key=lambda o:-o['likes']);print(len(L));L=L[:112];json.dump(L,open('c3.json','w'));os.makedirs('t3',exist_ok=True)
  def g(a):
    i,o=a
    try:open(f't3/{i}.jpg','wb').write(urllib.request.urlopen(urllib.request.Request(o['im'],headers={'User-Agent':'Mozilla/5.0'}),timeout=10).read())
    except Exception:pass
  with P(20) as ex:list(ex.map(g,enumerate(L)))
  W=14;s=Image.new('RGB',(W*142,8*104))
  for i,o in enumerate(L):
    try:m=Image.open(f't3/{i}.jpg').convert('RGB')
    except Exception:continue
    m.thumbnail((140,90));x,y=(i%W)*142,(i//W)*104;s.paste(m,(x,y));ImageDraw.Draw(s).text((x+1,y+90),f"{i} {o['f']//1000}k {o['n'][:16]}",fill='yellow')
  s.save('s3.png')
