# Packs out2/*.npz (from proc2.py) into data/cars.js: indexed, quantised, delta coded, deflated.
import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import numpy as np,json,base64,zlib,os,sys
S=os.environ.get('CARS',WORK+'obj/')
src=dict(saloon=('Mercedes E Class W212','better_peter','119c5e10733142b197aa53b86f6aeb04'),suv=('2015 Hyundai Tucson','razor24','7674a3bd168a451daf73fc0a33d39589'),electric=('Tesla Model 3','David_Holiday','123c10f376ec4f18b93c73afc382808b'),hatch=('- NISSAN MICRA -','NissanFR','66aa00a8fd2c44498d1541c399df3673'),estate=('2015 Audi Q7','razor24','65917c52e0b24f1289126128600ed7aa'),van=('Mercedes','vardges','6c73161cb95a4ceca00be9e9f553e87f'),octavia=('Skoda Octavia RS','vershinin.nvkz','852ea89f86e647998b11b7eb9cac6f8a'),fiat=('fiat 500','greenbird3d','c33036417be149e4ba0049d66af241ee'),mini=('mini cooper','popup_0509','1d4b375df33a4bd4b2ad226c69951219'),p2008=('2020 Peugeot 2008','David_Holiday','93efd164d3374295a8ac04c36e329429'),lorry=('Truck DAF CF 75.310','Max-5532','2f2ced3e54f24b4f8bee695e3261bd30'),moped=('Scooter','Tristanvos','3167c50016f74c949de8f761a99dfda2'))
# number plate centres: front height, rear height, how far the plate may lean
PL=dict(saloon=(.40,.80),suv=(.46,.62),electric=(.46,.78),hatch=(.44,.80),estate=(.50,.86),van=(.52,.60),octavia=(.40,.80),fiat=(.40,.74),mini=(.40,.62),p2008=(.46,.76),lorry=(.52,None),moped=(None,None))
e=lambda a:base64.b64encode(a).decode()
def ray(T,o,d):
  a,b,c=T[:,0],T[:,1],T[:,2];e1,e2=b-a,c-a;p=np.cross(d,e2);dt=(e1*p).sum(1);ok=abs(dt)>1e-10;iv=np.where(ok,1/np.where(ok,dt,1),0);s=o-a;u=(s*p).sum(1)*iv;q=np.cross(s,e1);v=(q@d)*iv;t=(e2*q).sum(1)*iv;h=ok&(u>=-1e-4)&(v>=-1e-4)&(u+v<=1.0002)&(t>1e-4);return t[h].min() if h.any() else None
def liner(w):
  x,y,z,r,wd=w;s=np.sign(y);R=r*1.12;n=16;y0,y1=s*(abs(y)-.30),s*(abs(y)+wd*.36);P=[];N=[]
  a=np.pi*(-.10+1.20*np.arange(n+1)/n);c=np.array([x,0,z]);k=lambda i,y:[x+np.cos(a[i])*R,y,z+np.sin(a[i])*R];nn=lambda i:[-np.cos(a[i]),0,-np.sin(a[i])]
  for i in range(n):
    P+=[[k(i,y0),k(i,y1),k(i+1,y0)],[k(i,y1),k(i+1,y1),k(i+1,y0)],[[x,y0,z],k(i,y0),k(i+1,y0)]];N+=[[nn(i),nn(i),nn(i+1)],[nn(i),nn(i+1),nn(i+1)],[[0,s,0]]*3]
  return np.array(P),np.array(N,float)
def floor(x0,x1,w,z):
  p=[[x0,-w,z],[x1,-w,z],[x1,w,z],[x0,w,z]];return np.array([[p[0],p[2],p[1]],[p[0],p[3],p[2]]],float),np.tile([0,0,-1.],(2,3,1))
def disc(w,col,seg=16):
  x,y,z,r,wd=w;s=np.sign(y) or 1;P=[];N=[];yo=y+s*wd*.40;yi=y-s*wd*.4;C=[];a=2*np.pi*np.arange(seg+1)/seg;k=lambda i,y,q:[x+np.cos(a[i])*q,y,z+np.sin(a[i])*q]
  for i in range(seg):
    n0,n1=[np.cos(a[i]),0,np.sin(a[i])],[np.cos(a[i+1]),0,np.sin(a[i+1])]
    P+=[[k(i,yi,r),k(i,yo,r),k(i+1,yi,r)],[k(i,yo,r),k(i+1,yo,r),k(i+1,yi,r)]];N+=[[n0,n0,n1],[n0,n1,n1]];C+=[(.016,)*3]*2
    P+=[[k(i,yo,r),k(i,yo,r*.68),k(i+1,yo,r)],[k(i,yo,r*.68),k(i+1,yo,r*.68),k(i+1,yo,r)],[[x,yo-s*.03,z],k(i,yo,r*.68),k(i+1,yo,r*.68)]];N+=[[[0,s,0]]*3]*3;C+=[(.016,)*3]*2+[col]
  return np.array(P,float),np.array(N,float),np.array(C)
