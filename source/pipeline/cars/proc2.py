# Openly licensed car models -> clean game meshes. Run: blender -b -P proc2.py -- key key ...
# Keeps the author's own smooth normals: each kept vertex looks its normal up on the original surface, so reflections run
# clean across a panel instead of wobbling with the simplified triangles.
import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import bpy,sys,math,numpy as np,re,time,os
from mathutils import Vector
from mathutils.bvhtree import BVHTree
S=os.environ.get('CARS',WORK+'obj/')
# classes: 0 as coloured, 1 paint, 2 window, 3 red lens, 4 head lamp, 5 bright metal, 6 amber lens
CFG=dict(
 saloon=dict(f='glb/a28.glb',L=4.88,R=.335,paint='mat_body',glass='mat_glass',cover='lights_glass2?',lamp='mat_lights',chrome='mat_chrome',skip='salon|leather|inside|gauge|brake|bottom|SteeringWheel|Pedal',rub='mat_tires',wheel='mesh_Wheel|mat_wheels|mat_tires',black='mat_plastic|mat_rubber'),
 octavia=dict(crop=((-1.05,-1.02,-.30),(1.05,3.68,1.25)),f='glb2/octavia.glb',L=4.67,R=.325,paint='^\\S* kastle',glass='sklo',cover='uni_sklo',lamp='svetl',red='textura',chrome=' chrom| znak|zrcatka',skip='poznav|kola_sr',rub='guma',wheel='kola',black='plasty|cernocerna|klavir|cerny|keramik',T=19000),
 electric=dict(f='glb/b46.glb',L=4.69,R=.345,paint='CAR_PAINT|CAR PAINT',glass='Material.017',cover='^$',lamp='LED_PHARE|LED PHARE|Glass',red='Material.002|Material.007',chrome='^$',skip='int_',rub='Material.013',wheel='^wheel|^cal',black='chrome|PLASTIC'),
 hatch=dict(f='glb/b17.glb',L=3.99,R=.315,paint=' material$|CarSecondary',glass='Glass_|Glass$|GlassClear|glass_dotted',cover='LightGlass$',lamp='Lights$|light_chev|light_fog',red='LightGlassRed|light_rear',amber='light_orange',chrome='Chromes',skip='[Ii]nterior|ground|T_pot|plaques',rub='wheelgroup',wheel='jante|tire_group',black='Plastics|gum|BlackMatte|light_black'),
 fiat=dict(f='glb2/fiat.glb',L=3.57,R=.30,paint='Material_2[67]$',glass='wind.*Material_25$',cover='s_glass|r_glass',yaw=1.28,T=19000,lamp='headligh',red='stop_lig|taillig',chrome='logo|mirror00|Material_34',skip='dashboar|interior|seat|steering|pedal|carpet|speaker|speedom|break_di|brake_ca|205_|reg',rub='tire',wheel='tire|rim|break',black='Material_(46|41|58)$'),
 mini=dict(f='glb2/mini.glb',L=3.70,R=.31,paint='Material_25$',glass='08_-|08 -',cover='^$',lamp='07_-|07 -',chrome='19_-|19 -|03_-',skip='^$',rub='15_-|15 -',wheel='Shape00|Cylinder003|15_-',black='13_-|02_-|14_-|09_-'),
 suv=dict(f='glb2/tucson.glb',L=4.48,R=.355,paint='varnish',glass='exterior.* glass|glass$',cover='frontlig.*glass|rearla.*glass|backlig.*glass',lamp='front_lamps|frontlig.* (chrome|metal)',red='brakelights_red',amber='blinker',chrome='chrome|exterior.* metal$|mirror_(l|r)|rearlights_white',skip='interior|sits|driving|panel|brakes',rub='wheel_rubber',wheel='_wheel',black='black_plastic'),
 p2008=dict(flat=1,T=36000,gz=1.0,f='glb2/p2008.glb',L=4.30,R=.335,paint='Bianca_White',glass='glass_clear|glass_black|vitres_ext',cover='^$',lamp='_led$|_bleu',red='rouge_vitre',amber='clignotant',chrome='_chrome',skip='_int$|_sw$|ceinture|brake|Color_M08',rub='tire_01',wheel='_wheel_',black='dinghyblack|2008_black|BLackTrim|carbon|smallspec'),
 estate=dict(f='glb/a73.glb',L=5.05,R=.385,paint='varnish',glass='exterior.* glass|glass$',cover='frontlig.*glass|rearla.*glass|backlig.*glass',lamp='front_lamps|frontlig.* (chrome|metal)',red='brakelights_red',amber='blinker',chrome='chrome|exterior.* metal$|mirror_(l|r)|rearlights_white',skip='interior|sits|driving|panel|brakes',rub='wheel_rubber',wheel='_wheel',black='black_plastic'),
 van=dict(f='glb/a98.glb',L=6.95,R=.355,paint='carpain',glass='glass_w|glass$|glass_b',cover='glass2$|glass2s',lamp='chrome9|glass_w',red='glas1',chrome='chrome',skip='registe|brake|red_lig',rub='_tire',wheel='_tire|silver',black='black'),
 lorry=dict(f='glb2/daf.glb',L=5.6,T=17000,R=.50,stretch=(-.62,-.42,-1.25),paint='Cr_Exterieur|Cordon',glass='Vitre',cover='^$',lamp='Phare',chrome='^$',skip='Interieur|Cr_Int|Sige',rub='Pneu',wheel='Jante|Pneu',black='^$',tex=1),
 moped=dict(f='glb2/moped.glb',L=1.98,ax=[(.71,.01,.25,.25,.12),(-.68,.01,.25,.25,.13)],R=.25,paint='^$',glass='^$',cover='^$',lamp='^$',chrome='^$',skip='windsh',rub='wheel_tex',wheel='wheel_tex',black='^$',tex=1,small=1),
 ebike=dict(f='glb2/ebike.glb',L=1.80,R=.33,paint='rahmen',glass='^$',cover='^$',lamp='bike_licht',red='backlight_mat',chrome='^$',skip='gwg_ebike',rub='wheel_profil',wheel='wheel_|bike_orange_none',black='black',small=1))
