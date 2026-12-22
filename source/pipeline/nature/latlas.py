import json,numpy as np
from PIL import Image
I=json.load(open('leaf/index.json'));A=Image.new('RGBA',(4096,4096),(255,255,255,255));idx={};k=1
for s in sorted(I):
  idx[s]=[]
  for j,(w,h) in enumerate(I[s]):
    im=Image.open(f'leaf/{s}_{j}.png').resize((240,240),Image.LANCZOS);x,y=k%16*256,k//16*256;b=Image.new('RGBA',(256,256),(0,0,0,0));b.paste(im,(8,8));A.paste(b,(x,y));idx[s].append([x+8,y+8,w/h]);k+=1
from scipy import ndimage as nd
for name,f in(('seed','Foliage002'),('needle','PineNeedles001'),('blade','Foliage001')):
  c=np.asarray(Image.open(f'dl/ac/{f}/{f}_1K-JPG_Color.jpg').convert('RGB'));o=np.asarray(Image.open(f'dl/ac/{f}/{f}_1K-JPG_Opacity.jpg').convert('L'));l,n=nd.label(nd.binary_dilation(o>90,iterations=2));idx[name]=[]
  for q,sl in enumerate(nd.find_objects(l)):
    if (l[sl]==q+1).sum()<2500:continue
    im=Image.fromarray(np.dstack([c[sl],(l[sl]==q+1)*o[sl]]).astype(np.uint8),'RGBA')
    if name=='needle':im=im.rotate(90,expand=True)
    w,h=im.size;x,y=k%16*256,k//16*256;b=Image.new('RGBA',(256,256),(0,0,0,0));b.paste(im.resize((240,240),Image.LANCZOS),(8,8));A.paste(b,(x,y));idx[name].append([x+8,y+8,w/h]);k+=1
A.save('latlas.png');json.dump(idx,open('latlas.json','w'));print(k,{a:len(b) for a,b in idx.items()})
