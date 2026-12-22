"""Splits the scanned surfaces in two: wembley-tex.js keeps skies, leaves and a 512 px copy of every surface (enough for the first picture),
wembley-tex2.js carries the 1024 px originals, which 04a_sharp.js blends in while you ride. Run once after ground_tex.py: python3 tex_split.py"""
import json,base64,io,os
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__))+'/../../';s=open(R+'wembley-tex.js').read();i=s.index('window.WTEX=');D=json.loads(s[i+12:].rstrip().rstrip(';'));head=s[:i]
def small(u):
    m=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB');assert m.size==(1024,1024),'already split?';o=io.BytesIO();m.resize((512,512),Image.BOX).save(o,'WEBP',quality=82,method=6);return'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
A=D['A'];D['A']=[small(u) for u in A];j=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
open(R+'wembley-tex.js','w').write(head+'window.WTEX='+j(D)+';\n');open(R+'wembley-tex2.js','w').write(head+'window.WTEX2='+j(A)+';\n')