FLIP=set('suv estate electric hatch octavia p2008 van lorry'.split());BT=int(os.environ.get('BODY','15000'));LT=int(os.environ.get('LOD','3000'))
def lin(c):return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
for key in sys.argv[sys.argv.index('--')+1:]:
  t0=time.time();q=CFG[key];bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=S+q['f']);bpy.context.view_layer.update()
  V=[];F=[];N=[];G=[];C=[];names=[];gi={};nv=0;tc={}
  def tx(m):
    if m.name in tc:return tc[m.name]
    p=next((x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'),None) if m.node_tree else None;col=np.array([.5,.5,.5]);t=None
    if p:
      b=p.inputs['Base Color'];col=np.array(b.default_value[:3])
      if b.is_linked:
        st=[b.links[0].from_node]
        while st:
          z=st.pop()
          if z.type=='TEX_IMAGE' and z.image:t=z.image;break
          st+=[l.from_node for i in z.inputs for l in i.links]
      if t and t.size[0]:a=np.empty(t.size[0]*t.size[1]*4,np.float32);t.pixels.foreach_get(a);t=a.reshape(t.size[1],t.size[0],4)
      else:t=None
    tc[m.name]=(col,t);return tc[m.name]
  for o in [o for o in bpy.data.objects if o.type=='MESH']:
    me=o.data;me.calc_loop_triangles();n=len(me.loop_triangles)
    if not n:continue
    W=np.array(o.matrix_world);v=np.empty(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v);v=v.reshape(-1,3)@W[:3,:3].T+W[:3,3]
    t=np.empty(n*3,np.int32);me.loop_triangles.foreach_get('vertices',t);lp=np.empty(n*3,np.int32);me.loop_triangles.foreach_get('loops',lp);m=np.empty(n,np.int32);me.loop_triangles.foreach_get('material_index',m)
    nn=np.empty(len(me.loops)*3,np.float32);me.corner_normals.foreach_get('vector',nn);nn=nn.reshape(-1,3)[lp]@np.linalg.inv(W[:3,:3]);nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-12;nn=nn.reshape(-1,3,3);t=t.reshape(-1,3)
    if np.linalg.det(W[:3,:3])<0:t=t[:,::-1];nn=nn[:,::-1]
    uv=None
    if me.uv_layers:u=np.empty(len(me.loops)*2,np.float32);me.uv_layers[0].data.foreach_get('uv',u);uv=u.reshape(-1,2)[lp].reshape(-1,3,2).mean(1)
    g=np.zeros(n,np.int32);c=np.zeros((n,3))
    for s in np.unique(m):
      mt=me.materials[s] if s<len(me.materials) else None;nm=o.name+' '+(mt.name if mt else 'none');sel=m==s
      if nm not in gi:gi[nm]=len(names);names.append(nm)
      g[sel]=gi[nm]
      if mt:
        col,T=tx(mt);c[sel]=col
        if T is not None and uv is not None:h,w=T.shape[:2];uu=uv[sel]%1;c[sel]=lin(T[np.minimum(h-1,(uu[:,1]*h).astype(int)),np.minimum(w-1,(uu[:,0]*w).astype(int)),:3])
    V.append(v);F.append(t+nv);N.append(nn);G.append(g);C.append(c);nv+=len(v)
  V=np.concatenate(V);F=np.concatenate(F);N=np.concatenate(N);G=np.concatenate(G);C=np.concatenate(C)
  if 'crop' in q:
    a,b=map(np.array,q['crop']);P=V[F];ok=((P>=a)&(P<=b)).all((1,2));F,N,G,C=F[ok],N[ok],G[ok],C[ok]
  if 'yaw' in q:# parked at an angle in its own file: turn it so the bumpers line up
    P=lambda n:V[np.unique(F[np.isin(G,[i for i,m in enumerate(names) if n in m])])];a,b=[(z.max(0)+z.min(0))/2 for z in(P('back_bumper'),P('front_bumper0'))];th=math.pi/2-math.atan2(b[1]-a[1],b[0]-a[0])+math.radians(q['yaw']);c,s=math.cos(th),math.sin(th);M_=np.array([[c,-s,0],[s,c,0],[0,0,1]]);V=V@M_.T;N=N@M_.T
  R=lambda k:np.array([bool(re.search(q.get(k,'^$'),n)) for n in names])
  skip=R('skip')|R('cover');keep=~skip[G];F,N,G,C=F[keep],N[keep],G[keep],C[keep]
  def box():P=V[np.unique(F)];return np.percentile(P,.05,0),np.percentile(P,99.95,0)
  lo,hi=box();d=hi-lo
  if d[1]>d[0]:V=np.c_[V[:,1],-V[:,0],V[:,2]];N=np.stack([N[...,1],-N[...,0],N[...,2]],-1)
  lo,hi=box();sc=q['L']/(hi-lo)[0];V=(V-[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]])*sc
  if key in FLIP:V[:,:2]*=-1;N=N*np.array([-1,-1,1])
  if 'stretch' in q:# longer wheelbase: pull the frame rails apart between the tank and the back axle
    a,b,d_=q['stretch'];V[:,0]+=d_*np.clip((b-V[:,0])/(b-a),0,1)
  # classes and colours
  cl=np.zeros(len(names),np.int8)
  for k,i in(('chrome',5),('lamp',4),('red',3),('amber',6),('glass',2),('paint',1)):cl[R(k)]=i
  cl[R('black')&(cl==0)]=0;K=cl[G].copy();sm_=q.get('small');C[(R('black'))[G]&(K==0)]*=1.;b=R('black')[G]&(K==0)
  if q.get('flat'):
    for i in np.unique(G):C[G==i]=C[G==i].mean(0)
  if not sm_:# covers over the lamps go, so the reflectors behind them are what you see
    ce=V[F].mean(1);co=(K==2)&(abs(ce[:,0])>.33*q['L'])&(ce[:,2]<q.get('gz',.93))&(q['L']<5.4);F,N,G,C,K,b=F[~co],N[~co],G[~co],C[~co],K[~co],b[~co];ce=ce[~co];K[(K==4)&(ce[:,0]<0)]=5 if key=='van' else 3
  if not q.get('tex'):C[R('rub')[G]&(K==0)]=.016;C[b]=np.minimum(C[b],.030);C[b]=np.maximum(C[b],.010)
  C[K==1]=1 if not q.get('tex') else C[K==1];C[K==2]=.012;C[K==5]=np.clip(C[K==5],.38,.62);C[K==3]=(.30,.006,.008);C[K==6]=(.45,.13,.01)
  C[K==4]=np.clip(C[K==4],.08,.6)
  if key=='lorry':C[K==4]=np.maximum(C[K==4],.25)
  if key=='lorry':C[K==1]=np.where((C[K==1].max(1)>.28)[:,None],1,C[K==1]);K[(K==1)&(C[:,0]<.99)]=0
  # visible from outside: window glass is solid, so cabins and engines go
  cen=V[F].mean(1);nr=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);ar=np.linalg.norm(nr,axis=1)/2;nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-12
  # agree winding with the author's normals
  fl=(N.mean(1)*nr).sum(1)<-.1;F[fl]=F[fl][:,::-1];N[fl]=N[fl][:,::-1];nr[fl]*=-1
  bvh=BVHTree.FromPolygons(V.tolist(),F.tolist());vis=np.zeros(len(F),bool)
  dirs=[Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e))) for e in(-.06,.22,.6,1.2) for a in np.arange(0,2*math.pi,math.pi/7)]
  for i in np.nonzero(ar>1e-7)[0]:
    n=Vector(nr[i]);P=[cen[i]]+([cen[i]*.35+V[F[i][k]]*.65 for k in range(3)] if ar[i]>4e-4 else [])
    for p in P:
      p=Vector(p)
      for z in dirs:
        dt=n.dot(z)
        if abs(dt)<.10:continue
        if bvh.ray_cast(p+z*.004,z)[0] is None:vis[i]=True;break
      if vis[i]:break
  # wheels: found from the tyres
  rub=R('rub')[G]&(cen[:,2]<2.4*q['R']);wn=R('wheel')[G];W=[]
  sm=q.get('small')
  for sx in(1,-1):
    for sy in((1,) if sm else (1,-1)):
      s=rub&(np.sign(cen[:,0])==sx)&(sm or np.sign(cen[:,1])==sy)&(abs(cen[:,0])>q['L']*.12)
      if s.sum()<8:W.append(None);continue
      p=V[F[s]].reshape(-1,3)
      if not sm:
        z=np.percentile(abs(p[:,0]),50);p=p[abs(abs(p[:,0])-z)<q['R']*1.25]
      a,b=np.percentile(p,.5,0),np.percentile(p,99.5,0);r=(b[2]-a[2])/2;W.append([(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,b[1]-a[1]])
  if 'ax' in q:W=[list(a) for a in q['ax']]
  print('##',key,'tris',len(F),'vis',vis.sum(),'size',np.round(V[np.unique(F)].max(0)-V[np.unique(F)].min(0),2),'wheels',[w and [round(float(x),3) for x in w] for w in W],round(time.time()-t0),'s',flush=True)
  wh=np.zeros(len(F),int);VF=V[F]
  for i,w in enumerate(W):
    if w is None:continue
    md=np.hypot(VF[:,:,0]-w[0],VF[:,:,2]-w[2]).max(1);side=np.ones(len(F),bool) if sm else (np.sign(cen[:,1])==np.sign(w[1]))&(abs(cen[:,1])>abs(w[1])-.30)
    wh[side&(md<w[3]*1.06)&(wn|((md<w[3]*.80)&(K!=1)))]=i+1
  if not sm:# discs, calipers and hubs behind the wheel never show
    pass
  ar2={names[i]:round(float(ar[vis&(G==i)&(wh==0)].sum()),3) for i in range(len(names))}
  for k in range(7):print('   class',k,round(float(ar[vis&(wh==0)&(K==k)].sum()),2),'tris',int((vis&(wh==0)&(K==k)).sum()),[ (n[-34:],a) for n,a in sorted(ar2.items(),key=lambda z:-z[1]) if cl[gi[n]]==k and a>.004][:6],flush=True)
  def reduce(sel,total,org=(0,0,0),amin=60):
    """simplify each material on its own and read normals back from the original surface"""
    idx=np.nonzero(sel)[0];ck=np.c_[np.round(np.sqrt(C[idx])*(10 if q.get('tex') else 24)),K[idx]].astype(int);uk,ki=np.unique(ck,axis=0,return_inverse=True);ki=ki.reshape(-1)
    cnt=np.bincount(ki);ara=np.bincount(ki,ar[idx]);w=np.sqrt(cnt)*(ara+1e-4)**.38;alloc=np.minimum(cnt,amin).astype(float);full=np.zeros(len(uk),bool)
    for _ in range(30):
      rest=total-alloc[full].sum();a=np.where(full,cnt,w/max(w[~full].sum(),1e-9)*rest);nf=full|(a>=cnt)
      alloc=np.where(nf,cnt,np.maximum(a,np.minimum(cnt,20)))
      if (nf==full).all():break
      full=nf
    oV,oN,oT,oC,oK=[],[],[],[],[];no=0
    for g in range(len(uk)):
      I=idx[ki==g];f=F[I];u,inv=np.unique(f,return_inverse=True);me=bpy.data.meshes.new('m');me.from_pydata((V[u]).tolist(),[],inv.reshape(-1,3).tolist());me.update();o=bpy.data.objects.new('m',me);bpy.context.scene.collection.objects.link(o)
      md=o.modifiers.new('w','WELD');md.merge_threshold=.0006
      if alloc[g]<cnt[g]*.97:dm=o.modifiers.new('d','DECIMATE');dm.ratio=float(alloc[g]/cnt[g]);dm.use_collapse_triangulate=True
      e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());m2=e.to_mesh();m2.calc_loop_triangles();n=len(m2.loop_triangles);vv=np.empty(len(m2.vertices)*3,np.float32);m2.vertices.foreach_get('co',vv);vv=vv.reshape(-1,3);t=np.empty(n*3,np.int32);m2.loop_triangles.foreach_get('vertices',t);t=t.reshape(-1,3);e.to_mesh_clear();bpy.data.objects.remove(o)
      if not n:continue
      fn=np.cross(vv[t[:,1]]-vv[t[:,0]],vv[t[:,2]]-vv[t[:,0]]);fa=np.linalg.norm(fn,axis=1);ok=fa>1e-10;t,fn,fa=t[ok],fn[ok],fa[ok];fu=fn/fa[:,None];bv=BVHTree.FromPolygons(V.tolist(),f.tolist()) if len(V)<4e5 else BVHTree.FromPolygons(V[u].tolist(),inv.reshape(-1,3).tolist())
      cv=t.ravel();cf=np.repeat(np.arange(len(t)),3);od=np.argsort(cv,kind='stable');st=np.r_[0,np.nonzero(np.diff(cv[od]))[0]+1,len(od)];out=np.zeros((len(cv),3))
      for i,j in zip(st,st[1:]):
        cor=list(od[i:j]);p=Vector(vv[cv[cor[0]]])
        near=bv.find_nearest_range(p,.012) or [bv.find_nearest(p)]
        near=[(z[0],z[2],z[3]) for z in near if z[0] is not None][:48]
        while cor:
          s=cor[0];ref=fu[cf[s]];grp=[c for c in cor if fu[cf[c]]@ref>.80];cor=[c for c in cor if c not in grp];av=sum(fn[cf[c]] for c in grp);av=av/(np.linalg.norm(av)+1e-12);best=None;bd=1e9
          for co,fi,ds in near:
            tri=I[fi];q_=nr[tri]@av
            if q_<.55:continue
            sc_=ds+.004*(1-q_)
            if sc_<bd:bd=sc_;best=(co,tri)
          if best is None:r=av
          else:
            A,B,D=V[F[best[1]]];v0,v1,v2=B-A,D-A,np.array(best[0])-A;d00,d01,d11,d20,d21=v0@v0,v0@v1,v1@v1,v2@v0,v2@v1;den=d00*d11-d01*d01
            if abs(den)<1e-16:r=N[best[1]].mean(0)
            else:b1=(d11*d20-d01*d21)/den;b2=(d00*d21-d01*d20)/den;w_=np.clip([1-b1-b2,b1,b2],0,1);r=w_@N[best[1]]
            r=r/(np.linalg.norm(r)+1e-12)
            if r@av<.35:r=av
          for c in grp:out[c]=r
      oV.append(vv[t.ravel()]-org);oN.append(out);c=C[I].mean(0) if not q.get('tex') else np.median(C[I],0);oC.append(np.tile(c,(len(t),1)));oK.append(np.full(len(t),uk[g,3]))
    return np.concatenate(oV).reshape(-1,3,3),np.concatenate(oN).reshape(-1,3,3),np.concatenate(oC),np.concatenate(oK)
  out={}
  body=vis&(wh==0);out['body']=reduce(body,min(BT,9000) if sm else q.get('T',BT))
  out['lod']=reduce(body,900 if sm else LT,amin=12)
  wi=int(np.argmax([((wh==i+1)&vis).sum() for i in range(len(W))]));w=W[wi]
  out['wheel']=reduce((wh==wi+1)&(vis|sm if sm else vis),1800,(w[0],w[1],w[2]))
  np.savez_compressed(S+f'out2/{key}.npz',W=np.array([[0]*5 if w is None else w for w in W]),wi=wi,**{f'{a}_{j}':out[a][j] for a in out for j in range(4)})
  print('   out',{a:len(out[a][0]) for a in out},round(time.time()-t0),'s',flush=True)
