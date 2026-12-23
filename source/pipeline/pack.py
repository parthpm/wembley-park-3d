import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import numpy as np,cv2,base64,io,json,glob,os
from PIL import Image
P=ROOT+'';e=lambda b:base64.b64encode(b).decode()
def webp(a,q=82):
  b=io.BytesIO();Image.fromarray(a).save(b,'WEBP',quality=q,method=4);return 'data:image/webp;base64,'+e(b.getvalue())
# surfaces: albedo as ratio to its own mean (so any building colour can be applied), normal xy + roughness
L=['red_brick','concrete_wall_008','corrugated_iron_02','beige_wall_001','clean_asphalt','brick_pavement_02','concrete_pavement','leafy_grass','granite_tile_03','clay_roof_tiles_02','gravel_concrete_03','brushed_concrete']
A=[];N=[]
for n in L:
  rd=lambda s:np.asarray(Image.open(f'ast/tex/{n}_{s}.jpg').convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(np.float32)/255
  d=rd('diff')**2.2;m=d.mean((0,1));r=d/m
  if n in('red_brick','clay_roof_tiles_02'):l=r.mean(2,keepdims=True);r=l*.35+r*.65
  A.append(webp((np.clip(r/4,0,1)**(1/2.2)*255).astype(np.uint8),80));nm=rd('nor');rg=rd('rough');N.append(webp((np.dstack([nm[...,0],nm[...,1],rg[...,0]])*255).astype(np.uint8),84));print(n,(m**(1/2.2)*255).round())
# the 'day' picture written here is afterwards replaced by daysky.py: larger clouds with grey undersides
sk=[]
for f,k in(('kloofendal_48d_partly_cloudy_puresky','day'),('qwantani_late_afternoon_puresky','late'),('qwantani_sunset_puresky','sunset'),('qwantani_dusk_2_puresky','dusk'),('kloofendal_overcast_puresky','over')):
  h=cv2.imread(f'ast/hdr/{f}_4k.hdr',cv2.IMREAD_UNCHANGED)[...,::-1].astype(np.float32);H,W=h.shape[:2]
  lum=h.mean(2);sy,sx=np.unravel_index(np.argmax(cv2.GaussianBlur(lum,(0,0),6)),lum.shape);up=h[:H//2+40];med=np.median(up.mean(2));up=up/med
  up=np.minimum(up,14.);t=np.log2(1+up*4)/np.log2(1+14*4);t=cv2.resize(t,(4096,1024),interpolation=cv2.INTER_AREA)
  g=np.random.default_rng(0).normal(0,.6/255,t.shape);b=io.BytesIO();Image.fromarray((np.clip(t+g,0,1)*255).astype(np.uint8)).save(b,'WEBP',quality=88);print(k,'sun az',round(sx/W*360,1),'el',round(90-sy/H*180,1),len(b.getvalue())>>10,'KB','mean col',(up.mean((0,1))).round(2))
  sk.append(dict(k=k,az=float(sx/W),el=float(90-sy/H*180),frac=(H//2+40)/H,img='data:image/webp;base64,'+e(b.getvalue())))
open(P+'data/tex.js','w').write('// Scanned surfaces and skies: Poly Haven, CC0.\nwindow.WTEX='+json.dumps(dict(A=A,N=N,sky=sk))+';')
# people
im={'m002':0}
pre={'Male_Adult_02':'m003'}
fs=sorted(glob.glob('bl/ppl/*_lo.npz'));out=[];NF=12
allv=[]
for f in fs:
  w=os.path.basename(f)[:-7];z=np.load(f);q=str(z['mats'][0]).split('_')[0];o=dict(n=w,stride=float(z['stride']),dur=float(z['dur']))
  T=lambda s,sz:Image.open(f'ast/rb/{q}_{s}.png').resize(sz,Image.LANCZOS)
  at=Image.new('RGBA',(1024,512));at.paste(T('body_color',(512,512)).convert('RGB'),(0,0));at.paste(T('head_color',(512,256)).convert('RGB'),(512,256))
  if os.path.exists(f'ast/rb/{q}_opacity_color.png'):at.paste(T('opacity_color',(512,256)).convert('RGBA'),(512,0))
  b=io.BytesIO();at.save(b,'WEBP',quality=80,alpha_quality=80);o['tex']='data:image/webp;base64,'+e(b.getvalue())
  for lod in('lo','xl'):
    z=np.load(f.replace('_lo',f'_{lod}'));V=z['v'][::2].copy();V[...,2]-=np.sort(V[...,2],1)[:,3:4];t=z['t'].reshape(-1,3);uv=z['uv'].copy();m=np.repeat(z['m'],3);names=[str(x) for x in z['mats']]
    uv%=1.0001
    for i,nm in enumerate(names):
      k=m==i
      if 'head' in nm:uv[k]=uv[k]*[.5,.5]+[.5,0]
      elif 'opac' in nm:uv[k]=uv[k]*[.5,.5]+[.5,.5]
      else:uv[k]=uv[k]*[.5,1]
    # weld by (vertex, uv)
    key=np.c_[t.ravel(),np.round(uv*4096)].astype(np.int64);u,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);vi=t.ravel()[ix];UV=uv[ix];I=inv.reshape(-1).astype(np.uint16)
    fn=np.cross(V[:,t[:,1]]-V[:,t[:,0]],V[:,t[:,2]]-V[:,t[:,0]]);vn=np.zeros_like(V)
    for c in range(3):np.add.at(vn,(slice(None),t[:,c]),fn)
    vn/=np.linalg.norm(vn,axis=2,keepdims=True)+1e-9
    PV=V[:,vi];NV=vn[:,vi]
    o[lod]=dict(nv=len(vi),i=e(I.tobytes()),uv=e((UV*65535).clip(0,65535).astype(np.uint16).tobytes()),p=e((PV*8000).round().astype(np.int16).tobytes()),nr=e((NV*127).round().astype(np.int8).tobytes()))
  print(w,q,o['lo']['nv'],o['xl']['nv'],len(b.getvalue())>>10,'KB');out.append(o)
open(P+'data/people.js','w').write('// People: Microsoft Rocketbox avatars, MIT licence.\nwindow.WPPL='+json.dumps(out)+';')
