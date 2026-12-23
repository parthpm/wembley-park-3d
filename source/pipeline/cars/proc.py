import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import bpy,sys,math,numpy as np,os,time,re
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
S=WORK+'obj/'
LEN={'a28':4.88,'a8':4.36,'a98':6.95,'b46':4.69,'b27':4.44,'b17':3.99,'b64':4.20,'a73':5.05};RAD={'a28':.335,'a8':.37,'a98':.355,'b46':.345,'b27':.355,'b17':.315,'b64':.32,'a73':.385};FLIP=set((os.environ.get('FLIP') or '').split(','))
for k in sys.argv[sys.argv.index('--')+1:]:
  t0=time.time();bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=S+f'glb/{k}.glb');bpy.context.view_layer.update()
  V=[];F=[];M=[];C=[];nv=0;mats=[]
  def matinfo(m):
    n=m.name if m else 'none';p=next((x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'),None) if m and m.node_tree else None;col=np.array([.5,.5,.5]);tex=None;tr=0;al=1
    if p:
      b=p.inputs['Base Color'];col=np.array(b.default_value[:3]);tr=p.inputs['Transmission Weight'].default_value;al=p.inputs['Alpha'].default_value
      if b.is_linked:
        q=b.links[0].from_node;st=[q]
        while st:
          q=st.pop()
          if q.type=='TEX_IMAGE' and q.image:tex=q.image;break
          st+=[l.from_node for i in q.inputs for l in i.links]
    if tex and tex.size[0]:
      a=np.empty(tex.size[0]*tex.size[1]*4,np.float32);tex.pixels.foreach_get(a);tex=a.reshape(tex.size[1],tex.size[0],4)
    else:tex=None
    g=bool(re.search('glass|windsh|window|translucent',n,re.I)) or al<.75 or tr>.4
    return dict(n=n,col=col,tex=tex,glass=g and not re.search('light|lamp|red|orange',n,re.I),skip=bool(re.search('ground_occ|shadow|salon|interior|leather|gauge|motor|engine|sits|seat|inside|digital|blockers',n,re.I)),rub=bool(re.search('tire|tyre|rubber|balck|tread',n,re.I)))
  mi={}
  for o in [o for o in bpy.data.objects if o.type=='MESH']:
    me=o.data;me.calc_loop_triangles();n=len(me.loop_triangles)
    if not n:continue
    v=np.empty(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v);W=np.array(o.matrix_world);v=v.reshape(-1,3)@W[:3,:3].T+W[:3,3];t=np.empty(n*3,np.int32);me.loop_triangles.foreach_get('vertices',t);lp=np.empty(n*3,np.int32);me.loop_triangles.foreach_get('loops',lp);m=np.empty(n,np.int32);me.loop_triangles.foreach_get('material_index',m);uv=None
    if me.uv_layers:u=np.empty(len(me.loops)*2,np.float32);me.uv_layers[0].data.foreach_get('uv',u);uv=u.reshape(-1,2)[lp].reshape(-1,3,2).mean(1)
    if np.linalg.det(W[:3,:3])<0:t=t.reshape(-1,3)[:,::-1].ravel()
    mm=np.zeros(n,np.int32);col=np.zeros((n,3))
    for s in np.unique(m):
      mt=me.materials[s] if s<len(me.materials) else None;key=mt.name if mt else 'none'
      if key not in mi:mi[key]=len(mats);mats.append(matinfo(mt))
      q=mats[mi[key]];sel=m==s;mm[sel]=mi[key];col[sel]=q['col']
      if q['tex'] is not None and uv is not None:
        h,w=q['tex'].shape[:2];uu=uv[sel]%1;c=q['tex'][np.minimum(h-1,(uu[:,1]*h).astype(int)),np.minimum(w-1,(uu[:,0]*w).astype(int)),:3];col[sel]=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)*(1 if q['col'].sum()>2.9 else 1)
    V.append(v);F.append(t.reshape(-1,3)+nv);M.append(mm);C.append(col);nv+=len(v)
  V=np.concatenate(V);F=np.concatenate(F);M=np.concatenate(M);C=np.concatenate(C)
  keep=~np.array([q['skip'] for q in mats])[M];F,M,C=F[keep],M[keep],C[keep]
  P=V[np.unique(F)];lo,hi=np.percentile(P,.05,0),np.percentile(P,99.95,0);d=hi-lo
  if d[1]>d[0]:V=np.c_[V[:,1],-V[:,0],V[:,2]]
  P=V[np.unique(F)];lo,hi=np.percentile(P,.05,0),np.percentile(P,99.95,0);sc=LEN[k]/(hi-lo)[0];V=(V-[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]])*sc
  if k in FLIP:V[:,:2]*=-1
  # outside visibility: glass counts as solid, so cabins and engines go
  bvh=BVHTree.FromPolygons(V.tolist(),F.tolist());cen=V[F].mean(1);nr=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);ar=np.linalg.norm(nr,axis=1)/2;nr/=(np.linalg.norm(nr,axis=1,keepdims=True)+1e-12)
  dirs=[Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e))) for e in(-.05,.25,.7,1.2) for a in np.arange(0,2*math.pi,math.pi/6)];vis=np.zeros(len(F),bool)
  ok=ar>2e-7
  for i in np.nonzero(ok)[0]:
    n=Vector(nr[i]);c=Vector(cen[i])
    for q in dirs:
      dt=n.dot(q)
      if abs(dt)<.12:continue
      if bvh.ray_cast(c+q*.004,q)[0] is None:
        vis[i]=True;break
  # wheels from tyre material
  rub=np.array([q['rub'] for q in mats])[M]&(cen[:,2]<.95);W=[]
  tv=cen[rub] if rub.sum()>200 else cen[(cen[:,2]<.62)&(abs(cen[:,1])>.55)&(C.max(1)<.06)]
  for sx in(1,-1):
    for sy in(1,-1):
      q=tv[(np.sign(tv[:,0])==sx)&(np.sign(tv[:,1])==sy)&(abs(tv[:,0])>LEN[k]*.17)&(abs(tv[:,1])>.45)]
      if len(q)<20:W.append(None);continue
      for _ in range(3):cx=(np.percentile(q[:,0],2)+np.percentile(q[:,0],98))/2;q=q[abs(q[:,0]-cx)<.42]
      x0,x1=np.percentile(q[:,0],[1,99]);z0,z1=np.percentile(q[:,2],[1,99]);r=RAD[k];b_=q[(q[:,2]<r*1.2)];xc=(np.percentile(b_[:,0],1)+np.percentile(b_[:,0],99))/2;W.append((xc,np.median(q[:,1]),r,r))
  print('##',k,'tris',len(F),'vis',vis.sum(),'wheels',[None if w is None else [round(float(x),2) for x in w] for w in W],round(time.time()-t0,1),flush=True)
  wh=np.zeros(len(F),int)
  for i,w in enumerate(W):
    if w is None:continue
    dd=np.hypot(cen[:,0]-w[0],cen[:,2]-w[2]);mx=np.hypot(V[F][:,:,0]-w[0],V[F][:,:,2]-w[2]).max(1);wh[(mx<w[3]*1.04)&(abs(cen[:,1])>abs(w[1])-.20)&(np.sign(cen[:,1])==np.sign(w[1]))]=i+1
  area={i:ar[vis&(M==i)&(wh==0)].sum() for i in range(len(mats))};body=[i for i in sorted(area,key=lambda i:-area[i]) if not mats[i]['glass'] and not mats[i]['rub']]
  paint=[i for i in body if re.search('paint|car_body|mat_body|color_i16|varnish|carprimary|carpain|ethihad_gold',mats[i]['n'],re.I)] or body[:1];print('   paint',[mats[i]['n'] for i in paint],'top',[(mats[i]['n'][:14],round(float(area[i]),2)) for i in body[:7]],flush=True)
  # colours: paint -> white (tinted per car), glass flagged by alpha class
  cls=np.zeros(len(F),np.int8)
  for i,q in enumerate(mats):
    s=M==i
    if i in paint:cls[s]=1
    if q['glass']:cls[s]=2;C[s]=.012
    if q['rub']:C[s]=.012
  if k=='b64':red=(C[:,0]>.18)&(C[:,1]<C[:,0]*.75);cls[red&(cls!=2)]=1
  if k=='b64':dk=(C.max(1)<.05)&(cen[:,2]>.85);cls[dk]=2
  C[cls==1]=1
  def out(sel,target,name,origin=(0,0,0)):
    f=F[sel];u,inv=np.unique(f,return_inverse=True);me=bpy.data.meshes.new(name);me.from_pydata((V[u]-origin).tolist(),[],inv.reshape(-1,3).tolist());me.update();o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o)
    key=np.c_[np.round(C[sel]*31),cls[sel]].astype(int);uk,ki=np.unique(key,axis=0,return_inverse=True);ki=ki.reshape(-1)
    for _ in uk:me.materials.append(None)
    me.polygons.foreach_set('material_index',ki.astype(np.int32));bpy.context.view_layer.objects.active=o;o.select_set(True)
    w=o.modifiers.new('w','WELD');w.merge_threshold=.0012
    if len(f)>target:dm=o.modifiers.new('d','DECIMATE');dm.ratio=target/len(f);dm.delimit={'MATERIAL'};dm.use_collapse_triangulate=True
    dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);m2=e.to_mesh();m2.calc_loop_triangles();n=len(m2.loop_triangles);vv=np.empty(len(m2.vertices)*3,np.float32);m2.vertices.foreach_get('co',vv);t=np.empty(n*3,np.int32);m2.loop_triangles.foreach_get('vertices',t);mt=np.empty(n,np.int32);m2.loop_triangles.foreach_get('material_index',mt);e.to_mesh_clear();o.select_set(False)
    mc=np.array([C[sel][ki==i].mean(0) for i in range(len(uk))]);return vv.reshape(-1,3),t.reshape(-1,3),mc[mt],uk[mt,3]
  r={};b=vis&(wh==0);r['body']=out(b,15000,'b');r['lod']=out(b,1900,'l');wi=next((i for i in(0,2,1,3) if W[i] is not None),None)
  if wi is not None:w=W[wi];r['wheel']=out((wh==wi+1)&vis,1700,'w',(w[0],w[1],w[2]))
  np.savez_compressed(S+f'out/{k}.npz',W=np.array([[0]*4 if w is None else list(w) for w in W]),wi=-1 if wi is None else wi,**{f'{a}_{j}':r[a][j] for a in r for j in range(4)});print('   out',{a:len(r[a][1]) for a in r},'bbox',[round(float(v),2) for v in np.ptp(r['body'][0],axis=0)],round(time.time()-t0,1),flush=True)
