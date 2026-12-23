import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import bpy,sys,time,numpy as np
S=WORK+''
R=S+'ast/rb/'
for x in sys.argv[sys.argv.index('--')+1:]:
  w,talk,idle=x.split(':');t0=time.time();out={}
  for tag,an,N,secs in(('talk',talk,16,3.4),('idle',idle,12,6.)):
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.wm.fbx_import(filepath=R+w+'.fbx')
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0];me=[o for o in bpy.data.objects if o.type=='MESH'][0]
    old=set(bpy.data.objects);bpy.ops.wm.fbx_import(filepath=R+an+'.max.fbx');a2=[o for o in set(bpy.data.objects)-old if o.type=='ARMATURE'][0];act=a2.animation_data.action
    if arm.animation_data:arm.animation_data.action=None
    for pb in arm.pose.bones:
      if pb.name not in a2.pose.bones:continue
      c=pb.constraints.new('COPY_ROTATION');c.target=a2;c.subtarget=pb.name;c.owner_space='WORLD';c.target_space='WORLD'
      if pb.name=='Bip01 Pelvis':c=pb.constraints.new('COPY_LOCATION');c.target=a2;c.subtarget=pb.name
    f0,f1=act.frame_range;sc=bpy.context.scene;bpy.context.view_layer.objects.active=me;m=me.modifiers.new('d','DECIMATE');m.ratio=.26
    while me.modifiers.find('d')>0:bpy.ops.object.modifier_move_up(modifier='d')
    sc.frame_set(int(f0));bpy.ops.object.modifier_apply(modifier='d')
    def grab(f):
      f=max(f0,min(f1,f));sc.frame_set(int(f),subframe=f%1);ev=me.evaluated_get(bpy.context.evaluated_depsgraph_get());q=ev.to_mesh();c=np.empty(len(q.vertices)*3,np.float32);q.vertices.foreach_get('co',c);c=c.reshape(-1,3);M=np.array(ev.matrix_world);ev.to_mesh_clear();return c@M[:3,:3].T+M[:3,3]
    dur=min(secs,(f1-f0)/30*.7);dt=dur*30/N;s=f0+(f1-f0-dur*30)*.6;s=max(s,f0+4*dt);V=[grab(s+k*dt) for k in range(N)]
    for k in range(N-4,N):g=(k-(N-4)+1)/5;V[k]=V[k]*(1-g)+grab(s+(k-N)*dt)*g
    V=np.array(V);b=a2.matrix_world@a2.pose.bones['Bip01 Pelvis'].head;V[...,0]-=b.x;V[...,1]-=b.y
    # which way are the toes pointing
    lt=[a2.matrix_world@a2.pose.bones[n].head for n in('Bip01 L Toe0','Bip01 R Toe0')];lf=[a2.matrix_world@a2.pose.bones[n].head for n in('Bip01 L Foot','Bip01 R Foot')];d=(lt[0]+lt[1]-lf[0]-lf[1]);a=-np.arctan2(d.y,d.x);c,q=np.cos(a),np.sin(a);V[...,:2]=V[...,:2]@np.array([[c,q],[-q,c]]);V[...,2]-=V[...,2].min()
    out[tag]=V;out[tag+'_dur']=dur
  np.savez_compressed(S+f'bl/ppl/{w}_still.npz',**out);z=np.load(S+f'bl/ppl/{w}_lo.npz');print('OK',w,out['talk'].shape,z['v'].shape,'same topology',out['talk'].shape[1]==z['v'].shape[1],'dur',out['talk_dur'],out['idle_dur'],'h',out['idle'][0,:,2].max().round(2),'move',np.abs(np.diff(out['talk'],axis=0)).max().round(2),round(time.time()-t0,1),flush=True)
