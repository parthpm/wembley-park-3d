import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import bpy,numpy as np,math
from mathutils import Matrix,Vector,Quaternion
S=WORK+'';W='Male_Adult_17'
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.wm.fbx_import(filepath=S+f'ast/rb/{W}.fbx')
arm=next(o for o in bpy.data.objects if o.type=='ARMATURE');me=next(o for o in bpy.data.objects if o.type=='MESH');vl=bpy.context.view_layer
if arm.animation_data:arm.animation_data_clear()
B=arm.pose.bones;P=lambda n:'Bip01 '+n;hd=lambda n:arm.matrix_world@B[P(n)].head
vl.update();f=(hd('L Toe0')-hd('L Foot'));f.z=0;f.normalize();u=Vector((0,0,1));l=u.cross(f) # left
print('names',[b.name for b in B if 'Finger' in b.name][:8],'fwd',f,'scale',arm.scale)
org=Vector((0,0,0))
def W_(x,y,z):return org+f*x+u*y-l*z  # bike frame: x forward, y up, z right
def rot(n,q,piv=None):
  b=B[P(n)];M=arm.matrix_world@b.matrix;p=piv or M.translation;b.matrix=arm.matrix_world.inverted()@(Matrix.Translation(p)@q.to_matrix().to_4x4()@Matrix.Translation(-p)@M);vl.update()
def aim(n,ch,to):rot(n,(hd(ch)-hd(n)).rotation_difference(to-hd(n)))
def limb(a,b,c,tgt,pole):
  A=hd(a);L1=(hd(b)-A).length;L2=(hd(c)-hd(b)).length;d=tgt-A;D=min(d.length,(L1+L2)*.999);e=d.normalized();x=(L1*L1-L2*L2+D*D)/(2*D);h=math.sqrt(max(0,L1*L1-x*x));pp=(pole-e*pole.dot(e)).normalized();aim(a,b,A+e*x+pp*h);aim(b,c,A+e*D)
SAD=(-.30,1.00);BB=(.02,.30);CR=.165;GR=(.30,1.115,.285);NF=16;V=[]
base={b.name:b.matrix.copy() for b in B}
for k in range(NF):
  for b in B:b.matrix_basis=Matrix()
  vl.update();q=hd('Pelvis');M=arm.matrix_world@B[P('Pelvis')].matrix;B[P('Pelvis')].matrix=arm.matrix_world.inverted()@(Matrix.Translation(W_(SAD[0],SAD[1]+.075,0)-q)@M);vl.update()
  ph=2*math.pi*k/NF;sway=math.sin(ph)*.018
  rot('Pelvis',Quaternion(l,math.radians(9)));rot('Spine1',Quaternion(l,math.radians(9)));rot('Spine2',Quaternion(l,math.radians(7)));rot('Spine',Quaternion(f,sway));rot('Neck',Quaternion(l,math.radians(-12)));rot('Head',Quaternion(l,math.radians(-9)))
  for s,sg,o in(('L',-1,0),('R',1,math.pi)):
    a=ph+o;px,py=BB[0]+CR*math.cos(a),BB[1]-CR*math.sin(a) # clockwise seen from the right
    ank=W_(px-.075,py+.115,sg*.125);limb(s+' Thigh',s+' Calf',s+' Foot',ank,f*1.+u*.35-l*(sg*-.08))
    toe=W_(px+.07,py+.045-.03*math.sin(a),sg*.135);aim(s+' Foot',s+' Toe0',toe)
    wr=W_(GR[0]-.085,GR[1]+.045,sg*(GR[2]+.01));limb(s+' UpperArm',s+' Forearm',s+' Hand',wr,-u*.8-f*.25+(-l)*(sg*.75))
    kn=s+' Finger2' if P(s+' Finger2') in B else s+' Finger1';aim(s+' Hand',kn,W_(GR[0]+.02,GR[1]+.028,sg*GR[2]))
    for fi in('1','2','3','4'):
      for j,an in(('',48),('1',62),('2',48)):
        n=s+' Finger'+fi+j
        if P(n) in B:rot(n,Quaternion(l,math.radians(an)))
  dg=bpy.context.evaluated_depsgraph_get();ev=me.evaluated_get(dg);m=ev.to_mesh();c=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',c);MW=np.array(ev.matrix_world);c=c.reshape(-1,3)@MW[:3,:3].T+MW[:3,3]
  F=np.array(f);R=-np.array(l);V.append(np.stack([c@F,c[:,2],c@R],-1).astype(np.float32))
  if k==0:
    m.calc_loop_triangles();n=len(m.loop_triangles);t=np.empty(n*3,np.int32);tl=np.empty(n*3,np.int32);tm=np.empty(n,np.int32);m.loop_triangles.foreach_get('vertices',t);m.loop_triangles.foreach_get('loops',tl);m.loop_triangles.foreach_get('material_index',tm);uv=np.empty(len(m.loops)*2,np.float32);m.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2)[tl];mats=[x.name for x in me.data.materials]
  ev.to_mesh_clear()
V=np.array(V);np.savez_compressed(S+'bl/ppl/rider.npz',v=V,t=t,uv=uv,m=tm,mats=np.array(mats));print('RIDER',V.shape,V[0].min(0).round(2),V[0].max(0).round(2))
# preview
sc=bpy.context.scene;me.hide_render=True
from math import pi
for i,k in enumerate((0,4,8)):
  o=bpy.data.meshes.new('p');v=V[k];o.from_pydata([(a,-c,b) for a,b,c in v.tolist()],[],t.reshape(-1,3).tolist());q=bpy.data.objects.new('p',o);q.location=(i*1.6,0,0);sc.collection.objects.link(q)
  for pt,r in(((-.55,.33,0),.33),((.60,.33,0),.33)):
    bpy.ops.mesh.primitive_torus_add(location=(pt[0]+i*1.6,0,pt[1]),rotation=(pi/2,0,0),major_radius=r,minor_radius=.02)
  for sg in(-1,1):bpy.ops.mesh.primitive_cylinder_add(radius=.016,depth=.12,location=(GR[0]+i*1.6,-sg*GR[2],GR[1]),rotation=(pi/2,0,0))
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;cam.location=(1.6+2.2,-9,1.6);cam.rotation_euler=(Vector((1.6,0,.95))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=62;sun=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN'));sun.data.energy=3;sun.rotation_euler=(.7,.3,.4);sc.collection.objects.link(sun);w=bpy.data.worlds.new('w');sc.world=w;sc.render.engine='CYCLES';sc.cycles.samples=16;sc.render.resolution_x=1500;sc.render.resolution_y=700;sc.render.filepath=S+'out/rider.png';bpy.ops.render.render(write_still=True)
