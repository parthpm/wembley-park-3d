# The leaves of the trees along Olympic Way: four short twigs with feathered leaves (13 or so leaflets, 5 cm), a quarter of a cell each, drawn here and put into the last cell of the leaf sheet
# (an oak nobody planted). What the photographs of July 2026 show: small dull green leaflets with holes between them, not broad plane leaves.
# sprays.py <nature2.js> <nature.js> <nature-p.js> <folder for a look>: the sheets are taken from nature2.js, so nothing is lost twice; no file may grow
import re,sys,io,base64,math
import numpy as np
from PIL import Image,ImageDraw
Q=256;Z=4;rng=np.random.default_rng(11)
def leaflet(L,W,n=9):# outline of one leaflet along +y, broadest a little below the middle, a small point at its end
  t=np.linspace(0,1,n);w=W*.5*np.sin(np.pi*t**.82)**.8;return np.concatenate([np.stack([-w,t*L],1),np.stack([w,t*L],1)[::-1]])
def spray(k):
  S=Q*Z;col=np.zeros((S,S,3),np.float32);al=np.zeros((S,S),np.float32);nrm=np.zeros((S,S,3),np.float32);nrm[...,2]=1
  def poly(P,c,n,sh=None):
    P=np.asarray(P);x0,y0=np.floor(P.min(0)).astype(int)-1;x1,y1=np.ceil(P.max(0)).astype(int)+2;x0=max(x0,0);y0=max(y0,0);x1=min(x1,S);y1=min(y1,S)
    if x1<=x0 or y1<=y0:return
    im=Image.new('L',(x1-x0,y1-y0));ImageDraw.Draw(im).polygon([tuple(p) for p in P-[x0,y0]],fill=255);m=np.asarray(im)>0
    c=np.broadcast_to(np.asarray(c,np.float32),(y1-y0,x1-x0,3)) if sh is None else sh(*np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)))
    col[y0:y1,x0:x1][m]=c[m];al[y0:y1,x0:x1][m]=1;nrm[y0:y1,x0:x1][m]=n
  def line(a,b,w,c):
    a=np.asarray(a,float);b=np.asarray(b,float);d=b-a;d/=np.hypot(*d)+1e-6;p=np.array([-d[1],d[0]])*w/2;poly([a+p,b+p*.7,b-p*.7,a-p],c,(0,0,1))
  px=lambda p:np.array([p[0]*S,(1-p[1])*S])# 0..1, stem at the bottom in the middle
  # the twig: slightly bent, with one or two side twigs
  bend=rng.uniform(-.10,.10);tw=[(.5+bend*math.sin(t*2.6),t*.76) for t in np.linspace(0,1,9)];leaves=[]
  def twig(T,w):
    for i in range(len(T)-1):line(px(T[i]),px(T[i+1]),w*(1-.6*i/len(T))*Z,(.20,.17,.115))
  sides=[]
  for j,(t,s) in enumerate([(1,1 if k%2 else -1),(2,-1 if k%2 else 1),(3,1 if k%2 else -1),(5,-1 if k%2 else 1)]):
    a=math.radians(rng.uniform(44,66))*s;p=np.array(tw[t]);l=rng.uniform(.28,.38)*(1-.06*t);sides.append([tuple(p+np.array([math.sin(a*(1-.25*u)),math.cos(a*(1-.25*u))])*l*u) for u in np.linspace(0,1,5)])
  for T in[tw]+sides:
    n=11 if T is tw else 7
    for i in range(n):
      f=.05+.95*(i+.5)/n if T is tw else .3+.7*(i+.6)/n;g=f*(len(T)-1);z=min(int(g),len(T)-2);p=np.array(T[z])*(1-g+z)+np.array(T[z+1])*(g-z);d=np.array(T[z+1])-np.array(T[z]);a0=math.atan2(d[0],d[1]);s=1 if i%2 else -1
      leaves.append((p,a0+s*math.radians(rng.uniform(35,88)) if i<n-1 else a0+rng.uniform(-.25,.25)))
  leaves=[(p,a) for p,a in leaves if .06<p[0]+.25*math.sin(a)<.94 and p[1]+.25*math.cos(a)<.955 and p[1]+.25*math.cos(a)>.02]
  order=rng.permutation(len(leaves));twd=[False]
  for r,o in enumerate(order):
    if r==len(order)//2:# the twigs run between the lower and the upper leaves
      twig(tw,2.6)
      for T in sides:twig(T,1.6)
    p,a=leaves[o];dp=r/len(order)# 0 below, 1 on top
    L=rng.uniform(.21,.28);fs=rng.uniform(.55,1.);droop=rng.uniform(-.5,.5);N=int(rng.integers(4,7));lit=(.34+.72*dp)*rng.uniform(.78,1.2);hue=rng.uniform(-1,1);tl=rng.uniform(-.5,.5,2);prev=p
    base=np.array([.300,.400,.185])*np.array([1+.10*hue,1+.03*hue,1-.10*hue])
    for i in range(N+1):
      f=(i+1)/(N+1);aa=a+droop*f;q=p+np.array([math.sin(a+droop*f*.5),math.cos(a+droop*f*.5)])*L*f;line(px(prev),px(q),1.1*Z,(.30*lit,.33*lit,.17*lit));prev=q
      for s in((-1,1) if i<N else(0,)):
        if s and rng.random()<.05:continue
        b=aa+s*math.radians(rng.uniform(56,76));l=rng.uniform(.080,.108)*(1-.25*abs(f-.55))*(1. if s else 1.05);w=l*rng.uniform(.46,.60)*(fs if s else 1);P=leaflet(l,w)
        u=np.array([math.sin(b),math.cos(b)]);v=np.array([u[1],-u[0]]);o0=q-(u*0);W_=np.array([px(o0+v*x+u*y) for x,y in P]);O=px(o0);U=np.array([u[0],-u[1]]);V=np.array([v[0],-v[1]]);jit=rng.uniform(.62,1.34);side=rng.uniform(-.10,.10);lp=l*S;wp=w*S
        def sh(X,Y):
          dx=X-O[0];dy=Y-O[1];y_=(dx*U[0]+dy*U[1])/lp;x_=(dx*V[0]+dy*V[1])/(wp*.5);rib=np.exp(-(x_/.16)**2)*(1-y_*.6);vein=.03*np.sin((y_*9-abs(x_)*2.2)*6.28);g=1+.16*rib+side*np.sign(x_)+vein-.10*np.clip(y_,0,1);c=base*lit*jit;return(c*g[...,None]+rib[...,None]*np.array([.03,.03,.02])).astype(np.float32)
        tt=tl+rng.uniform(-.42,.42,2);n=np.array([tt[0],tt[1],1.]);poly(W_,None,n/np.linalg.norm(n),sh)
  # the twig fills its quarter: empty margins would be drawn for nothing
  ys=np.where(al.any(1))[0];xs=np.where(al.any(0))[0];bx=(max(xs[0]-4,0),max(ys[0]-4,0),min(xs[-1]+4,S),S);lo=lambda a:np.asarray(Image.fromarray(a.astype(np.float32)).resize((Q-6,Q-4),Image.BOX,box=bx))
  A=lo(al);st=lambda a:np.dstack([np.pad(lo(a[...,i]*al)/np.maximum(A,1e-3),((4,0),(3,3))) for i in range(3)]);C=st(col);Nn=st(nrm);A=np.pad(A,((4,0),(3,3)))
  return C,A,Nn
