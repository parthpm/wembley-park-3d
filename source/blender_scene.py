# Path-traced Wembley Park. blender -b -P blender_scene.py -- <build|out.exr ...>
import bpy,numpy as np,json,math,sys,time,os,random
from mathutils import Matrix,Vector
S=os.environ['WS']+'/';X=S+'bl/exp/';T0=time.time()
def log(*a):print('##',round(time.time()-T0,1),*a,flush=True)
meta=json.load(open(X+'meta.json'));rg=np.random.default_rng(4);random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
srgb=lambda h:np.where((c:=np.array([int(h[i:i+2],16) for i in(0,2,4)])/255)<=.04045,c/12.92,((c+.055)/1.055)**2.4)
# ---------- materials
def nodes(name):
  m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();return m,nt,nt.nodes.new,nt.links.new
IM={}
def img(p,data=False):
  if p not in IM:
    i=bpy.data.images.load(p);i.colorspace_settings.name='Non-Color' if data else 'sRGB';IM[p]=i
  return IM[p]
def meancol(n):
  from_=img(S+f'ast/tex/{n}_diff.jpg');a=np.empty(from_.size[0]*from_.size[1]*4,np.float32);from_.pixels.foreach_get(a);a=a.reshape(-1,4)[::7,:3];return (np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)).mean(0)
def surf(nt,new,link,n,scale,uvsock,sat=1.):
  mp=new('ShaderNodeVectorMath');mp.operation='SCALE';mp.inputs['Scale'].default_value=1/scale;link(uvsock,mp.inputs[0])
  t=new('ShaderNodeTexImage');t.image=img(S+f'ast/tex/{n}_diff.jpg');link(mp.outputs[0],t.inputs[0])
  r=new('ShaderNodeTexImage');r.image=img(S+f'ast/tex/{n}_rough.jpg',True);link(mp.outputs[0],r.inputs[0])
  b=new('ShaderNodeTexImage');b.image=img(S+f'ast/tex/{n}_nor.jpg',True);link(mp.outputs[0],b.inputs[0])
  m=meancol(n);d=new('ShaderNodeVectorMath');d.operation='DIVIDE';d.inputs[1].default_value=tuple(m);link(t.outputs[0],d.inputs[0]);o=d.outputs[0]
  if sat<1:
    h=new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=sat;link(o,h.inputs['Color']);o=h.outputs[0]
  return o,r.outputs[0],b.outputs[0]
def mul(new,link,a,b):
  v=new('ShaderNodeVectorMath');v.operation='MULTIPLY';link(a,v.inputs[0]);link(b,v.inputs[1]);return v.outputs[0]
def dirt(new,link,amt=.35,sc_=.25):
  g=new('ShaderNodeNewGeometry');n=new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc_;n.inputs['Detail'].default_value=8;link(g.outputs['Position'],n.inputs['Vector']);r=new('ShaderNodeMapRange');r.inputs[1].default_value=.3;r.inputs[2].default_value=.75;r.inputs[3].default_value=1.12;r.inputs[4].default_value=1-amt;link(n.outputs[0],r.inputs[0]);return r.outputs[0]
def wallmat(name,tex,scale,metal=0,sat=1.,bump=.8,smooth=None):
  m,nt,new,link=nodes(name);uv=new('ShaderNodeUVMap');c=new('ShaderNodeAttribute');c.attribute_name='Col';a,r,b=surf(nt,new,link,tex,scale,uv.outputs[0],sat)
  p=new('ShaderNodeBsdfPrincipled');o=new('ShaderNodeOutputMaterial');link(mul(new,link,mul(new,link,a,c.outputs['Color']),dirt(new,link)),p.inputs['Base Color'])
  if smooth is None:link(r,p.inputs['Roughness'])
  else:p.inputs['Roughness'].default_value=smooth
  p.inputs['Metallic'].default_value=metal;nm=new('ShaderNodeNormalMap');nm.inputs[0].default_value=bump;link(b,nm.inputs[1]);link(nm.outputs[0],p.inputs['Normal']);link(p.outputs[0],o.inputs[0]);return m
def plain(name,col=None,rough=.5,metal=0,vc=False,emit=None,es=0,mp=None,rep=None,alpha=False,coat=0,flip=False):
  m,nt,new,link=nodes(name);p=new('ShaderNodeBsdfPrincipled');o=new('ShaderNodeOutputMaterial');p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;p.inputs['Coat Weight'].default_value=coat;src=None
  if col is not None:p.inputs['Base Color'].default_value=(*col,1)
  if vc:c=new('ShaderNodeAttribute');c.attribute_name='Col';src=c.outputs['Color'];link(src,p.inputs['Base Color'])
  if mp:
    t=new('ShaderNodeTexImage');t.image=img(mp);uv=new('ShaderNodeUVMap');q=new('ShaderNodeMapping');rp=rep or(1,1,0,0);q.inputs['Scale'].default_value=(rp[0],rp[1],1);q.inputs['Location'].default_value=(rp[2],rp[3],0);link(uv.outputs[0],q.inputs[0]);link(q.outputs[0],t.inputs[0]);src=t.outputs[0]
    if flip:
      ge=new('ShaderNodeNewGeometry');sx=new('ShaderNodeSeparateXYZ');link(uv.outputs[0],sx.inputs[0]);iv=new('ShaderNodeMath');iv.operation='SUBTRACT';iv.inputs[0].default_value=1;link(sx.outputs[0],iv.inputs[1]);mm=new('ShaderNodeMix');link(ge.outputs['Backfacing'],mm.inputs[0]);link(sx.outputs[0],mm.inputs[2]);link(iv.outputs[0],mm.inputs[3]);cx=new('ShaderNodeCombineXYZ');link(mm.outputs[0],cx.inputs[0]);link(sx.outputs[1],cx.inputs[1]);link(cx.outputs[0],q.inputs[0])
    link(src,p.inputs['Base Color'])
    if alpha:link(t.outputs[1],p.inputs['Alpha'])
  if es:
    p.inputs['Emission Strength'].default_value=es
    if src and emit is None:link(src,p.inputs['Emission Color'])
    else:p.inputs['Emission Color'].default_value=(*(emit or col),1)
  link(p.outputs[0],o.inputs[0]);return m
def glassmat(name,tint,boost,wave=.004):
  # architectural pane: Fresnel mirror over a clear, tinted view of the room behind
  m,nt,new,link=nodes(name);g=new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.0;t=new('ShaderNodeBsdfTransparent');t.inputs[0].default_value=(*tint,1);mx=new('ShaderNodeMixShader');o=new('ShaderNodeOutputMaterial')
  geo=new('ShaderNodeNewGeometry');n=new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=.55;n.inputs['Detail'].default_value=1;link(geo.outputs['Position'],n.inputs['Vector']);b=new('ShaderNodeBump');b.inputs['Strength'].default_value=1;b.inputs['Distance'].default_value=wave;link(n.outputs[0],b.inputs['Height']);link(b.outputs[0],g.inputs['Normal'])
  f=new('ShaderNodeFresnel');f.inputs[0].default_value=1.52;link(b.outputs[0],f.inputs['Normal']);k=new('ShaderNodeMath');k.operation='MULTIPLY_ADD';k.inputs[1].default_value=1.55;k.inputs[2].default_value=boost;k.use_clamp=True;link(f.outputs[0],k.inputs[0]);link(k.outputs[0],mx.inputs[0]);link(t.outputs[0],mx.inputs[1]);link(g.outputs[0],mx.inputs[2]);link(mx.outputs[0],o.inputs[0]);return m
