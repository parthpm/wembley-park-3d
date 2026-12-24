# still.py <first picture.png> <width> <height> <out.jpg> <bytes> : the film's first picture as the one that stands in front while the film is on its way; the best quality that fits into so many bytes
import sys,io
from PIL import Image
i=Image.open(sys.argv[1]).convert('RGB').resize((int(sys.argv[2]),int(sys.argv[3])),Image.LANCZOS);best=None
for q in range(90,15,-1):
    b=io.BytesIO();i.save(b,'JPEG',quality=q,optimize=True,progressive=True,subsampling=2)
    if b.tell()<=int(sys.argv[5]):best=(q,b.getvalue());break
open(sys.argv[4],'wb').write(best[1]);print(sys.argv[4].split('/')[-1],'quality',best[0],len(best[1]),'bytes')
