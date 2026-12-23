# search the Objaverse lists already on disk for openly licensed street objects, make a contact sheet
import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import gzip,json,re,glob,urllib.request,os,sys
from concurrent.futures import ProcessPoolExecutor as PP,ThreadPoolExecutor as P
from PIL import Image,ImageDraw
M=WORK+'obj/meta/'
R=re.compile(sys.argv[1],re.I);BAD=re.compile(r"toy|cartoon|voxel|low.?poly|stylized|wreck|destroyed|burn|interior|engine\b|logo|badge|character|helmet|minecraft|lego|pixel|futur|sci.?fi|cyber|harley|chopper|sport ?bike|racing",re.I)
def one(f):
  try:m=json.loads(gzip.decompress(open(f,'rb').read()))
  except Exception:return []
  o=[]
  for u,a in m.items():
    if a['license'] not in('by','cc0') or not 1500<a.get('faceCount',0)<300000:continue
    if R.search(a['name']) and not BAD.search(a['name']) and a['thumbnails']['images']:
      o.append(dict(u=u,n=a['name'],by=a['user']['username'],url=a['viewerUrl'],lic=a['license'],f=a['faceCount'],likes=a.get('likeCount',0),im=min(a['thumbnails']['images'],key=lambda i:abs(i['width']-448))['url'],c=re.search(r'000-\d+',f)[0]))
  return o
if __name__=='__main__':
  D=os.path.dirname(os.path.abspath(__file__))+'/dl/';tag=sys.argv[2]
  with PP(4) as ex:L=[x for r in ex.map(one,sorted(glob.glob(M+'metadata_*'))) for x in r]
  L.sort(key=lambda o:-o['likes']);print(len(L));L=L[:48];json.dump(L,open(D+tag+'.json','w'))
  def g(a):
    i,o=a
    try:open(f'{D}th/{tag}{i}.jpg','wb').write(urllib.request.urlopen(urllib.request.Request(o['im'],headers={'User-Agent':'Mozilla/5.0'}),timeout=10).read())
    except Exception:pass
  with P(12) as ex:list(ex.map(g,enumerate(L)))
  s=Image.new('RGB',(8*230,6*180))
  for i,o in enumerate(L):
    try:m=Image.open(f'{D}th/{tag}{i}.jpg').convert('RGB')
    except Exception:continue
    m.thumbnail((228,160));x,y=(i%8)*230,(i//8)*180;s.paste(m,(x,y));ImageDraw.Draw(s).text((x+1,y+165),f"{i} {o['f']//1000}k {o['n'][:26]}",fill='yellow')
  s.save(D+tag+'.png')
