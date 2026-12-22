# cut every scanned leaf out of the ambientCG sheets, stem down, tip up
import numpy as np,json,sys
from PIL import Image
from scipy import ndimage as nd
R={'006':90,'007':90,'008':90,'012':-90,'023':90,'028':90,'030':-90,'029':90}
out={}
for i in range(1,31):
  s=f'{i:03d}'
  try:
    c=np.asarray(Image.open(f'dl/ac/LeafSet{s}/LeafSet{s}_1K-PNG_Color.png').convert('RGB'));o=np.asarray(Image.open(f'dl/ac/LeafSet{s}/LeafSet{s}_1K-PNG_Opacity.png').convert('L'))
  except Exception as e:print(s,e);continue
  l,n=nd.label(o>90);L=[]
  for k,sl in enumerate(nd.find_objects(l)):
    if (l[sl]==k+1).sum()<2500:continue
    m=(nd.binary_dilation(l[sl]==k+1,iterations=2))*o[sl];im=Image.fromarray(np.dstack([c[sl],m.astype(np.uint8)]),'RGBA')
    if s in R:im=im.rotate(R[s],expand=True)
    a=np.asarray(im).astype(float);al=a[...,3:]/255;w=nd.gaussian_filter(al[...,0],4)+1e-3;bl=np.dstack([nd.gaussian_filter(a[...,j]*al[...,0],4)/w for j in range(3)]);a[...,:3]=np.where(al>.9,a[...,:3],bl);Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA').save(f'leaf/{s}_{len(L)}.png');L.append(im.size)
  out[s]=L
json.dump(out,open('leaf/index.json','w'));print({k:len(v) for k,v in out.items()})
