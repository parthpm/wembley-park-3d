import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import OpenEXR,numpy as np,cv2,sys
S=WORK+''
def load(p):
  c=OpenEXR.File(p).parts;im=z=None
  for q in c:
    for k,v in q.channels.items():
      if 'Combined' in k and v.pixels.ndim==3:im=v.pixels[...,:3].astype(np.float32)
      elif k.endswith('Combined.R'):R=v.pixels
      if k.endswith(('Depth.Z','Z.V','Depth.V')) or k.split('.')[-1]=='Z' or 'Depth' in k:z=v.pixels.astype(np.float32)
  if im is None:
    ch={k:v.pixels for q in c for k,v in q.channels.items()};b=[k for k in ch if 'Combined' in k];g=lambda s:next(ch[k] for k in b if k.endswith('.'+s));im=np.dstack([g('R'),g('G'),g('B')]).astype(np.float32)
  if z is not None and z.ndim==3:z=z[...,0]
  return im,z
# AgX (Sobotka/Wrensch fit)
Mi=np.array([[.842479062253094,.0423282422610123,.0423756549057051],[.0784335999999992,.878468636469772,.0784336],[.0792237451477643,.0791661274605434,.879142973793104]]).T;Mo=np.linalg.inv(Mi)
def agx(c,con=1.12,sat=1.12):
  c=np.maximum(c,1e-10)@Mi.T;c=np.clip((np.log2(np.maximum(c,1e-10))+12.47393)/(4.026069+12.47393),0,1);c2=c*c;c4=c2*c2;c=15.5*c4*c2-40.14*c4*c+31.96*c4-6.868*c2*c+.4298*c2+.1191*c-.00232;l=(c@np.array([.2126,.7152,.0722]))[...,None];c=np.clip(c,0,1)**con;c=l**con+sat*(c-l**con);return np.clip(c@Mo.T,0,1)
def grade(im,z=None,fog=.00016,ev=None,con=1.42,sat=1.26,seed=0,bloom=.05,grain=.010,tint=(1,1,1)):
  im=np.nan_to_num(im,nan=0,posinf=60);h,w=im.shape[:2]
  if z is not None:
    sk=z>=1e6;hz=im[-1].mean(0);rows=np.nonzero(sk.any(1))[0]
    if len(rows):r1=rows.max();band=sk[max(0,r1-25):r1+1];hz=np.median(im[max(0,r1-25):r1+1][band],0)
    f=((1-np.exp(-np.clip(z,0,60000)*fog*(1+np.clip(z-1500,0,6000)/3000)))*(~sk))[...,None];im=im*(1-f)+hz*f
  if ev is None:L=np.exp(np.log(np.clip(im.mean(2),1e-4,8)).mean());ev=.20/L
  im=im*ev*np.array(tint)
  k=cv2.GaussianBlur(np.minimum(im,30),(0,0),w/260)*.6+cv2.GaussianBlur(np.minimum(im,30),(0,0),w/60)*.4;im=im*(1-bloom)+k*bloom
  lb=np.log(np.maximum(im.mean(2),1e-5));lb=lb-cv2.GaussianBlur(lb.astype(np.float32),(0,0),w/28);im=im*np.exp(np.clip(lb*.20,-.5,.5))[...,None]
  c=agx(im,con,sat).astype(np.float32)
  # lens: soft corners, slight CA, vignette, sensor noise
  y,x=np.mgrid[0:h,0:w].astype(np.float32);u,v=(x-w/2)/w,(y-h/2)/w;r2=u*u+v*v
  out=np.dstack([cv2.remap(c[...,i],x+u*r2*w*s,y+v*r2*w*s,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE) for i,s in((0,.0022),(1,0),(2,-.0022))]);out*=(1-.14*np.clip(r2*2.2-.08,0,1))[...,None]
  bl=cv2.GaussianBlur(out,(0,0),1.1);out=out+(out-bl)*.55
  n=np.random.default_rng(seed).normal(0,1,(h,w,3)).astype(np.float32);n=cv2.GaussianBlur(n,(0,0),.6)*1.5;out=out+n*grain*(1.15-out.mean(2,keepdims=True));return np.clip(out,0,1)
if __name__=='__main__':
  for n in sys.argv[1:]:
    im,z=load(S+f'bl/r_{n}.exr');G=dict(steps=(.34,1.52,1.06,(1,1,1.0)),way=(.33,1.55,1.10,(1,1,1.03)),front=(.25,1.46,1.24,(1.02,1,.97)),tele=(.36,1.55,1.06,(1.01,1,1)),kerb=(.33,1.55,1.08,(1,1,1.02)),square=(.24,1.34,1.18,(1.02,1,.97)),arena=(.27,1.32,1.18,(1.01,1,.98)),dusk=(.11,1.28,1.12,(1,1,1)),aerial=(.22,1.36,1.12,(1,1,1)))[n];o=grade(im,z,ev=G[0]/np.exp(np.log(np.clip(im.mean(2),1e-4,8)).mean()),con=G[1],sat=G[2],tint=G[3],grain=.012,bloom=.035);cv2.imwrite(S+f'bl/{n}.jpg',(o[...,::-1]*255).astype(np.uint8),[1,93]);print(n,im.shape,None if z is None else (float(z.min()),float(z.max())))
