import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import numpy as np,json,base64
S=WORK+'obj/';e=lambda a:base64.b64encode(a.tobytes()).decode()
src={}
for f in('c3.json','c4.json'):
  for i,o in enumerate(json.load(open(S+f))):src[('a' if f=='c3.json' else 'b')+str(i)]=o
def creased(v,t,ang=.62):
  fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);a=np.linalg.norm(fn,axis=1,keepdims=True);u=fn/(a+1e-12);cv=t.ravel();cf=np.repeat(np.arange(len(t)),3);o=np.argsort(cv,kind='stable');st=np.r_[0,np.nonzero(np.diff(cv[o]))[0]+1,len(o)];N=np.zeros((len(cv),3));c=np.cos(ang)
  for i,j in zip(st,st[1:]):
    q=o[i:j];f=cf[q];U=u[f];m=(U@U.T)>c;N[q]=m@fn[f]
  return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-12)
def tyre(r):
  # cross-section of a real road tyre (y across, radius), swept round the axle; tread grooves are darker rings
  pr=[(-.085,.70*r),(-.100,.76*r),(-.104,.86*r),(-.096,.95*r),(-.080,.985*r),(-.045,r),(-.042,.985*r),(-.034,.985*r),(-.031,r),(0,r),(.031,r),(.034,.985*r),(.042,.985*r),(.045,r),(.080,.985*r),(.096,.95*r),(.104,.86*r),(.100,.76*r),(.085,.70*r),(.05,.68*r),(-.05,.68*r),(-.085,.70*r)]
  n=40;V=[];T=[]
  for i in range(n):
    a=2*np.pi*i/n
    for y,q in pr:V.append((np.cos(a)*q,y,np.sin(a)*q))
  m=len(pr)
  for i in range(n):
    for j in range(m-1):
      a,b,c,d=i*m+j,i*m+j+1,((i+1)%n)*m+j,((i+1)%n)*m+j+1;T+=[(a,b,c),(b,d,c)]
  V=np.array(V);T=np.array(T);return V,T
def liner(w,W0):
  # black wheel-arch liner so the arch is not see-through
  x,y,_,r=w;s=np.sign(y);R=r*1.13;n=14;y0,y1=s*.42,s*(abs(y)+.02);V=[];T=[]
  for i in range(n+1):
    a=np.pi*(-.06+1.12*i/n);V+=[(x+np.cos(a)*R,y0,r+np.sin(a)*R),(x+np.cos(a)*R,y1,r+np.sin(a)*R)]
  for i in range(n):a=2*i;T+=[(a,a+1,a+2),(a+1,a+3,a+2)]
  V.append((x,y0,r));c=len(V)-1
  for i in range(n):T.append((c,2*i,2*i+2))
  return np.array(V),np.array(T)
def join(parts):
  V=[];T=[];C=[];Q=[];o=0
  for v,t,c,q in parts:V.append(v);T.append(t+o);C.append(c);Q.append(q);o+=len(v)
  return np.concatenate(V),np.concatenate(T),np.concatenate(C),np.concatenate(Q)
