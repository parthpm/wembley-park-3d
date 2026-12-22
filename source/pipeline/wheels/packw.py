# packs dl/npz/*.npz and the scooter (W/../obj/out2/moped.npz) into wembley-wheels.js
import numpy as np,json,base64,zlib,sys,io,os
from PIL import Image
D=sys.argv[1];OBJ=sys.argv[2];OUT=sys.argv[3]
PAINT,PLAST,RUB,STEEL,GLASS,CLOTH,PIC=3,11,5,2,14,6,17;A,B_=100,101 # A, B_ take the colour asked for
def creased(P,ang=.75):
  v,inv=np.unique((P.reshape(-1,3)*20000).round().astype(np.int64),axis=0,return_inverse=True);inv=inv.reshape(-1);t=inv.reshape(-1,3)
  fn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);a=np.linalg.norm(fn,axis=1,keepdims=True);u=fn/(a+1e-12);cf=np.repeat(np.arange(len(t)),3);o=np.argsort(inv,kind='stable');st=np.r_[0,np.nonzero(np.diff(inv[o]))[0]+1,len(o)];N=np.zeros((len(inv),3));c=np.cos(ang)
  for i,j in zip(st,st[1:]):
    q=o[i:j];f=cf[q]
    if len(q)>400:N[q]=u[f];continue
    U=u[f];N[q]=((U@U.T)>c)@fn[f]
  return (N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-12)).reshape(-1,3,3)
e=lambda a:base64.b64encode(a).decode()
def pack(P,N,K,U=None):
  # y up, z = -left, as three.js has it. K: (n,4) colour 0-255 and kind
  P=np.stack([P[...,0],P[...,2],-P[...,1]],-1);N=np.stack([N[...,0],N[...,2],-N[...,1]],-1)
  pal,pi=np.unique(np.asarray(K,int),axis=0,return_inverse=True);pi=np.repeat(pi.reshape(-1),3);assert len(pal)<256,len(pal)
  q=np.round(P.reshape(-1,3)*3000).astype(np.int32);assert abs(q).max()<32000;n=N.reshape(-1,3);l=abs(n).sum(1,keepdims=True)+1e-12;o=n[:,:2]/l;m=n[:,2]<0;o[m]=(1-abs(o[m][:,::-1]))*np.where(o[m]>=0,1,-1);o=np.round(o*127).astype(np.int32)
  uv=np.zeros((len(q),2),np.int32) if U is None else np.round(np.clip(U.reshape(-1,2),0,1)*4095).astype(np.int32)
  ce=q.reshape(-1,3,3).mean(1);ce=((ce-ce.min(0))/(np.ptp(ce,axis=0).max()+1)*63).astype(int);mo=np.zeros(len(ce),np.int64)
  for b in range(6):
    for a in range(3):mo|=((ce[:,a]>>b)&1)<<(3*b+a)
  od=np.lexsort((mo,pi[::3]));Q=np.c_[q,o,pi,uv].reshape(-1,3,8)[od].reshape(-1,8);u,f,inv=np.unique(Q,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1);so=np.argsort(f);rk=np.empty(len(u),int);rk[so]=np.arange(len(u));u=u[so];ix=rk[inv];assert len(u)<65536
  hi=np.maximum.accumulate(np.r_[-1,ix])[:-1];di=(hi+1-ix).astype(np.uint16);by=lambda a:np.frombuffer(a.astype('<u2').tobytes(),np.uint8).reshape(-1,2).T.tobytes();dl=lambda k:np.diff(u[:,k],prepend=0)
  raw=b''.join(by((dl(k)&65535).astype(np.uint16)) for k in(0,1,2))+(dl(3)&255).astype(np.uint8).tobytes()+(dl(4)&255).astype(np.uint8).tobytes()+(dl(5)&255).astype(np.uint8).tobytes()+(b''.join(by((dl(k)&65535).astype(np.uint16)) for k in(6,7)) if U is not None else b'')+by(di)
  return dict(v=len(u),i=len(ix),c=pal.ravel().tolist(),t=0 if U is None else 1,z=e(zlib.compress(raw,9)))