MAT={0:wallmat('brick','red_brick',1.55,sat=.5),1:wallmat('conc','concrete_wall_008',3.2),2:wallmat('metal','corrugated_iron_02',1.6,metal=.35),3:wallmat('panel','beige_wall_001',2.6,bump=.3,smooth=.42),
 'frame':plain('frame',(.03,.031,.033),.32,.6),'framew':plain('framew',(.6,.6,.58),.4),'room':plain('room',rough=.85,vc=True),'curtain':plain('curtain',rough=.9,vc=True),'glass':glassmat('glass',(.80,.90,.87),.04),'cglass':glassmat('cglass',(.40,.60,.62),.14,.005),'fascia':plain('fascia',rough=.35,vc=True)}
LAMP=plain('roomlamp',(1,.72,.42),emit=(1,.68,.38),es=0.001);MAT['lamp']=LAMP;MAT['lampg']=plain('shoplamp',(1,.93,.84),emit=(1,.90,.76),es=11)
Q={k:[[],[],[]] for k in MAT}
def addq(m,p,col,uv=None):
  p=np.asarray(p,np.float32);n=len(p)
  if n==0:return
  c=np.broadcast_to(np.asarray(col,np.float32),(n,3));Q[m][0].append(p.reshape(-1,3));Q[m][1].append(np.repeat(c,4,0));Q[m][2].append((np.zeros((n,4,2),np.float32) if uv is None else np.asarray(uv,np.float32)).reshape(-1,2))