flat=lambda t,c,q:(np.tile(np.array(c,float),(len(t),1)),np.full(len(t),q))
def fix(z,nm):
  W=z['W'];wi=int(z['wi']);P={};bv_,bt_,bq=z['body_0'],z['body_1'],z['body_3'];cb=bv_[bt_[bq==1]].mean(1)
  for w in W:
    if w[3]:
      m=(abs(cb[:,0]-w[0])<w[3]*1.6)&(cb[:,2]>.35)&(cb[:,2]<1.0);hw=np.percentile(abs(cb[m,1]),97);w[1]=np.sign(w[1])*(hw-.118)
  print(' ',nm,'track',np.round(W[:,1],3))
  for p in('body','lod'):
    v,t,c,q=[z[f'{p}_{i}'].copy() for i in range(4)];ce=v[t].mean(1);drop=np.zeros(len(t),bool)
    for w in W:
      if not w[3]:continue
      d=np.hypot(v[t][:,:,0]-w[0],v[t][:,:,2]-w[2]).max(1);drop|=(d<w[3]*1.07)&(abs(ce[:,1])>.30)&(np.sign(ce[:,1])==np.sign(w[1]))&((q!=1)|(d<w[3]*.9))
    t,c,q,ce=t[~drop],c[~drop],q[~drop],ce[~drop];x0,x1=v[:,0].min(),v[:,0].max();ay=abs(ce[:,1])
    red=(ce[:,0]<x0+.9)&(q!=1)&(c[:,0]>.08)&(c[:,1]<c[:,0]*.45)
    if nm in('suv','hatch','van'):red|=(ce[:,0]<x0+(.75 if nm!='van' else .5))&(q!=1)&(ay>.50)&(ce[:,2]>(.72 if nm!='van' else .75))&(ce[:,2]<(1.13 if nm!='van' else 1.45))&(c.max(1)<.12)
    hd=(ce[:,0]>x1-1.05)&(q!=1)&(ay>.46)&(ce[:,2]>.56)&(ce[:,2]<(1.0 if nm!='van' else 1.2))
    q=q.copy();q[red]=3;c[red]=(.30,.006,.008);q[hd]=4;c[hd]=np.maximum(c[hd],.05)
    L=[(v,t,c,q)]
    if p=='body':
      for w in W:
        if w[3]:a,b=liner(w,0);L.append((a,b,*flat(b,(.012,.012,.012),0)))
    P[p]=join(L);print(' ',nm,p,'dropped',drop.sum(),'tail',red.sum(),'head',hd.sum())
  w=W[wi];r=w[3];v,t,c,q=[z[f'wheel_{i}'] for i in range(4)];s=np.sign(w[1]);d=np.hypot(v[t][:,:,0],v[t][:,:,2]).max(1);sel=(d<.735*r)&~((c[:,0]>.15)&(c[:,1]<c[:,0]*.4));t2,c2,q2=t[sel],c[sel],q[sel];rr=np.hypot(v[t2][:,:,0],v[t2][:,:,2]).max() if sel.sum() else 0
  out=np.percentile(s*v[t2][:,:,1],99.5) if sel.sum()>50 else .08;print(' ',nm,'rim tris',sel.sum(),'reach',round(float(rr/r),2),'outer',round(float(out),3));v=v.copy();v[:,1]-=s*(out-.088);k=.71*r/max(rr,.3*r);v[:,0]*=k;v[:,2]*=k
  a,b=tyre(r);n=28;bv=[(np.cos(i*2*np.pi/n)*.705*r,y,np.sin(i*2*np.pi/n)*.705*r) for i in range(n) for y in(-.08,.08)]+[(0,-s*.03,0)];bt=[]
  for i in range(n):j=(i+1)%n;bt+=[(2*i,2*i+1,2*j),(2*i+1,2*j+1,2*j),(2*n,2*i+(1 if s<0 else 0),2*j+(1 if s<0 else 0))]
  bv,bt=np.array(bv),np.array(bt);P['wheel']=join([(v,t2,c2,q2),(a,b,*flat(b,(.016,.016,.017),0)),(bv,bt,*flat(bt,(.03,.03,.032),0))]);return P
RIM={}
out=[]
for k,nm in(('a28','saloon'),('a8','suv'),('b46','electric'),('b17','hatch'),('a73','estate'),('a98','van')):
  z=np.load(S+f'out/{k}.npz');z=dict(z);P=fix(z,nm);d=dict(k=nm,W=np.round(z['W'],3).tolist(),wi=int(z['wi']),by=src[k]['by'],n=src[k]['n'],url=src[k]['url'])
  for p in('body','lod','wheel'):
    v,t,c,q=P[p];v=np.c_[v[:,0],v[:,2],-v[:,1]];n=creased(v,t);s=np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
    d[p]=dict(p=e(np.round(v[t.ravel()]*4000).astype(np.int16)),n=e(np.round(n*127).astype(np.int8)),c=e(np.c_[np.round(s*255).clip(0,255),q].astype(np.uint8)),t=len(t))
  out.append(d);print(nm,d['W'],[d[p]['t'] for p in('body','lod','wheel')])
js='// Vehicles: Creative Commons Attribution models from Sketchfab via Objaverse, simplified and recoloured.\n'+''.join(f"// {d['n']} by {d['by']}, CC BY 4.0, {d['url']}\n" for d in out)+'window.WCARS='+json.dumps(out)+';'
open(ROOT+'data/cars.js','w').write(js);print(len(js)/1e6,'MB')
