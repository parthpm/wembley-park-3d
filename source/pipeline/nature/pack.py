# crop, fill colour under transparent texels, pack: leaves 2048x2048 (4x4 of 512), plants 2048x1024 (8x2 of 256x512); half size normals
import numpy as np,io,base64,json,sys
from PIL import Image
from scipy import ndimage as nd
S_='plane,birch,hornbeam,maple,cherry,pine,willow,laurel,privet,beechred,far_broad,far_fine,far_pine,litter,lily,oak'.split(',')
def load(n):
  c=np.asarray(Image.open(f'cards/{n}_c.png').convert('RGBA')).astype(np.float32);q=np.asarray(Image.open(f'cards/{n}_n.png').convert('RGBA')).astype(np.float32);return c,q[...,:3]
def fit(c,q,W,H,pad):
  a=np.dstack([c,q]);w,h=W-2*pad,H-2*pad
  al=c[...,3:]/255;pm=np.dstack([c[...,:3]*al,c[...,3],(q-128)*al]);rs=lambda k:np.asarray(Image.fromarray(pm[...,k]).resize((w,h),Image.LANCZOS));o=np.dstack([rs(k) for k in range(7)]);A=o[...,3].clip(0,255);d=np.maximum(A,1)[...,None]/255
  C_=np.zeros((H,W,3),np.float32);N_=np.zeros((H,W,3),np.float32);AA=np.zeros((H,W),np.float32);C_[pad:H-pad,pad:W-pad]=o[...,:3]/d;N_[pad:H-pad,pad:W-pad]=o[...,4:]/d;AA[pad:H-pad,pad:W-pad]=A
  m=AA>40;ix=nd.distance_transform_edt(~m,return_distances=False,return_indices=True)
  avg=C_[m].mean(0)
  C2=C_[ix[0],ix[1]];C2=np.where(m[...,None],C_,.6*nd.gaussian_filter(C2,(5,5,0))+.4*avg);N2=np.where(m[...,None],N_[ix[0],ix[1]],0)
  return C2.clip(0,255),AA,(N2+128).clip(0,255)
def wide(a,W,H,cols):
  pass
LC=np.zeros((2048,2048,4),np.uint8);LN=np.zeros((1024,1024,3),np.uint8);PC=np.zeros((1024,2048,4),np.uint8);PN=np.zeros((512,1024,3),np.uint8);asp=[]
for i,n in enumerate(S_):
  c,q=load(n);C,A,Nn=fit(c,q,512,512,3 if n not in('litter','lily') else 0);x,y=i%4*512,i//4*512;LC[y:y+512,x:x+512]=np.dstack([C,A]).astype(np.uint8);LN[y//2:y//2+256,x//2:x//2+256]=np.asarray(Image.fromarray(Nn.astype(np.uint8)).resize((256,256),Image.BOX))
for i in range(16):
  c,q=load(f'p{i}');a=c[...,3]>30;ys=np.where(a.any(1))[0];xs=np.where(a.any(0))[0];cx=c.shape[1]//2;hw=max(cx-xs.min(),xs.max()-cx)+2;t=max(0,ys.min()-3);hw=min(hw,cx);c=c[t:,cx-hw:cx+hw];q=q[t:,cx-hw:cx+hw];asp.append(round(c.shape[1]/c.shape[0],3))
  # base must touch the bottom edge: pad only the sides and top
  C,A,Nn=fit(np.pad(c,((0,3),(0,0),(0,0)),mode='edge'),np.pad(q,((0,3),(0,0),(0,0)),mode='edge'),256,512,2);A[-3:]=A[-6];x,y=i%8*256,i//8*512;PC[y:y+512,x:x+256]=np.dstack([C,A]).astype(np.uint8);PN[y//2:y//2+256,x//2:x//2+128]=np.asarray(Image.fromarray(Nn.astype(np.uint8)).resize((128,256),Image.BOX))
def enc(a,q,mode):
  b=io.BytesIO();Image.fromarray(a,mode).save(b,'WEBP',quality=q,method=6,exact=True,alpha_quality=70);print(a.shape,len(b.getvalue())//1024,'KB');return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
bk=[]
for b in('Bark007','Bark002','Bark004','Bark014'):
  im=Image.open(f'dl/ac/{b}/{b}_1K-JPG_Color.jpg').convert('RGB').resize((512,512),Image.LANCZOS);o=io.BytesIO();im.save(o,'WEBP',quality=62,method=6);print(b,len(o.getvalue())//1024);bk.append('data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode())
W=dict(leaf=enc(LC,66,'RGBA'),leafN=enc(LN,58,'RGB'),plant=enc(PC,68,'RGBA'),plantN=enc(PN,58,'RGB'),asp=asp,bark=bk)
js='// Foliage and bark: composed from CC0 scans by ambientCG.com (LeafSet001-030, Foliage001/002, Bark002/004/007/014), https://ambientcg.com, licence CC0 1.0. Sprays and plants modelled and rendered for this project.\nwindow.WNAT='+json.dumps(W,separators=(',',':'))+';\n'
open('out/wembley-nature.js','w').write(js);print('total',len(js)//1024,'KB',asp)
Image.fromarray(LC).save('LC.png');Image.fromarray(PC).save('PC.png');Image.fromarray(LN).save('LN.png')