def wall(w):
  ax,an,bx,bn,y0,y1,v0,H,bw,nb,ty,lay,fh,ww,wh,gf,seed,c,c2,pal=w;L=math.hypot(bx-ax,bn-an);dx,dn=(bx-ax)/L,(bn-an)/L;ox,on=dn,-dx;c=srgb(c);c2=srgb(c2);lay=int(lay)
  near=abs((ax+bx)/2+10)<330 and -200<(an+bn)/2<900
  def P(u,v,d):u,v,d=np.broadcast_arrays(u,v,d);return np.stack([ax+dx*u+ox*d,an+dn*u+on*d,y0-v0+v],-1)
  uo=float(int(seed*50))
  def rect(m,u0,u1,va,vb,d,col):
    u0,u1,va,vb,d=[np.ravel(q).astype(np.float32) for q in np.broadcast_arrays(u0,u1,va,vb,d)];p=np.stack([P(u0,va,d),P(u1,va,d),P(u1,vb,d),P(u0,vb,d)],1);uv=np.stack([np.stack([u0+uo,va],-1),np.stack([u1+uo,va],-1),np.stack([u1+uo,vb],-1),np.stack([u0+uo,vb],-1)],1);addq(m,p,col,uv)
  def side(m,ua,va,ub,vb,d0,d1,col): # quad between two edge points, from depth d0 to d1
    ua,va,ub,vb,d0,d1=[np.ravel(q).astype(np.float32) for q in np.broadcast_arrays(ua,va,ub,vb,d0,d1)];p=np.stack([P(ua,va,d0),P(ub,vb,d0),P(ub,vb,d1),P(ua,va,d1)],1);l=np.hypot(ub-ua,vb-va);z=np.abs(d1-d0);uv=np.stack([np.stack([l*0,z*0],-1),np.stack([l,z*0],-1),np.stack([l,z],-1),np.stack([l*0,z],-1)],1);addq(m,p,col,uv)
  top=y1-y0+v0
  if nb==0 or ww<.01 and ty!=7 or (not near and H<12) or ty==3 and ww<.01:
    rect(lay,0.,L,v0,top,0.,c);return
  nf=max(0,int((H-gf-.9)/fh+1e-6));rows=[(gf+j*fh,fh,False) for j in range(nf)]
  if gf>.01:rows=[(0.,gf,True)]+rows;
  else:
    pass
  if v0<0:rect(lay,0.,L,v0,0.,0.,c*.8)
  tv=gf+nf*fh
  if tv<top:rect(lay,0.,L,tv,top,0.,c)
  if not rows:return
  I=np.arange(nb);u0=I*bw
  for va,h,g0 in rows:
    n=nb;r=rg.random((n,10));W=.92 if g0 else ww;HH=.80 if g0 else wh;cxs=np.full(n,.5);cy=.46 if g0 else(.5 if ty in(1,2) else .53)
    if ty==7 and not g0:cxs=.5+(r[:,0]-.5)*(1-W)*.75
    if ty==6:
      rect(lay,0.,L,va,va+h*.33,0.,c);rect(lay,0.,L,va+h*.86,va+h,0.,c);rect('room',0.,L,va+h*.33,va+h*.86,-6.,(.05,.05,.05));side(lay,0.,va+h*.33,L,va+h*.33,0.,-6.,c*.7);side(lay,L,va+h*.86,0.,va+h*.86,0.,-6.,c*.6);continue
    if ty==7 and ww<.01:
      k=2;uu=np.repeat(u0,k)+np.tile(np.arange(k)*bw/k,n);pc=np.array([srgb(x[1:]) for x in pal])[rg.integers(0,len(pal),n*k)];dd=rg.random(n*k)*.35;rect(3,uu,uu+bw/k*.94,va,va+h*rg.uniform(.75,1.,n*k),dd+.05,pc);side(3,uu,va,uu,va+h,0.,dd+.05,pc*.8);rect(3,u0,u0+bw,va,va+h,0.,(.02,.02,.022));continue
    a=u0+bw*(cxs-W/2);b=u0+bw*(cxs+W/2);lo=va+h*(cy-HH/2);hi=va+h*(cy+HH/2);dp=.06 if ty==2 else .42 if ty==1 and not g0 else .22 if ty!=5 else .1;base=c if ty!=1 else c;m=lay
    if ty==7 and not g0:
      pl=np.array([srgb(x[1:]) for x in pal]);k=lambda:pl[rg.integers(0,len(pal),n)]*rg.uniform(.92,1.05,(n,1));rect(3,u0,a,va,va+h,0.,k());rect(3,b,u0+bw,va,va+h,0.,k());rect(3,a,b,va,lo,0.,k());rect(3,a,b,hi,va+h,0.,k());cc=k()
    else:
      cc=np.tile(base,(n,1));rect(m,u0,a,va,va+h,0.,base);rect(m,b,u0+bw,va,va+h,0.,base);rect(m,a,b,va,lo,0.,base);rect(m,a,b,hi,va+h,0.,base)
    if g0:
      fk=np.repeat(rg.random(n//3+1),3)[:n,None];f=np.where(fk<.6,np.array([[.022,.022,.024]]),np.where(fk<.8,np.array([[.11,.11,.105]]),np.array([[.02,.06,.05]])));rect('fascia',u0+.05,u0+bw-.05,va+h*.87,va+h*.985,.12,f);side('fascia',u0+.05,va+h*.87,u0+bw-.05,va+h*.87,0.,.12,f)
    if not near:rect('glass' if ty!=2 else 'cglass',a,b,lo,hi,-.1,(1,1,1));rect('room',a,b,lo,hi,-.6,np.c_[r[:,2],r[:,2],r[:,2]]*.10+.015);continue
    for q in((a,lo,a,hi),(b,hi,b,lo),(b,lo,a,lo),(a,hi,b,hi)):side(m if ty!=7 else 3,*q,0.,-dp,cc*.92)
    if ty==1 and not g0: # stone piers standing proud
      pw=bw*.14
      for x0,x1 in((u0,u0+pw),(u0+bw-pw,u0+bw)):rect(1,x0,x1,va,va+h,.16,c2);side(1,x0,va,x0,va+h,.16,-.02,c2);side(1,x1,va+h,x1,va,.16,-.02,c2)
    if ty==4 and not g0:rect(3,u0,u0+bw,va-.18,va+.24,.14,c);side(3,u0+bw,va-.18,u0,va-.18,.14,0.,c);side(3,u0,va+.24,u0+bw,va+.24,.14,0.,c)
    if ty in(0,8) and not g0:rect(1,a-.06,b+.06,lo-.09,lo,.05,c2*.5+.12);side(1,a-.06,lo,b+.06,lo,.05,-dp,c2*.5+.12)
    fm='framew' if ty==5 else 'frame';fw=.035 if ty==2 else .06;fd=-dp+.05
    rect(fm,a,a+fw,lo,hi,fd,(1,1,1));rect(fm,b-fw,b,lo,hi,fd,(1,1,1));rect(fm,a+fw,b-fw,lo,lo+fw,fd,(1,1,1));rect(fm,a+fw,b-fw,hi-fw,hi,fd,(1,1,1))
    if (b-a).max()>1.1 and ty!=2:mx=(a+b)/2+(r[:,3]>.5)*(b-a)*.17;rect(fm,mx-.03,mx+.03,lo,hi,fd,(1,1,1));side(fm,mx+.03,lo,mx+.03,hi,fd,-dp-.02,(1,1,1))
    if g0 or ty==2:my=lo+(hi-lo)*.72;rect(fm,a,b,my-.03,my+.03,fd,(1,1,1))
    # each opening sash very slightly out of plane, so reflections break up as they do in life
    t1,t2=(r[:,4]-.5)*.012,(r[:,5]-.5)*.010;ga=np.stack([P(a,lo,-dp-t1-t2),P(b,lo,-dp+t1-t2),P(b,hi,-dp+t1+t2),P(a,hi,-dp-t1+t2)],1);addq('cglass' if ty==2 else 'glass',ga,(1,1,1))
    # the room
    rd=7. if ty==2 or g0 else 4.2;d0,d1=-dp-.06,-dp-rd;wc=np.array([.60,.57,.52])*rg.uniform(.55,1.1,(n,1))*(1+(r[:,6:9]-.5)*.18);e0,e1=u0+.04,u0+bw-.04;f0,f1=va+.05,va+h-.25
    rect('room',e0,e1,f0,f1,d1,wc);side('room',e0,f0,e1,f0,d0,d1,np.array([.20,.14,.09])*rg.uniform(.6,1.4,(n,1)));side('room',e1,f1,e0,f1,d0,d1,(.72,.71,.69))
    if ty!=2:side('room',e0,f1,e0,f0,d0,d1,wc*.95);side('room',e1,f0,e1,f1,d0,d1,wc*.95)
    s1=e0+(e1-e0)*r[:,7]*.5;rect('room',s1,s1+(e1-e0)*.42,f0,f0+.55+r[:,8]*1.1,d1+.9,rg.uniform(.03,.35,(n,3)))
    if ty!=2 and not g0:
      k=r[:,9]<.40;cw=(b-a)*(.10+.22*r[:,2]);cl=np.where(r[:,1:2]<.65,np.array([[.62,.60,.55]]),rg.uniform(.08,.5,(n,3)))
      for i in range(4):rect('curtain',(a+cw*i/4)[k],(a+cw*(i+1)/4)[k],lo,hi,(d0-.06-.05*(i%2)),cl[k]*(1-.18*(i%2)));rect('curtain',(b-cw*(i+1)/4)[k],(b-cw*i/4)[k],lo,hi,(d0-.06-.05*(i%2)),cl[k]*(1-.18*(i%2)))
      k=(r[:,9]>.40)&(r[:,9]<.60);rect('curtain',a[k],b[k],(hi-(hi-lo)*(.15+.8*r[:,3]))[k],hi,d0-.03,cl[k])
    k=r[:,0]<(.9 if g0 else .5 if ty==2 else .38);mid=(e0+e1)/2;zc=(d0+d1)/2;q=np.stack([P(mid-.5,f1-.04,zc+.35),P(mid+.5,f1-.04,zc+.35),P(mid+.5,f1-.04,zc-.35),P(mid-.5,f1-.04,zc-.35)],1);addq('lampg' if g0 else 'lamp',q[k],(1,1,1))
    if g0:
      for fz in(.28,.72):q=np.stack([P(mid-.9,f1-.04,d0+(d1-d0)*fz+.12),P(mid+.9,f1-.04,d0+(d1-d0)*fz+.12),P(mid+.9,f1-.04,d0+(d1-d0)*fz-.12),P(mid-.9,f1-.04,d0+(d1-d0)*fz-.12)],1);addq('lampg',q[k],(1,1,1))
def mesh(name,co,tri,uv=None,col=None,mats=(),mi=None,quads=False,smooth=False):
  me=bpy.data.meshes.new(name);co=np.asarray(co,np.float32);k=4 if quads else 3;idx=(np.arange(len(co)) if tri is None else np.asarray(tri)).astype(np.int32).ravel();nf=len(idx)//k
  me.vertices.add(len(co));me.vertices.foreach_set('co',co.ravel());me.loops.add(len(idx));me.loops.foreach_set('vertex_index',idx);me.polygons.add(nf);me.polygons.foreach_set('loop_start',np.arange(nf,dtype=np.int32)*k)
  if mi is not None:me.polygons.foreach_set('material_index',np.asarray(mi,np.int32))
  me.polygons.foreach_set('use_smooth',np.full(nf,smooth))
  if uv is not None:me.uv_layers.new(name='UVMap').data.foreach_set('uv',np.asarray(uv,np.float32)[idx].ravel())
  if col is not None:
    a=me.attributes.new('Col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[np.asarray(col,np.float32),np.ones(len(co),np.float32)].astype(np.float32).ravel())
  for m in mats:me.materials.append(m)
  me.update();me.validate() if False else None;return me
def obj(me,name=None,coll=None):o=bpy.data.objects.new(name or me.name,me);(coll or sc.collection).objects.link(o);return o
for w in (meta['walls'] if not os.environ.get('NOWALL') else []):wall(w)
nq=0
for k,(p,c,u) in Q.items():
  if p:p=np.concatenate(p);nq+=len(p)//4;o=obj(mesh('F_'+str(k),p,None,np.concatenate(u),np.concatenate(c),[MAT[k]],quads=True));
log('facades',nq,'quads')
# ---------- exported landmarks
B2=lambda a:np.stack([a[...,0],-a[...,2],a[...,1]],-1)
rd=lambda i,k,t=np.float32:np.fromfile(X+f'm{i}_{k}.bin',t)
NIGHTM=[]
roofm=wallmat('roofing','gravel_concrete_03',3.5)
def conv(q,x,vc):
  if q['map']:
    if q['basic']: # LED wall: light only, no diffuse white
      m,nt,new,link=nodes('led');uv=new('ShaderNodeUVMap');t=new('ShaderNodeTexImage');t.image=img(X+q['map']+'.png');mp_=new('ShaderNodeMapping');mp_.inputs['Scale'].default_value=(q['rep'][0],q['rep'][1],1);link(uv.outputs[0],mp_.inputs[0]);link(mp_.outputs[0],t.inputs[0]);h=new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=1.12;link(t.outputs[0],h.inputs['Color'])
      g_=new('ShaderNodeNewGeometry');wn_=new('ShaderNodeTexNoise');wn_.inputs['Scale'].default_value=.35;link(g_.outputs['Position'],wn_.inputs['Vector']);e_=new('ShaderNodeEmission');mr=new('ShaderNodeMapRange');mr.inputs[3].default_value=.42;mr.inputs[4].default_value=.62;link(wn_.outputs[0],mr.inputs[0]);link(mr.outputs[0],e_.inputs[1]);link(h.outputs[0],e_.inputs[0]);gl=new('ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=.18;ms=new('ShaderNodeMixShader');ms.inputs[0].default_value=.035;o=new('ShaderNodeOutputMaterial');link(e_.outputs[0],ms.inputs[1]);link(gl.outputs[0],ms.inputs[2]);link(ms.outputs[0],o.inputs[0]);return m
    m=plain('map_'+q['map'],rough=max(.3,q['r']),mp=X+q['map']+'.png',rep=q['rep'],es=((.24 if q['c'][0]>1 or True else 1) if q['basic'] else .0),alpha=q['k']=='sign',flip=q['k']=='banner')
    if q['k']:NIGHTM.append((q['k'],m))
    return m
  if x=='roof':return roofm
  if q['m']>=.6:return steelmat()
  m=plain('c',q['c'],q['r'],q['m'],vc=vc,coat=.6 if x=='car' else 0,es=.001 if q['k'] in('arch','lamp','rail') else 0,emit=(1,.93,.85) if q['k']=='arch' else(1,.80,.55) if q['k'] else None)
  if q['k']:NIGHTM.append((q['k'],m))
  return m
def steelmat():
  m=plain('steel',(.46,.465,.46),.30,1.);nt=m.node_tree;new,link=nt.nodes.new,nt.links.new;p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');p.inputs['Anisotropic'].default_value=.6;g=new('ShaderNodeNewGeometry');n=new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=7;n.inputs['Detail'].default_value=6;link(g.outputs['Position'],n.inputs['Vector']);r_=new('ShaderNodeMapRange');r_.inputs[3].default_value=.05;r_.inputs[4].default_value=.30;link(n.outputs[0],r_.inputs[0]);link(r_.outputs[0],p.inputs['Roughness']);return m
CARS=[]
for q in meta['meshes']:
  i=q['id'];x=q['x'];p=B2(rd(i,'pos').reshape(-1,3));idx=rd(i,'idx',np.uint32) if 'idx' in q['arr'] else None;uv=rd(i,'uv').reshape(-1,2) if 'uv' in q['arr'] else None;col=rd(i,'col').reshape(-1,3) if 'col' in q['arr'] else None
  if x=='roof' or x=='deck':uv=p[:,:2].copy()
  if x=='deck':continue
  car=q['n'] in(190,16,28) and col is not None and 'icol' in q['arr']
  if 'inst' in q['arr']:
    M=rd(i,'inst').reshape(-1,4,4);ic=rd(i,'icol').reshape(-1,3) if 'icol' in q['arr'] else np.ones((len(M),3));
    if len(M)==0:continue
    p0=rd(i,'pos').reshape(-1,3);n=len(p0);W=np.einsum('kij,vi->kvj',M[:,:3,:3],p0)+M[:,None,3,:3];W=B2(W.reshape(-1,3));I=(np.arange(n) if idx is None else idx.astype(np.int64));I=(I[None]+np.arange(len(M))[:,None]*n).ravel()
    c=np.repeat(ic,n,0)
    if col is not None:
      vc=np.tile(col,(len(M),1));c=np.where(vc[:,:1]<.98,vc,c)
    U=None if uv is None else np.tile(uv,(len(M),1));mt=conv(q['mats'][0],'car' if car else x,'icol' in q['arr']);
    if q['mats'][0]['c']!=[1,1,1] and 'icol' not in q['arr']:pass
    o=obj(mesh(f'I{i}_{x}',W,I,U,c,[mt],smooth='tube' if 0 else (q['mats'][0]['m']>.1)));
    if x=='bal1':o.data.materials[0]=glassmat('balglass',(.8,.88,.86),.02)
    continue
  mw=np.array(q['w']).reshape(4,4).T;w3=rd(i,'pos').reshape(-1,3)@mw[:3,:3].T+mw[:3,3];p=B2(w3);mts=[conv(z,x,col is not None) for z in q['mats']];mi=None
  if len(mts)>1:
    mi=np.zeros(len(idx)//3,np.int32)
    for g in q['groups']:mi[g['start']//3:(g['start']+g['count'])//3]=g['materialIndex']
  if x=='far':
    if uv is not None or col is None:
      mts=[plain('farground',rough=.95,mp=S+'far.jpg')] if uv is not None else mts
  obj(mesh(f'M{i}_{x}',p,idx,uv,col,mts,mi,smooth=q['mats'][0]['m']>=.6))
log('landmarks')
# ---------- ground: painted map x scanned surfaces, chosen by class mask
TR,CR=meta['TR'],meta['CR'];raw=open(os.environ['WP']+'/wembley-data.js').read();import base64
th=np.frombuffer(base64.b64decode(raw[raw.index('ter.b64="')+9:raw.rindex('"')]),np.int16).reshape(TR['nz'],TR['nx'])/100.
def hT(x,n):
  fx=np.clip((np.asarray(x)-TR['x0'])/TR['s'],0,TR['nx']-1.001);fz=np.clip((TR['n0']-np.asarray(n))/TR['s'],0,TR['nz']-1.001);i=fx.astype(int);j=fz.astype(int);u=fx-i;v=fz-j;return (th[j,i]*(1-u)+th[j,i+1]*u)*(1-v)+(th[j+1,i]*(1-u)+th[j+1,i+1]*u)*v
GW,GH=(TR['nx']-1)*4,(TR['nz']-1)*4
def groundmat(name,deck,wet):
  m,nt,new,link=nodes(name);g=new('ShaderNodeNewGeometry');sep=new('ShaderNodeSeparateXYZ');link(g.outputs['Position'],sep.inputs[0]);pos=g.outputs['Position']
  mt=lambda op,a,b=None,c=None,cl=False:(lambda q:(setattr(q,'operation',op),setattr(q,'use_clamp',cl),[link(z,q.inputs[k]) if hasattr(z,'links') else setattr(q.inputs[k],'default_value',z) for k,z in enumerate((a,b,c)) if z is not None],q.outputs[0])[-1])(new('ShaderNodeMath'))
  mix=lambda f,a,b:(lambda q:(setattr(q,'data_type','RGBA'),link(f,q.inputs[0]) if hasattr(f,'links') else setattr(q.inputs[0],'default_value',f),[link(z,q.inputs[k]) if hasattr(z,'links') else setattr(q.inputs[k],'default_value',(*z,1)) for k,z in((6,a),(7,b))],q.outputs[2])[-1])(new('ShaderNodeMix'))
  def mapped(big,core):
    def one(f,x0,n0,w,h,data):
      cx=new('ShaderNodeCombineXYZ');link(mt('DIVIDE',mt('SUBTRACT',sep.outputs[0],float(x0)),float(w)),cx.inputs[0]);link(mt('DIVIDE',mt('SUBTRACT',sep.outputs[1],float(n0)),float(h)),cx.inputs[1]);t=new('ShaderNodeTexImage');t.image=img(X+f,data);t.extension='EXTEND';link(cx.outputs[0],t.inputs[0]);return t.outputs[0]
    d=big.startswith('cCls');a=one(big,TR['x0'],TR['n0']-GH,GW,GH,d);b=one(core,CR[0],CR[1],CR[2]-CR[0],CR[3]-CR[1],d)
    ins=mt('MULTIPLY',mt('MULTIPLY',mt('GREATER_THAN',sep.outputs[0],float(CR[0])),mt('LESS_THAN',sep.outputs[0],float(CR[2]))),mt('MULTIPLY',mt('GREATER_THAN',sep.outputs[1],float(CR[1])),mt('LESS_THAN',sep.outputs[1],float(CR[3]))));return mix(ins,a,b)
  if deck:
    cv=new('ShaderNodeCombineXYZ');link(sep.outputs[0],cv.inputs[0]);link(mt('ADD',sep.outputs[1],sep.outputs[2]),cv.inputs[1]);pos=cv.outputs[0]
  P_=surf(nt,new,link,'granite_tile_03' if deck else 'concrete_pavement',2.4,pos);A_=surf(nt,new,link,'clean_asphalt',3.,pos);S_=surf(nt,new,link,'brick_pavement_02',1.9,pos);G_=surf(nt,new,link,'leafy_grass',2.2,pos,.6)
  if deck:
    c=new('ShaderNodeAttribute');c.attribute_name='Col';q=new('ShaderNodeVectorMath');q.operation='MULTIPLY';link(c.outputs['Color'],q.inputs[0]);q.inputs[1].default_value=(.47,.45,.42);col=q.outputs[0];sp=new('ShaderNodeSeparateXYZ');link(c.outputs['Color'],sp.inputs[0]);wa=mt('LESS_THAN',sp.outputs[0],.12);wg=ws=0.
  else:
    col=mapped('cBig.png','cCore.png');cl=mapped('cCls.png','cCls2.png');sp=new('ShaderNodeSeparateColor');link(cl,sp.inputs[0]);wa,wg,ws=sp.outputs
  def bl(k):
    o=mix(wa,P_[k],A_[k]);return o if deck else mix(ws,mix(wg,o,G_[k]),S_[k])
  p=new('ShaderNodeBsdfPrincipled');o=new('ShaderNodeOutputMaterial');cc=mul(new,link,mul(new,link,col,bl(0)),dirt(new,link,.38,.35));cc=mul(new,link,cc,dirt(new,link,.30,.045));cc=mul(new,link,cc,dirt(new,link,.24,2.1))
  cv_=new('ShaderNodeTexVoronoi');cv_.inputs['Scale'].default_value=.667;cv_.inputs['Randomness'].default_value=0;link(pos,cv_.inputs['Vector']);cr_=new('ShaderNodeSeparateColor');link(cv_.outputs['Color'],cr_.inputs[0]);cm_=new('ShaderNodeMapRange');cm_.inputs[3].default_value=.80;cm_.inputs[4].default_value=1.12;link(cr_.outputs[0],cm_.inputs[0]);cc=mul(new,link,cc,cm_.outputs[0]) if deck else cc
  vo=new('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=1.9;link(pos,vo.inputs['Vector']);gm=new('ShaderNodeMapRange');gm.inputs[1].default_value=.035;gm.inputs[2].default_value=.055;gm.inputs[3].default_value=.42;gm.inputs[4].default_value=1.;link(vo.outputs['Distance'],gm.inputs[0]);cc=mul(new,link,cc,gm.outputs[0])
  nm=new('ShaderNodeNormalMap');nm.inputs[0].default_value=1.0;link(bl(2),nm.inputs[1]);tg=new('ShaderNodeSeparateColor');link(bl(1),tg.inputs[0]);ro=tg.outputs[0]
  if wet:
    n=new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=.23;n.inputs['Detail'].default_value=5;link(pos,n.inputs['Vector']);pu=new('ShaderNodeMapRange');pu.inputs[1].default_value=.42;pu.inputs[2].default_value=.78;link(n.outputs[0],pu.inputs[0]);ro=mt('MULTIPLY_ADD',ro,.52,-.03);ro2=new('ShaderNodeMix');link(pu.outputs[0],ro2.inputs[0]);link(ro,ro2.inputs[2]);ro2.inputs[3].default_value=.17;ro=ro2.outputs[0];q=new('ShaderNodeVectorMath');q.operation='SCALE';q.inputs['Scale'].default_value=.60;link(cc,q.inputs[0]);cc=q.outputs[0];dk=new('ShaderNodeMapRange');dk.inputs[3].default_value=1.12;dk.inputs[4].default_value=.50;link(pu.outputs[0],dk.inputs[0]);cc=mul(new,link,cc,dk.outputs[0]);iv=mt('SUBTRACT',1.,pu.outputs[0]);link(iv,nm.inputs[0])
  link(cc,p.inputs['Base Color']);link(ro,p.inputs['Roughness']);link(nm.outputs[0],p.inputs['Normal']);link(p.outputs[0],o.inputs[0]);return m
GM={w:(groundmat(f'ground{w}',False,w),groundmat(f'deck{w}',True,w)) for w in(0,1)}
nx,nz=TR['nx'],TR['nz'];gx,gn=np.meshgrid(TR['x0']+np.arange(nx)*4,TR['n0']-np.arange(nz)*4);co=np.stack([gx,gn,th],-1).reshape(-1,3);k=(np.arange(nz-1)[:,None]*nx+np.arange(nx-1)).ravel();tri=np.stack([k,k+nx,k+nx+1,k+1],1)
uvp=co[:,:2]*1.;GRD=obj(mesh('ground',co,tri,uvp,None,[GM[0][0]],quads=True,smooth=True))
q=next(q for q in meta['meshes'] if q['x']=='deck');p=B2(rd(q['id'],'pos').reshape(-1,3));DCK=obj(mesh('deck',p,None,p[:,:2],rd(q['id'],'col').reshape(-1,3),[GM[0][1]]))
log('ground')
# ---------- scanned trees
LIB=bpy.data.collections.new('lib');TD={}
for t in('tree_small_02','jacaranda_tree'):
  old=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=S+f'ast/tree/{t}/{t}.gltf');o=[o for o in set(bpy.data.objects)-old if o.type=='MESH'][0];TD[t]=(o.data,o.dimensions.z)
  for m in o.data.materials:
    pr=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    if 'trunk' in m.name and t=='tree_small_02':
      nq_=m.node_tree;ol=next(n for n in nq_.nodes if n.type=='OUTPUT_MATERIAL');tb=nq_.nodes.new('ShaderNodeBsdfTransparent');nq_.links.new(tb.outputs[0],ol.inputs[0])
    if 'leaves' in m.name:
      ntl=m.node_tree;ol=next(n for n in ntl.nodes if n.type=='OUTPUT_MATERIAL');tr=ntl.nodes.new('ShaderNodeBsdfTranslucent');ad=ntl.nodes.new('ShaderNodeMixShader');ad.inputs[0].default_value=.38;hx=ntl.nodes.new('ShaderNodeHueSaturation');hx.inputs['Value'].default_value=1.5;hx.inputs['Saturation'].default_value=.86;hx.inputs['Hue'].default_value=.472
      cs=pr.inputs['Base Color'];
      if cs.is_linked:src_=cs.links[0].from_socket;ntl.links.new(src_,hx.inputs['Color']);ntl.links.new(hx.outputs[0],cs);ntl.links.new(hx.outputs[0],tr.inputs[0])
      sh=ol.inputs[0].links[0].from_socket;ntl.links.new(sh,ad.inputs[1]);ntl.links.new(tr.outputs[0],ad.inputs[2]);ntl.links.new(ad.outputs[0],ol.inputs[0]);pr.inputs['Roughness'].default_value=.5
  for z in list(set(bpy.data.objects)-old):bpy.data.objects.remove(z)
nt_=0;from mathutils import Euler
bark=wallmat('bark','bark_willow',.6);
def stem(h):
  k=14;z=np.linspace(-.1,h*.62,10);rr=h*.0125*(1-.6*np.clip(z/(h*.62),0,1))+h*.006*np.exp(-np.clip(z,0,9)*5);a=np.arange(k)/k*2*np.pi;c=np.stack([(rr[:,None]*np.cos(a)+.02*np.sin(z*1.3)[:,None]),(rr[:,None]*np.sin(a)+.02*np.cos(z)[:,None]),np.repeat(z[:,None],k,1)],-1).reshape(-1,3);f=[[q*k+w,q*k+(w+1)%k,(q+1)*k+(w+1)%k,(q+1)*k+w] for q in range(9) for w in range(k)];uv=np.stack([np.tile(a*rr.mean(),10),np.repeat(z,k)],-1);return mesh('stem',c,f,uv,np.full((len(c),3),(.13,.105,.085)),[bark],quads=True,smooth=True)
STEM={};PIT=mesh('pit',[[-.75,-.75,0],[.75,-.75,0],[.75,.75,0],[-.75,.75,0]],[[0,1,2,3]],np.array([[0,0],[1,0],[1,1],[0,1]])*.9,np.full((4,3),(.05,.047,.043)),[wallmat('pitm','gravel_concrete_03',1.)],quads=True)
for i,(x,n,h) in enumerate(meta['trees']):
  if -29<x<17 and 228<n<268 or not(-420<x<420 and -260<n<1000):continue
  z=float(hT(x,n));hero=-150<x<110 and 180<n<790;d,dz=TD['tree_small_02'];hk=round(h*2)/2
  if hk not in STEM:STEM[hk]=stem(hk)
  o=obj(STEM[hk],'st');o.location=(x,n,z);R_=np.random.default_rng(i)
  K_=8 if hero else 4
  for c in range(K_):
    a=c*2.39996+i;t=(c+.5)/K_;til=(.62-.50*t)*(1 if c<K_-1 else 0)+R_.uniform(-.06,.06);sc_=h/dz*(.50+.10*t)*(1. if hero else 1.18);o=obj(d,'cr');o.location=(x+math.cos(a)*.10,n+math.sin(a)*.10,z+h*(.10+.26*t));o.rotation_euler=(Matrix.Rotation(a,3,'Z')@Matrix.Rotation(til,3,'Y')@Matrix.Rotation(R_.uniform(0,6.28),3,'Z')).to_euler();o.scale=(sc_*1.12,sc_*1.12,sc_*1.02);nt_+=1
  if hero:o=obj(PIT,'pit');o.location=(x,n,z+.012)
log('trees',nt_)
# ---------- people
PM=[]
for ai,nme in enumerate(meta['names']):
  z=np.load(S+f'bl/ppl/{nme}_hi.npz');pre=str(z['mats'][0]).split('_')[0];mats=[]
  for mn in z['mats']:
    k='head' if 'head' in mn else 'opacity' if 'opac' in mn else 'body';m,nt,new,link=nodes(f'p_{pre}_{k}');t=new('ShaderNodeTexImage');t.image=img(S+f'ast/rb/{pre}_{k}_color.png');p=new('ShaderNodeBsdfPrincipled');o=new('ShaderNodeOutputMaterial');p.inputs['Roughness'].default_value=.55 if k!='body' else .8;src=t.outputs[0]
    if k=='body': # clothes vary from person to person; skin is left alone
      oi=new('ShaderNodeObjectInfo');hs=new('ShaderNodeHueSaturation');r1=new('ShaderNodeMapRange');r1.inputs[3].default_value=.44;r1.inputs[4].default_value=.55;link(oi.outputs['Random'],r1.inputs[0]);link(r1.outputs[0],hs.inputs['Hue']);link(src,hs.inputs['Color']);wn=new('ShaderNodeTexWhiteNoise');wn.noise_dimensions='1D';link(oi.outputs['Random'],wn.inputs['W']);sc2=new('ShaderNodeSeparateColor');link(wn.outputs['Color'],sc2.inputs[0]);va=new('ShaderNodeMapRange');va.inputs[3].default_value=.30;va.inputs[4].default_value=1.35;link(sc2.outputs[0],va.inputs[0]);link(va.outputs[0],hs.inputs['Value']);sa=new('ShaderNodeMapRange');sa.inputs[3].default_value=.15;sa.inputs[4].default_value=1.15;link(sc2.outputs[1],sa.inputs[0]);link(sa.outputs[0],hs.inputs['Saturation'])
      sh=new('ShaderNodeSeparateColor');sh.mode='HSV';link(src,sh.inputs[0]);cm=new('ShaderNodeMath');cm.operation='COMPARE';cm.inputs[1].default_value=.055;cm.inputs[2].default_value=.045;link(sh.outputs[0],cm.inputs[0]);sk=new('ShaderNodeMath');sk.operation='MULTIPLY';link(cm.outputs[0],sk.inputs[0]);st=new('ShaderNodeMath');st.operation='GREATER_THAN';st.inputs[1].default_value=.28;link(sh.outputs[1],st.inputs[0]);link(st.outputs[0],sk.inputs[1]);mx=new('ShaderNodeMix');mx.data_type='RGBA';link(sk.outputs[0],mx.inputs[0]);tc_=new('ShaderNodeTexCoord');sx=new('ShaderNodeSeparateXYZ');link(tc_.outputs['Object'],sx.inputs[0]);up=new('ShaderNodeMath');up.operation='GREATER_THAN';up.inputs[1].default_value=.98;link(sx.outputs[2],up.inputs[0])
      cr=new('ShaderNodeValToRGB');cr.color_ramp.interpolation='CONSTANT';E_=cr.color_ramp.elements;E_[0].position=0;E_[0].color=(.42,.012,.02,1);E_[1].position=.30;E_[1].color=(.80,.79,.76,1)
      for po,co_ in((.52,(.018,.03,.12,1)),(.66,(.02,.02,.022,1)),(.80,(.08,.10,.13,1)),(.975,(.62,.85,.02,1))):q_=E_.new(po);q_.color=co_
      link(sc2.outputs[2],cr.inputs[0]);bw=new('ShaderNodeRGBToBW');link(src,bw.inputs[0]);gn=new('ShaderNodeMapRange');gn.inputs[1].default_value=0;gn.inputs[2].default_value=.45;gn.inputs[3].default_value=.35;gn.inputs[4].default_value=1.25;link(bw.outputs[0],gn.inputs[0]);vm=new('ShaderNodeVectorMath');vm.operation='SCALE';link(cr.outputs[0],vm.inputs[0]);link(gn.outputs[0],vm.inputs['Scale'])
      wh_=new('ShaderNodeMath');wh_.operation='FRACT';ml=new('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=7.31;link(oi.outputs['Random'],ml.inputs[0]);link(ml.outputs[0],wh_.inputs[0]);lt=new('ShaderNodeMath');lt.operation='LESS_THAN';lt.inputs[1].default_value=.55;link(wh_.outputs[0],lt.inputs[0]);an_=new('ShaderNodeMath');an_.operation='MULTIPLY';link(up.outputs[0],an_.inputs[0]);link(lt.outputs[0],an_.inputs[1]);m2=new('ShaderNodeMix');m2.data_type='RGBA';link(an_.outputs[0],m2.inputs[0]);link(hs.outputs[0],m2.inputs[6]);link(vm.outputs[0],m2.inputs[7]);link(m2.outputs[2],mx.inputs[6]);link(src,mx.inputs[7]);src=mx.outputs[2]
    if k=='head':p.inputs['Subsurface Weight'].default_value=.12;p.inputs['Subsurface Radius'].default_value=(.01,.004,.002)
    if k=='opacity':link(t.outputs[1],p.inputs['Alpha'])
    nf=S+f'ast/rb/{pre}_{k}_normal.png'
    if k!='opacity' and os.path.exists(nf):b=new('ShaderNodeTexImage');b.image=img(nf,True);nm=new('ShaderNodeNormalMap');link(b.outputs[0],nm.inputs[1]);link(nm.outputs[0],p.inputs['Normal'])
    link(src,p.inputs['Base Color']);link(p.outputs[0],o.inputs[0]);mats.append(m)
  fr=[]
  t=z['t'].reshape(-1,3);uv=z['uv']
  for f in range(0,24,1):
    me=bpy.data.meshes.new(f'{nme}_{f}');v=z['v'][f].copy();v[:,2]-=np.sort(v[:,2])[12]+.004;me.vertices.add(len(v));me.vertices.foreach_set('co',v.ravel());me.loops.add(len(t)*3);me.loops.foreach_set('vertex_index',t.ravel());me.polygons.add(len(t));me.polygons.foreach_set('loop_start',np.arange(len(t),dtype=np.int32)*3);me.polygons.foreach_set('material_index',z['m']);me.polygons.foreach_set('use_smooth',np.ones(len(t),bool));me.uv_layers.new(name='UVMap').data.foreach_set('uv',uv.ravel());[me.materials.append(m) for m in mats];me.update();fr.append(me)
  PM.append(fr)
OW=np.array(meta['OW']);stair=np.array(meta['stair'])
def owX(n):return np.interp(n,OW[:,1],OW[:,0])
def owY(n):
  if n<233.8:return 13.7
  if n<265.6:return float(stair[stair[:,0]>=n][-1,1]) if (stair[:,0]>=n).any() else 5.05
  if n>764.5:return min(9.2,2.2+(n-764.5)/16.5*7)
  return float(hT(owX(n),n))+.02
PPL=[]
for i,p in enumerate(meta['people']):
  a,w,n,o_,v,ph,h,s,l,ss,d=p;o=obj(PM[a][0],'person');o.scale=(s,)*3;PPL.append((o,p))
for i in range(1,len(PPL)):
  a,b=PPL[i-1][1],PPL[i][1]
  if not a[1] and not b[1] and i%5 in(1,3,4):b[2]=a[2]+rg.uniform(-.5,.5);b[3]=a[3]+(.62 if i%2 else -.62);b[4]=a[4]
  elif not b[1]:b[2]+=9*math.sin(b[2]*.21)
def people(t,match=1,avoid=None):
  for i,(o,p) in enumerate(PPL):
    a,w,n,off,v,ph,h,s,l,ss,d=p;st,du=meta['av'][a]
    if w:
      L=np.array(l).reshape(-1,2);seg=np.hypot(*np.diff(L,axis=0).T);tot=seg.sum();r=(ss+v*d*t)%(2*tot);dd=d
      if r>tot:r=2*tot-r;dd=-d
      c=np.r_[0,np.cumsum(seg)];j=min(len(seg)-1,max(0,int(np.searchsorted(c,r)-1)));u=(L[j+1]-L[j])/max(seg[j],1e-3);q=L[j]+u*(r-c[j]);x,nn=q[0]-u[1]*off,q[1]+u[0]*off;y=float(hT(x,nn))+.008;yaw=math.atan2(u[1]*dd,u[0]*dd);hide=False
    else:
      hide=not match and i%9!=0;di=-1 if match or h<.5 else 1;stp=233<n<266 or n>764;nn=n+di*v*t*(.55 if stp else 1)
      if nn<173:nn+=615
      k=.62 if nn>716 else 1.;m_=8.6 if nn>716 else 17;x=float(owX(nn))+min(m_,max(-m_,off*k))+math.sin(t*.05*v+i)*.6
      if nn<265 and nn>229:x=min(12.4,max(-26.2,x))
      y=owY(nn) if nn<265.7 or nn>764.5 else float(hT(x,nn))+.008;yaw=math.pi/2*di
    if avoid is not None and not hide and (x-avoid[0])**2+(nn-avoid[1])**2<(avoid[2]*(.75+1.5*((i*.61803)%1)))**2:hide=True
    f=(ph+(v*t)/(st*s))%1;o.data=PM[a][int(f*24)%24];o.location=(x,nn,y);o.rotation_euler=(0,0,yaw);o.hide_render=hide
log('people')
# ---------- light, camera, render
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background'];env=nt.nodes.new('ShaderNodeTexEnvironment');mpn=nt.nodes.new('ShaderNodeMapping');tc=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(tc.outputs['Generated'],mpn.inputs[0]);nt.links.new(mpn.outputs[0],env.inputs[0]);nt.links.new(env.outputs[0],bg.inputs[0])
SUN=bpy.data.objects.new('sun',bpy.data.lights.new('sun','SUN'));sc.collection.objects.link(SUN);SUN.data.angle=.0095
HD={'day':('kloofendal_48d_partly_cloudy_puresky',214.2,47.9),'late':('qwantani_late_afternoon_puresky',216.1,19.2),'sunset':('qwantani_sunset_puresky',215.9,6.2),'dusk':('qwantani_dusk_2_puresky',217.7,2),'over':('kloofendal_overcast_puresky',209.5,23)}
def light(sky,az,strength,sun=0,scol=(1,.9,.78),el=None,night=0):
  f,saz,sel=HD[sky];env.image=img(S+f'ast/hdr/{f}_4k.hdr',True);env.image.colorspace_settings.name='Linear Rec.709'
  # equirect u -> blender direction angle: u=.5 is +X?  sun direction angle in blender = pi - 2*pi*u ; rotate so it lands on compass az
  cur=math.pi-2*math.pi*(saz/360);want=math.radians(90-az);mpn.inputs['Rotation'].default_value=(0,0,cur-want);bg.inputs[1].default_value=strength
  e=math.radians(el if el is not None else sel);d=Vector((math.cos(want)*math.cos(e),math.sin(want)*math.cos(e),math.sin(e)));SUN.rotation_euler=d.to_track_quat('Z','Y').to_euler();SUN.data.energy=sun;SUN.data.color=scol
  p=LAMP.node_tree.nodes
  for n in p:
    if n.type=='BSDF_PRINCIPLED':n.inputs['Emission Strength'].default_value=max(.001,night*22)
  E={'arch':3.2,'lamp':90,'sign':1.6,'banner':.5,'train':2.,'pitch':.6,'rail':9}
  for k,m in NIGHTM:
    for n in m.node_tree.nodes:
      if n.type=='BSDF_PRINCIPLED':n.inputs['Emission Strength'].default_value=max(.0 if k=='pitch' else .001,night*E.get(k,0))
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.clip_start=.1;cam.data.clip_end=9000;cam.data.sensor_width=36
def aim(pos,tgt,lens=30,f=None,focus=None,roll=0):
  cam.location=(pos[0],pos[2],pos[1]);d=Vector((tgt[0],tgt[2],tgt[1]))-cam.location;q=d.to_track_quat('-Z','Y');cam.rotation_euler=(q.to_matrix()@Matrix.Rotation(roll,3,'Z')).to_euler();cam.data.lens=lens
  cam.data.dof.use_dof=f is not None
  if f:cam.data.dof.aperture_fstop=f;cam.data.dof.focus_distance=focus or d.length
def wet(on):GRD.data.materials[0]=GM[on][0];DCK.data.materials[0]=GM[on][1]
pf=bpy.context.preferences.addons['cycles'].preferences;pf.compute_device_type='METAL';pf.get_devices()
for d in pf.devices:d.use=d.type=='METAL'
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='GPU';cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=7;cy.diffuse_bounces=3;cy.glossy_bounces=4;cy.transparent_max_bounces=14;cy.sample_clamp_indirect=8;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02
try:cy.denoising_use_gpu=True
except Exception:pass
sc.render.use_persistent_data=True;sc.view_settings.view_transform='Raw';sc.view_layers[0].use_pass_z=True
sc.render.image_settings.media_type='MULTI_LAYER_IMAGE' if hasattr(sc.render.image_settings,'media_type') else None
sc.render.image_settings.file_format='OPEN_EXR_MULTILAYER';sc.render.image_settings.color_depth='16'
def shoot(path,rx=1600,ry=900,spp=96):sc.render.resolution_x=rx;sc.render.resolution_y=ry;cy.samples=spp;sc.render.filepath=path;t=time.time();bpy.ops.render.render(write_still=True);log('rendered',os.path.basename(path),round(time.time()-t,1),'s')
co=np.array([[math.cos(a)*r,math.sin(a)*r,-8.] for r in(2600,60000) for a in np.arange(48)/48*2*np.pi]);obj(mesh('horizon',co,[[i,(i+1)%48,48+(i+1)%48,48+i] for i in range(48)],mats=[plain('horizon',(.10,.115,.07),1.)],quads=True))
AV_={'steps':13.,'front':21.,'way':27.,'square':14.,'arena':18.,'dusk':17.,'tele':52.,'kerb':16.}
SH={
'way':((-14.5,2.95+.3,482),(-7,17,150),33,None,None,('over',222,1.0,0),1,1),'steps':((-13.4,6.7,271.0),(-5,18.5,170),25,None,None,('over',222,1.0,0),1,0),'front':((-20.5,5.6,300),(-4,32,150),25,None,None,('day',222,.85,0),0,1),
'tele':((-15,3.4,600),(-6,26,150),85,None,None,('over',222,1.0,0),1,1),'square':((-122,9.4,262),(-60,24,150),26,None,None,('day',222,.85,0),0,0),'arena':((-98,9.6,256),(-205,17.5,227),30,None,None,('day',222,.85,0),0,0),
'dusk':((-20.5,5.9,300),(-4,32,150),25,None,None,('dusk',300,.30,0,(1,.9,.8),None,1),1,1),'aerial':((230,150,640),(-15,18,190),32,None,None,('day',222,.85,0),0,1),'kerb':((-34,5.6,300),(-2,30,160),26,None,None,('over',222,1.0,0),1,0)}
ASP={'steps':.75,'tele':.6667,'front':.6667,'way':.75,'kerb':.75}
def still(n,**k):
  pos,tgt,lens,f,fo,la,wt,ma=SH[n];light(*la);wet(wt);people(0,ma,(pos[0],pos[2],AV_.get(n,9.)));aim(pos,tgt,lens,f,fo);shoot(S+f'bl/r_{n}.exr',**k)
if os.environ.get('NOWALL'):
  dg=bpy.context.evaluated_depsgraph_get();people(0,1)
  for i in(1,2,3,8,9,16,30,33):
    o=PPL[i][0];h,l,_,_,hob,_=sc.ray_cast(dg,o.location+Vector((0,0,3)),Vector((0,0,-1)));bb=min(c.co.z for c in o.data.vertices);bpy.context.view_layer.update();hh=[sc.ray_cast(dg,Vector((o.location.x+3,o.location.y,40)),Vector((0,0,-1)))]
    print('## snap',i,tuple(round(q,2) for q in o.location),'hT',round(float(hT(o.location.x,o.location.y)),3),'GRD',GRD.ray_cast(Vector((o.location.x,o.location.y,50)),Vector((0,0,-1)))[1].z,'feet',round(bb,3),o.scale[2],flush=True)
  sys.exit(0)
if __name__=='__main__' and 'film' not in sys.argv and '--' in sys.argv:
  a=sys.argv[sys.argv.index('--')+1:];spp=int(os.environ.get('SPP','64'));rx=int(os.environ.get('RX','1280'))
  for n in a:still(n,rx=rx,ry=int(rx*ASP.get(n,.5625)),spp=spp)

if 'film' in sys.argv:
  a=sys.argv[sys.argv.index('film')+1:];out=S+'bl/film/';os.makedirs(out,exist_ok=True);e=lambda k:k*k*(3-2*k);mx=lambda p,q,k:tuple(x+(y-x)*k for x,y in zip(p,q));cy.adaptive_threshold=.05
  DAY=('day',222,.85,0);OV=('over',222,1.,0);DU=('dusk',300,.30,0,(1,.9,.8),None,1)
  FS={ # name: frames, light, wet, match, lens, fstop, focus, t0, camera(k), target(k), avoid
  'a_steps':(30,OV,1,0,25,None,None,0,lambda k:mx((-13.4,6.6,273),(-13.4,9.6,262.5),e(k)),lambda k:mx((-5,18,170),(-5,24,170),e(k)),400),
  'b_tele':(36,DAY,0,1,90,8,150,20,lambda k:mx((-16,3.2,610),(-14,3.4,604),k),lambda k:(-6,mx((25,),(27,),k)[0],150),50),
  'c_reveal':(36,DAY,0,1,28,None,None,40,lambda k:mx((-18,9,420),(-20,58,380),e(k)),lambda k:mx((-6,24,150),(-4,44,40),e(k)),40),
  'd_arch':(28,DAY,0,1,30,None,None,60,lambda k:(math.cos(2.25-.42*k)*245,104,20+math.sin(2.25-.42*k)*245),lambda k:(0,72,50),9),
  'e_dusk':(36,DU,1,1,25,None,None,90,lambda k:mx((-22,5.8,302),(-15,6.4,297),e(k)),lambda k:mx((-5,30,150),(-5,34,150),e(k)),34)}
  for n in a:
    N,la,wt,ma,lens,fs,fo,t0,cp,tg,av=FS[n];light(*la);wet(wt)
    for f in range(N):
      q=out+f'{n}_{f:03d}.exr'
      if os.path.exists(q):continue
      k=f/(N-1);people(t0+f/12,ma,None if av is None else (cp(0)[0],cp(0)[2],av));aim(cp(k),tg(k),lens,fs,fo);shoot(q,1280,536,int(os.environ.get('SPP','40')))
