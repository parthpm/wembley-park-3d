# daysky.py <sunflowers_puresky_4k as .npy, linear RGB> : replaces the 'day' picture in data/tex.js
# Fair-weather heaps of cloud with grey undersides (Poly Haven "sunflowers_puresky", CC0), as over Olympic Way in photographs p000, p001 and p002.
# The photograph's colour cast is taken out by its own clouds, and the lowest 40 degrees are drawn a little taller: seen from the street that is where clouds are looked at.
import numpy as np,io,base64,json,sys,os
from PIL import Image
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../data/tex.js')
h=np.load(sys.argv[1]).astype(np.float32);H,W=h.shape[:2];FR=.51953125;lum=h.mean(2)
# neutral, a little blue (clouds in photograph p000: 162 170 182) = the bright clouds on the side away from the sun
q=h[int(H*.30):int(H*.47)];q=np.concatenate([q[:,:int(W*.40)],q[:,int(W*.80):]],1);l=q.mean(2);sat=(q.max(2)-q.min(2))/q.max(2);k=(l>np.percentile(l,85))&(sat<.35);n=q[k].mean(0);wb=n.mean()/n*np.array([.955,.985,1.075]);print('cloud',n/n.mean(),'gain',wb);h=h*wb
i=int(np.argmax(np.where(np.arange(H)[:,None]<H//2,lum,0)));sy,sx=i//W,i%W
# take the glare round the sun back, or the whole side towards it is one pale sheet
E=np.radians(90-(np.arange(H)+.5)/H*180)[:,None];A=(np.arange(W)+.5)/W*2*np.pi-(sx+.5)/W*2*np.pi;es=np.radians(90-(sy+.5)/H*180);cs=np.clip(np.sin(E)*np.sin(es)+np.cos(E)*np.cos(es)*np.cos(A)[None],-1,1);an=np.degrees(np.arccos(cs));gl=1.25*np.exp(-(an/38.)**2)+.35*np.exp(-(an/75.)**2);h=h/(1+gl)[...,None]
# and give the air between the clouds a deeper blue
lm=h.mean(2,keepdims=True);b_=np.clip((h[...,2:]-h[...,:1])/(h[...,2:]+1e-6)*2.2,0,1);h=h*(1-b_)+h*np.array([.80,.90,1.12])*b_
el=90-(np.arange(1024)+.5)/1024*FR*180;x=el/90;src=np.where(x>0,.70*x+.30*np.maximum(x,0)**3,.70*x)*90
y=np.clip((90-src)/180*H-.5,0,H-1.001);y0=y.astype(int);f=(y-y0)[:,None,None];up=h[y0]*(1-f)+h[y0+1]*f
med=np.median(up[:-40].mean(2));up=np.minimum(up/med,14.);t=np.log2(1+up*4)/np.log2(57);g=np.random.default_rng(0).normal(0,.5/255,t.shape)
im=Image.fromarray((np.clip(t+g,0,1)*255).astype(np.uint8));Q=int(sys.argv[2])if len(sys.argv)>2 else 86;b=io.BytesIO();im.save(b,'WEBP',quality=Q,method=6);print(len(b.getvalue())>>10,'KB')
# mean colour of the sky as 01_renderer.js shows it (skyCol deepens the blue): the numbers for amb.day in 18_sky_sun_light.js
bl=np.clip((up[...,2]-up[...,0])/(up[...,2]+1e-4)*1.7,0,1)[...,None];c=up*(1-bl)+up*np.array([.74,.93,1.10])*bl;w=np.sin(np.radians(90-el))*np.sin(np.radians(np.maximum(el,0)));print('mean, by how flat ground sees it',(c*w[:,None,None]).sum((0,1))/(w.sum()*W),'mean before tint',(up*w[:,None,None]).sum((0,1))/(w.sum()*W))
s=open(P).read();a=s.index('"sky":')+6;o,e=json.JSONDecoder().raw_decode(s[a:]);d=[z for z in o if z['k']=='day'][0]
d.update(az=float(sx/W),el=float(90-sy/H*180),img='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode());open(P,'w').write(s[:a]+json.dumps(o)+s[a+e:]);im.save(os.environ['PNG'])if 'PNG'in os.environ else 0
