# asphalt and lawn for the ground: Poly Haven asphalt_pit_lane and withered_grass (CC0, polyhaven.com/a/<name>)
# usage: python ground_tex.py <folder with the 2k jpgs> <wembley-tex.js>
import sys,json,io,base64,numpy as np
from PIL import Image,ImageFilter
D,J=sys.argv[1:3];s=open(J).read();i=s.index('{');e=s.rindex('}')+1;T=json.loads(s[i:e])
def rd(n,k):return np.asarray(Image.open(f'{D}/{n}_{k}.jpg').convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(np.float32)/255
def wrapblur(a,r):
  f=np.fft.fftfreq(1024);g=np.exp(-2*(np.pi*r)**2*(f[:,None]**2+f[None]**2));return np.real(np.fft.ifft2(np.fft.fft2(a,axes=(0,1))*g[...,None],axes=(0,1)))
def enc(a,q):
  b=io.BytesIO();Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(b,'WEBP',quality=q,method=6);print(len(b.getvalue())>>10,'KB');return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def put(n,L,fn,q):
  c=rd(n,'diff')**2.2;a=rd(n,'ao')[...,:1];nm=rd(n,'nor_gl');rg=rd(n,'rough')[...,:1]
  r=c/np.maximum(wrapblur(c,90),1e-3) # flat at large scale, so nothing repeats
  r=fn(r,a);r/=r.mean((0,1));T['A'][L]=enc(np.clip(r/4,0,1)**(1/2.2),q);T['N'][L]=enc(np.dstack([nm[...,:2],rg]),q)
def asph(r,a):
  l=r.mean(2,keepdims=True);r=l+(r-l)*.5;return np.maximum(r,.02)**1.35*(a/a.mean())**1.2
def grass(r,a):
  l=np.maximum(r.mean(2,keepdims=True)*(a/a.mean())**1.5,.03);l/=l.mean();t=np.clip(l/2.2,0,1)
  dark=np.array([.75,.95,.62]);lite=np.array([1.28,1.02,1.25]);return l**1.25*(dark*(1-t)+lite*t)
put('asphalt_pit_lane',4,asph,82);put('withered_grass',7,grass,74)
open(J,'w').write(s[:i]+json.dumps(T)+s[e:]);print(len(s)>>10,'->',len(open(J).read())>>10,'KB')