def cell():
  C=np.zeros((512,512,3),np.float32);A=np.zeros((512,512),np.float32);N=np.zeros((512,512,3),np.float32);N[...,2]=1
  for k in range(4):
    c,a,n=spray(k);y,x=k//2*Q,k%2*Q;C[y:y+Q,x:x+Q]=c;A[y:y+Q,x:x+Q]=a;N[y:y+Q,x:x+Q]=n
  # what lies under the holes gets the colour of the nearest leaf, or a dark rim appears in the smaller copies
  m=A>.35;av=C[m].mean(0);F=np.where(m[...,None],C,0);W=m.astype(np.float32)
  for r in(1,2,4,8,16):# spread outwards, step by step: each ring takes the mean of what is known beside it
    G=F.copy();V=W.copy()
    for dy,dx in((0,r),(0,-r),(r,0),(-r,0)):G+=np.roll(F,(dy,dx),(0,1));V+=np.roll(W,(dy,dx),(0,1))
    e=(W<=0)&(V>0);F[e]=G[e]/V[e][:,None];W[e]=1
  F=np.where(W[...,None]>0,F,av);C=np.where(m[...,None],C,.6*F+.4*av);N=np.where(m[...,None],N,[0,0,1]);return C,A,N
if __name__=='__main__':
  F=sys.argv[1:4];out=sys.argv[4];pic=lambda s,k:Image.open(io.BytesIO(base64.b64decode(re.search('"'+k+r'":"data:image/webp;base64,([^"]+)"',s)[1])))
  C,A,N=cell();print('covered',[round(float((A[y:y+Q,x:x+Q]>.42).mean()),2) for y in(0,Q) for x in(0,Q)])
  T=[open(f).read() for f in F];L=np.asarray(pic(T[0],'leaf').convert('RGBA')).copy();M=np.asarray(pic(T[0],'leafN').convert('RGB')).copy()
  L[1536:,1536:]=(np.dstack([C,A]).clip(0,1)*255+.5).astype(np.uint8);n2=N.reshape(256,2,256,2,3).mean((1,3));M[768:,768:]=((n2*[1,-1,1]*.5+.5).clip(0,1)*255+.5).astype(np.uint8)
  if out!='-':
    g=Image.new('RGBA',(512,512),(150,170,200,255));g.alpha_composite(Image.fromarray(L[1536:,1536:].copy(),'RGBA'));g.convert('RGB').resize((1024,1024),3).save(out+'/spray.png')
  if '--write' in sys.argv:
    def enc(a,mode,room,al):# as good as fits into the room the old picture had; the small sheet pays for the lines the crowns added to the code
      for q in range(90,20,-1):
        b=io.BytesIO();Image.fromarray(a,mode).save(b,'WEBP',quality=q,method=6,exact=True,alpha_quality=al);s=base64.b64encode(b.getvalue()).decode()
        if len(s)<=room:print(mode,a.shape,'quality',q,len(s),'of',room);return s
    half=lambda a:np.asarray(Image.fromarray(a).resize((a.shape[1]//2,a.shape[0]//2),Image.LANCZOS))
    def hr(a):p=a.astype(np.float32);al=p[...,3:]/255;h=lambda x:x.reshape(1024,2,1024,2,-1).mean((1,3));q=h(al);c=np.where(q>.02,h(p[...,:3]*al)/np.maximum(q,.02),h(p[...,:3]));return np.dstack([c,q*255]).round().astype(np.uint8)
    E={}
    for f,s in zip(F,T):
      for k,a,m in(('leaf',L,'RGBA'),('leafN',M,'RGB')):
        rx='"'+k+r'":"data:image/webp;base64,([^"]+)"';old=re.search(rx,s)[1];b=(a if f==F[0] else hr(a) if m=='RGBA' else half(a))
        key=(k,len(old));E[key]=E.get(key) or enc(b,m,len(old)-(0 if f==F[0] or k!='leaf' else 6400),70 if f==F[0] else 50);s=s.replace(old,E[key])
      open(f,'w').write(s)
