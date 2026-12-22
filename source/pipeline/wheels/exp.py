# openly licensed street models -> clean triangles in our frame (x ahead, y left, z up, metres). Writes dl/npz/<name>.npz with a near and a far version
import bpy,sys,math,numpy as np,mathutils
D=sys.argv[sys.argv.index('--')+1];ks=sys.argv[sys.argv.index('--')+2:]
# rot = degrees about up so the front points along +x; size = (axis, metres); near, far = triangles; pick = objects to keep
C=dict(wheelie=dict(rot=0,size=(2,1.07),near=3000,far=260),euro=dict(rot=0,size=(2,1.36),near=2720,far=330),skip=dict(rot=0,size=(0,3.7),near=1900,far=260),ebike=dict(rot=0,size=(0,1.82),near=9500,far=900),digger=dict(rot=0,size=(0,8.6),near=9000,far=900),derbi=dict(rot=0,size=(0,1.72),near=5200,far=500))
import json,os
if os.path.exists(D+'over.json'):
  for k,v in json.load(open(D+'over.json')).items():C[k].update(v)
os.makedirs(D+'npz',exist_ok=True)
for k in ks:
  c=C[k];bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=D+f'glb/{k}.glb');sc=bpy.context.scene
  for a in list(bpy.data.actions):bpy.data.actions.remove(a)
  ms=[o for o in sc.objects if o.type=='MESH'];bpy.context.view_layer.update();mats=[];out={}
  bm=[]
  for o in ms:
    names=[s.material.name if s.material else 'none' for s in o.material_slots] or ['none']
    if any('gwg_ebike' in n for n in names):continue
    me=o.data.copy();me.transform(o.matrix_world)
    if o.matrix_world.determinant()<0:me.flip_normals()
    for n in names:
      if n not in mats:mats.append(n)
    ix=[mats.index(n) for n in names];mi=np.empty(len(me.polygons),np.int32);me.polygons.foreach_get('material_index',mi);mi=np.array(ix)[np.clip(mi,0,len(ix)-1)]
    q=bpy.data.objects.new('q',me);sc.collection.objects.link(q);bm.append((q,mi))
  for o in ms:bpy.data.objects.remove(o)
  tot=sum(len(q.data.polygons) for q,_ in bm)
  R=mathutils.Matrix.Rotation(math.radians(c['rot']),4,'Z')
  for lv,want in(('near',c['near']),('far',c['far'])):
    P=[];N=[];M=[];U=[]
    for q,mi in bm:
      if lv=='far' and max(q.dimensions)*c.get('k',1)<c.get('drop',0):continue # small fittings are not seen from afar
      me=q.data.copy();me.materials.clear();
      for m in range(len(mats)):me.materials.append(bpy.data.materials.get('m%d'%m) or bpy.data.materials.new('m%d'%m))
      me.polygons.foreach_set('material_index',mi.astype(np.int32));o=bpy.data.objects.new('t',me);sc.collection.objects.link(o)
      w=o.modifiers.new('w','WELD');w.merge_threshold=1e-5*max(o.dimensions) if max(o.dimensions)>0 else 1e-6
      t=o.modifiers.new('t','TRIANGULATE');d=o.modifiers.new('d','DECIMATE');d.ratio=min(1,want/tot)
      e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());m=e.to_mesh();m.calc_loop_triangles();n=len(m.loop_triangles)
      if n:
        v=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',v);v=v.reshape(-1,3);a=np.empty(n*3,np.int32);l=np.empty(n*3,np.int32);b=np.empty(n,np.int32);m.loop_triangles.foreach_get('vertices',a);m.loop_triangles.foreach_get('loops',l);m.loop_triangles.foreach_get('material_index',b)
        P.append(v[a].reshape(-1,3,3));M.append(b)
        if m.uv_layers:u=np.empty(len(m.loops)*2,np.float32);m.uv_layers[0].data.foreach_get('uv',u);U.append(u.reshape(-1,2)[l].reshape(-1,3,2))
        else:U.append(np.zeros((n,3,2),np.float32))
      e.to_mesh_clear();bpy.data.objects.remove(o);bpy.data.meshes.remove(me)
    P=np.concatenate(P).astype(float);M=np.concatenate(M);U=np.concatenate(U);r=np.array(R)[:3,:3];P=P@r.T
    if lv=='near':
      lo,hi=P.reshape(-1,3).min(0),P.reshape(-1,3).max(0);ax,s=c['size'];sf=s/(hi-lo)[ax];of=np.array([(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]])
    P=(P-of)*sf;ar=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1);ok=ar>1e-9;out.update({lv+'_P':P[ok],lv+'_M':M[ok],lv+'_U':U[ok]});print('OUT',k,lv,ok.sum(),P.reshape(-1,3).min(0).round(2),P.reshape(-1,3).max(0).round(2))
  out['mats']=np.array(mats)
  for i,im in enumerate([i for i in bpy.data.images if i.size[0]][:1]):im.filepath_raw=D+f'npz/{k}.png';im.file_format='PNG';im.save()
  np.savez(D+f'npz/{k}.npz',**out)
