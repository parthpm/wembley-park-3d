import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import bpy,sys,time,numpy as np,glob,json
from mathutils import Matrix
S=WORK+''
R=S+'ast/rb/';who=sys.argv[sys.argv.index('--')+1:]
NF=24
def pelv(o):return np.array(o.matrix_world@o.pose.bones['Bip01 Pelvis'].head)
for w,an in [x.split(':') for x in who]:
  t=time.time();bpy.ops.wm.read_factory_settings(use_empty=True)
  bpy.ops.wm.fbx_import(filepath=R+w+'.fbx')
  arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0];me=[o for o in bpy.data.objects if o.type=='MESH'][0]
  old=set(bpy.data.objects);bpy.ops.wm.fbx_import(filepath=R+an+'.max.fbx')
  a2=[o for o in set(bpy.data.objects)-old if o.type=='ARMATURE'][0];act=a2.animation_data.action
  # same rig, different rest pose: drive every bone from the animated skeleton in world space
  if arm.animation_data:arm.animation_data.action=None
  for pb in arm.pose.bones:
    if pb.name not in a2.pose.bones:continue
    c=pb.constraints.new('COPY_ROTATION');c.target=a2;c.subtarget=pb.name;c.owner_space='WORLD';c.target_space='WORLD'
    if pb.name=='Bip01 Pelvis':
      c=pb.constraints.new('COPY_LOCATION');c.target=a2;c.subtarget=pb.name
  f0,f1=act.frame_range;sc=bpy.context.scene
  for lod,ratio in(('hi',1.0),('lo',.26),('xl',.24)):
    if lod!='hi':
      # decimate rest mesh, weights are kept
      bpy.context.view_layer.objects.active=me;m=me.modifiers.new('d','DECIMATE');m.ratio=ratio
      while me.modifiers.find('d')>0:bpy.ops.object.modifier_move_up(modifier='d')
      sc.frame_set(int(f0));bpy.ops.object.modifier_apply(modifier='d')
    V=[];pel=[]
    for k in range(NF):
      f=f0+(f1-f0)*k/NF;sc.frame_set(int(f),subframe=f%1);dg=bpy.context.evaluated_depsgraph_get();ev=me.evaluated_get(dg);m=ev.to_mesh()
      c=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',c);c=c.reshape(-1,3);M=np.array(ev.matrix_world);c=c@M[:3,:3].T+M[:3,3];V.append(c)
      if k==0:
        m.calc_loop_triangles();lt=len(m.loop_triangles);tv=np.empty(lt*3,np.int32);tl=np.empty(lt*3,np.int32);tm=np.empty(lt,np.int32)
        m.loop_triangles.foreach_get('vertices',tv);m.loop_triangles.foreach_get('loops',tl);m.loop_triangles.foreach_get('material_index',tm)
        uv=np.empty(len(m.loops)*2,np.float32);m.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2)[tl];mats=[x.name for x in me.data.materials]
      ev.to_mesh_clear();pel.append(pelv(a2))
    V=np.array(V);pel=np.array(pel);d=(pel[-1]-pel[0])[:2]*NF/(NF-1);stride=float(np.hypot(*d))
    for k in range(NF):V[k,:,:2]-=pel[0][:2]+d*k/NF
    if stride>.1: # face +X
      an0=-np.arctan2(d[1],d[0]);c,s=np.cos(an0),np.sin(an0);V[...,:2]=V[...,:2]@np.array([[c,s],[-s,c]])
    V[...,2]-=V[...,2].min()
    np.savez_compressed(S+f'bl/ppl/{w}_{lod}.npz',v=V,t=tv,uv=uv,m=tm,mats=np.array(mats),stride=stride,dur=(f1-f0)/30)
    print('OK',w,lod,V.shape,lt,'stride',round(stride,2),'dur',(f1-f0)/30,'h',round(float(V[0,:,2].max()),2),'xw',np.ptp(V[0],axis=0).round(2),round(time.time()-t,1))