H=lambda h,k:[int(h[i:i+2],16) for i in(1,3,5)]+[k]
MAP=dict(wheelie={'Trash_Container_Body':[255,255,255,A],'Trash_Container_Cap':[255,255,255,B_],'Trash_Wheels':H('#17181a',RUB)},
 ebike={'rahmen_green':[255,255,255,A],'black_plastic':H('#1b1d1f',PLAST),'wheel_profil':H('#141516',RUB),'wheel_grey':H('#2b2e31',PAINT),'bike_orange':H('#c2560f',PLAST),'backlight_mat':H('#8a0f10',GLASS),'black_sattel':H('#191817',CLOTH),'bike_licht_mat':H('#c9ccca',PLAST)},
 digger={'WHITE_MATE':H('#d8d8d2',PAINT),'METAL_DARK_GRAY':H('#4a4c4b',STEEL),'HEAVY_WHEIGHT_A':H('#a97416',PAINT),'GREY_METAL':H('#54524d',STEEL),'CHROME':H('#b9bdbe',STEEL),'CAR_GLASS':H('#1a2428',GLASS),'BLACK_MATE':H('#1c1c1c',PLAST),'BLACK_BLACK':H('#101010',PLAST)})
SRC=dict(wheelie=('Garbage Bin','dk_artist','9044ac8d545747e3959278fbe36fce8b'),euro=('Garbage container','dennish2010','hh6HI5dnOK2IOfERAPHJF7OhZRy'),skip=('Old rubbish Skip','sousinho','2f9aa03ede3a46a0888e76fed382667f'),ebike=('city E-bike','rummsfeld','6b9ae74cda4d4724b35877dc26c9d884'),digger=('CAT Excavator','schoonover.j','2b2f5957b5394da79431436f7ace35c6'),derbi=('MOPED Derbi DS-50 Scooter','jake.martinez','5e3ba0954ffc4a8f853c86cb7fdaa91b'),moped=('Scooter','Tristanvos','3167c50016f74c949de8f761a99dfda2'))
out={};atlas=Image.new('RGB',(1024,1024));cell=dict(euro=(0,0),skip=(1,0),derbi=(0,1))
for k in('wheelie','euro','skip','ebike','digger','derbi'):
  z=np.load(f'{D}npz/{k}.npz',allow_pickle=True);d={}
  for lv in('near','far'):
    P,M,U=z[lv+'_P'],z[lv+'_M'],z[lv+'_U'].astype(float);N=creased(P);mats=[str(m) for m in z['mats']]
    if k in cell:
      U=U-np.floor(U.mean(1,keepdims=True));cx,cy=cell[k];U=np.clip(U,.003,.997);U=np.stack([(U[...,0]+cx)/2,(U[...,1]+1-cy)/2],-1);d[lv]=pack(P,N,np.tile([255,255,255,PIC],(len(P),1)),U)
    else:
      if k=='ebike' and lv=='far':# many small fittings: cluster them to a 3 cm grid
        P=np.round(P/.032)*.032;ok=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)>1e-6;P,M=P[ok],M[ok];_,fi=np.unique(np.sort((P*1000).round().astype(np.int64)@np.array([1,4001,16000001]),1),axis=0,return_index=True);P,M=P[fi],M[fi];N=creased(P,1.2)
      K=np.array([MAP[k].get(m) or next((v for a,v in MAP[k].items() if m.startswith(a)),H('#202224',PLAST)) for m in mats])[M];d[lv]=pack(P,N,K)
  if k in cell:
    im=Image.open(f'{D}npz/{k}.png').convert('RGB').resize((512,512),Image.LANCZOS)
    if k=='skip':from PIL import ImageEnhance as IE;im=IE.Brightness(IE.Color(im).enhance(.62)).enhance(.80)
    atlas.paste(im,(cell[k][0]*512,cell[k][1]*512))
  out[k]=d;print(k,d['near']['i']//3,d['far']['i']//3,len(json.dumps(d))//1024,'KB')
# the scooter: its rider and old box stay with the moving couriers
z=np.load(OBJ+'out2/moped.npz')
def kinds(P,C):
  c=P.mean(1);lum=C.mean(1);mx,mn=C.max(1),C.min(1);sat=(mx-mn)/(mx+1e-6);K=np.zeros((len(P),4),int);s=np.where(C<=.0031308,C*12.92,1.055*np.maximum(C,1e-9)**(1/2.4)-.055);s=(np.clip(s,0,1)*15).round()*17
  for i in range(len(P)):
    x,y,h=c[i];L=lum[i]
    if L>.33 and sat[i]<.35:K[i]=[255,255,255,A]
    elif sat[i]>.6 and C[i,0]>.12:K[i]=([150,16,14,GLASS] if x<-.62 else [30,32,34,PLAST])
    elif -.62<x<.12 and .66<h<.95 and abs(y)<.2:K[i]=[26,25,25,CLOTH]
    elif L<.10:K[i]=[27,29,32,B_ if h>.36 and x>-.75 else PLAST]
    else:K[i]=[int(v) for v in s[i]]+[STEEL if L>.12 else PLAST]
  return K
d={};W=z['W']
for lv,n in(('near','body'),('far','lod')):
  P=z[n+'_0'].astype(float);C=z[n+'_2'].astype(float);c=P.mean(1);ok=~((c[:,2]>.93)&(c[:,0]<-.42));P=P[ok];C=C[ok];K=kinds(P,C);gz=float(np.median(W[:,2]-W[:,3]));P[...,2]-=gz
  if lv=='near':
    w=z['wheel_0'].astype(float);wc=z['wheel_2'].astype(float);r=np.hypot(w.mean(1)[:,0],w.mean(1)[:,2]);wk=np.where((r>.155)[:,None],H('#161718',RUB),np.where((wc.mean(1)>.10)[:,None],H('#8e9294',STEEL),H('#26282a',PAINT)))
    for q in W[:2]:P=np.concatenate([P,w+[q[0],0,.25]]);K=np.concatenate([K,wk])
  else:
    a=2*np.pi*np.arange(13)/12
    for q in W[:2]:
      for i in range(12):
        f=lambda t,r,y:[q[0]+np.cos(a[t])*r,y,.25+np.sin(a[t])*r]
        T=[[f(i,.25,-.055),f(i+1,.25,.055),f(i,.25,.055)],[f(i,.25,-.055),f(i+1,.25,-.055),f(i+1,.25,.055)]]+[[[q[0],s*.05,.25],f(i,.25,s*.055),f(i+1,.25,s*.055)][::s] for s in(1,-1)];P=np.concatenate([P,T]);K=np.concatenate([K,[H('#1a1b1c',RUB)]*4])
  d[lv]=pack(P,creased(P),K)
out['moped']=d;print('moped',d['near']['i']//3,d['far']['i']//3,len(d['near']['c'])//4,len(json.dumps(d))//1024,'KB')
b=io.BytesIO();atlas.save(b,'WEBP',quality=80,method=6);atlas.save(D+'atlas.png');print('atlas',len(b.getvalue())//1024)
js='// Things that stand at the kerb: Creative Commons Attribution models from Sketchfab via Objaverse, simplified and recoloured.\n'+''.join(f"// {n} by {a}, CC BY 4.0, https://sketchfab.com/3d-models/{u}\n" for n,a,u in SRC.values())+'window.WWHEEL='+json.dumps(dict(src=[dict(n=n,by=a,url='https://sketchfab.com/3d-models/'+u) for n,a,u in SRC.values()],atlas='data:image/webp;base64,'+e(b.getvalue()),m=out),separators=(',',':'))+';\n'
open(OUT,'w').write(js);print(len(js)//1024,'KB')