def mesh(P,N,C,K):
  # y up, z to the right (three.js)
  P=np.stack([P[...,0],P[...,2],-P[...,1]],-1);N=np.stack([N[...,0],N[...,2],-N[...,1]],-1)
  g=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);C=np.asarray(C,float);C=np.repeat(C[:,None],3,1) if C.ndim==2 else C.copy();bad=(g*N.sum(1)).sum(1)<0;C[bad]=C[bad][:,::-1];C=C.reshape(-1,3);KK=np.repeat(K,3);P[bad]=P[bad][:,::-1];N[bad]=N[bad][:,::-1]
  s=np.where(C<=.0031308,C*12.92,1.055*np.maximum(C,1e-9)**(1/2.4)-.055);pal,pi=np.unique(np.c_[np.round(s*(63 if len(np.unique(C,axis=0))<400 else 21))*255/(63 if len(np.unique(C,axis=0))<400 else 21),KK].round().astype(np.uint8),axis=0,return_inverse=True);pi=pi.reshape(-1)
  if len(pal)>255:# merge the least used colours into their nearest neighbour
    while len(pal)>255:
      c=np.bincount(pi,minlength=len(pal));c=np.where(c==0,1e9,c);i=int(np.argmin(c));d=((pal[:,:3].astype(int)-pal[i,:3])**2).sum(1)+1e6*(pal[:,3]!=pal[i,3]);d[i]=1e12;j=int(np.argmin(d));pi[pi==i]=j;pal=np.delete(pal,i,0);pi[pi>i]-=1
  q=np.round(P.reshape(-1,3)*4000).astype(np.int32);n=N.reshape(-1,3);n=n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12);l=abs(n).sum(1,keepdims=True);o=n[:,:2]/l;m=n[:,2]<0;o[m]=(1-abs(o[m][:,::-1]))*np.where(o[m]>=0,1,-1);o=np.round(o*127).astype(np.int32)
  # order triangles along a space-filling curve, then number vertices as they are met
  ce=q.reshape(-1,3,3).mean(1);ce=((ce-ce.min(0))/(np.ptp(ce,axis=0).max()+1)*63).astype(int);mo=np.zeros(len(ce),np.int64)
  for b in range(6):
    for a in range(3):mo|=((ce[:,a]>>b)&1)<<(3*b+a)
  od=np.lexsort((mo,pi[::3]));A=np.c_[q,o,pi].reshape(-1,3,6)[od].reshape(-1,6);u,first,inv=np.unique(A,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1);rk=np.empty(len(u),int);so=np.argsort(first);rk[so]=np.arange(len(u));u=u[so];ix=rk[inv]
  t=ix.reshape(-1,3);ok=(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2]);ix=t[ok].ravel();u2,f2,i2=np.unique(ix,return_index=True,return_inverse=True);so=np.argsort(f2);rk=np.empty(len(u2),int);rk[so]=np.arange(len(u2));u=u[u2[so]];ix=rk[i2.reshape(-1)];assert len(u)<65536
  hi=np.maximum.accumulate(np.r_[-1,ix])[:-1];di=(hi+1-ix).astype(np.uint16)# high-water index coding
  dv=np.diff(u[:,:3],axis=0,prepend=np.zeros((1,3),int)).astype(np.int16);dn=np.diff(u[:,3:5],axis=0,prepend=np.zeros((1,2),int)).astype(np.int8);dp=np.diff(u[:,5],prepend=0).astype(np.int8)
  by=lambda a:np.frombuffer(a.tobytes(),np.uint8).reshape(-1,2).T.tobytes()
  raw=b''.join([by(dv[:,k]) for k in range(3)])+dn[:,0].tobytes()+dn[:,1].tobytes()+dp.tobytes()+by(di)
  return dict(v=len(u),i=len(ix),c=pal.ravel().tolist(),z=e(zlib.compress(raw,9)))
out=[];tot=0
for k in('saloon','suv','electric','hatch','estate','van','octavia','fiat','mini','p2008','lorry','moped'):
  z=np.load(S+f'out2/{k}.npz');W=z['W'].copy();wi=int(z['wi']);B=[z[f'body_{i}'].astype(float) for i in range(4)];L=[z[f'lod_{i}'].astype(float) for i in range(4)];H=[z[f'wheel_{i}'].astype(float) for i in range(4)];sm=k=='moped'
  x0,x1=B[0][...,0].min(),B[0][...,0].max()
  # a tidy axle: every wheel the same radius and standing on the ground
  r=float(np.median([w[3] for w in W if w[3]>0]));gz=float(np.median([w[2]-w[3] for w in W if w[3]>0]))
  for M in(B,L):M[0][...,2]-=gz
  for w in W:w[2]=w[3]=r
  if not sm:
    hw=np.array([abs(w[1]) for w in W]);tr=[np.mean(hw[:2]),np.mean(hw[2:])]
    for i in range(4):W[i][1]=np.sign(W[i][1])*tr[i//2]
  dark=lambda n,c=.010:(np.full((n,3),c),np.zeros(n))
  if not sm:
    ad=[liner(w) for w in W]+[floor(x0+.35,x1-.35,min(.62 if k!='lorry' else .5,tr[0]-.2),.20 if k not in('van','lorry') else .42)]
    for M in(B,):
      P=np.concatenate([M[0]]+[a for a,_ in ad]);N=np.concatenate([M[1]]+[b for _,b in ad]);n=sum(len(a) for a,_ in ad);c,q=dark(n);M[0],M[1],M[2],M[3]=P,N,np.concatenate([M[2],c]),np.concatenate([M[3],q])
  if sm:# the delivery box takes the courier's colour
    ce=B[0].mean(1);bx=(ce[:,2]>.93)&(ce[:,0]<-.42);B=[m[~bx] for m in B];ce=L[0].mean(1);bx=(ce[:,2]>.93)&(ce[:,0]<-.42);L=[m[~bx] for m in L]
    # a closed insulated top box in its place
    def rbox(a,b,k=.018):
      a,b=np.array(a,float),np.array(b,float);P=[];N=[]
      for ax in range(3):
        for s in(0,1):
          u,w=(ax+1)%3,(ax+2)%3;n=np.zeros(3);n[ax]=2*s-1;c=[]
          for i,j in((0,0),(1,0),(1,1),(0,1)):
            p=np.zeros(3);p[ax]=(b if s else a)[ax];p[u]=(b[u]-k) if i else a[u]+k;p[w]=(b[w]-k) if j else a[w]+k;c.append(p)
          P+=[[c[0],c[1],c[2]],[c[0],c[2],c[3]]];N+=[[n]*3]*2
      for ax in range(3):# bevels along the twelve edges
        u,w=(ax+1)%3,(ax+2)%3
        for su in(0,1):
          for sw in(0,1):
            def q(t,on):
              p=np.zeros(3);p[ax]=(b[ax]-k) if t else a[ax]+k;p[u]=(b if su else a)[u]-(0 if on else (2*su-1)*k);p[w]=(b if sw else a)[w]-((2*sw-1)*k if on else 0);return p
            nu,nw=np.zeros(3),np.zeros(3);nu[u]=2*su-1;nw[w]=2*sw-1;P+=[[q(0,1),q(1,1),q(1,0)],[q(0,1),q(1,0),q(0,0)]];N+=[[nu,nu,nw],[nu,nw,nw]]
      return np.array(P),np.array(N,float)
    P_,N_=rbox((-.95,-.215,.905),(-.52,.215,1.335));B=[np.concatenate([B[0],P_]),np.concatenate([B[1],N_]),np.concatenate([B[2],np.ones((len(P_),3))]),np.concatenate([B[3],np.ones(len(P_))])];L=[np.concatenate([L[0],P_[:12]]),np.concatenate([L[1],N_[:12]]),np.concatenate([L[2],np.ones((12,3))]),np.concatenate([L[3],np.ones(12)])]
    red=(B[0].mean(1)[:,0]<-.70)&(B[2][:,0]>B[2][:,1]*2.5)&(B[2][:,0]>.2);B[3][red]=3
    c_=np.load(S+'out2/courier.npz');n=len(c_['P']);full=lambda M:np.repeat(M[:,None],3,1)
    B=[np.concatenate([B[0],c_['P']]),np.concatenate([B[1],c_['N']]),np.concatenate([full(B[2]),c_['C']]),np.concatenate([B[3],c_['K']])]
    # far away the courier is a tenth of the triangles: cluster his vertices to a coarse grid
    g=np.round(c_['P']/.055)*.055;ok=(np.linalg.norm(np.cross(g[:,1]-g[:,0],g[:,2]-g[:,0]),axis=1)>1e-6);_,fi=np.unique(np.sort((g[ok]*1000).round().astype(int).reshape(-1,3,3)@np.array([1,4001,16000001]),1),axis=0,return_index=True)
    L=[np.concatenate([L[0],g[ok][fi]]),np.concatenate([L[1],c_['N'][ok][fi]]),np.concatenate([full(L[2]),c_['C'][ok][fi]]),np.concatenate([L[3],c_['K'][ok][fi]])]
  rim=H[2][(np.hypot(H[0].mean(1)[:,0],H[0].mean(1)[:,2])<.62*r)];rc=np.clip(np.median(rim,0),.05,.5)
  for w in W:
    if w[3]>0:
      p,n,c=disc(w,rc,12 if not sm else 10);L[0]=np.concatenate([L[0],p]);L[1]=np.concatenate([L[1],n]);L[2]=np.concatenate([L[2],c if L[2].ndim==2 else np.repeat(c[:,None],3,1)]);L[3]=np.concatenate([L[3],np.zeros(len(p))])
  # the backing plate behind the spokes: brake disc and dark well
  s=np.sign(W[wi][1]) or 1;a=2*np.pi*np.arange(21)/20;pt=lambda i,q,y:[np.cos(a[i])*q,y,np.sin(a[i])*q]
  if not sm:
    P=[];N=[];C=[]
    for i in range(20):
      for q0,q1,y,c in((0,.44*r,-s*.055,.055),(.44*r,.74*r,-s*.085,.007)):P+=[[pt(i,q0,y),pt(i,q1,y),pt(i+1,q1,y)],[pt(i,q0,y),pt(i+1,q1,y),pt(i+1,q0,y)]];N+=[[[0,s,0]]*3]*2;C+=[(c,)*3]*2
    H=[np.concatenate([H[0],P]),np.concatenate([H[1],N]),np.concatenate([H[2],C]),np.concatenate([H[3],np.zeros(len(P))])]
  d=dict(k=k,W=[[round(float(v),3) for v in w] for w in W],wi=wi,n=src[k][0],by=src[k][1],url='https://sketchfab.com/3d-models/'+src[k][2])
  # number plates bent to whatever bumper they sit on; van sides get a panel for lettering
  T=B[0];pl=[];q=[]
  for end,h in((1,PL[k][0]),(-1,PL[k][1])):
    if h is None:continue
    ys=np.linspace(-.255,.255,5);X=[]
    for zz in(h-.055,h+.055):
      row=[]
      for y in ys:
        t=ray(T,np.array([end*6.,y,zz]),np.array([-end*1.,0,0]));row.append(np.nan if t is None else end*(6-t))
      X.append(row)
    X=np.array(X);med=np.nanmedian(X);X=np.where(np.isnan(X)|(abs(X-med)>.10),med,X)
    # plates are flat boards: fit one plane across, standing just proud of the furthest point
    lo_,hi_=[(np.max(r_*end)*end) for r_ in X];pl.append([end]+[round(float(v+end*.018),3) for v in(lo_,hi_)]+[round(h-.055,3),round(h+.055,3)])
  d['pl']=pl
  if k=='van':
    G=[];gx=np.linspace(-3.02,.92,14);gz_=np.linspace(1.06,2.24,8)
    for s in(1,-1):
      g=[]
      for zz in gz_:
        for xx in gx:
          t=ray(T,np.array([xx,s*4.,zz]),np.array([0,-s*1.,0]));g.append(np.nan if t is None else 4-t)
      g=np.array(g);md=np.nanmedian(g);g=np.where(np.isnan(g)|(abs(g-md)>.16),md,g);G.append([round(float(v+.007),3) for v in g])
    d['side']=dict(x=[-3.02,.92,14],y=[1.06,2.24,8],w=G)
  for nm,M in(('body',B),('lod',L),('wheel',H)):d[nm]=mesh(*M)
  sz=sum(len(d[m]['z']) for m in('body','lod','wheel'));tot+=sz;out.append(d);print(k,'r',round(r,3),'tris',[d[m]['i']//3 for m in('body','lod','wheel')],'verts',d['body']['v'],'pal',len(d['body']['c'])//4,sz//1024,'KB pl',pl)
from PIL import Image
import io
A=Image.new('RGBA',(8*112,8*163))
for i in range(8):
  for a in range(8):A.paste(Image.open(S+f'v2/sp/{i}_{a}.png').resize((112,163),Image.LANCZOS),(a*112,i*163))
b=io.BytesIO();A.save(b,'WEBP',quality=80,alpha_quality=80);PPL='data:image/webp;base64,'+e(b.getvalue());print('people',len(PPL)//1024,'KB')
js='// Vehicles: Creative Commons Attribution models from Sketchfab via Objaverse, simplified and recoloured.\n'+''.join(f"// {d['n']} by {d['by']}, CC BY 4.0, {d['url']}\n" for d in out)+'// Seated people: Microsoft Rocketbox avatars, MIT licence, https://github.com/microsoft/Microsoft-Rocketbox (posed and rendered to a small atlas)\nwindow.WSEAT='+json.dumps(PPL)+';\nwindow.WCARS='+json.dumps(out,separators=(',',':'))+';'
open(sys.argv[1],'w').write(js);print(len(js)/1e6,'MB')
