import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import bpy,numpy as np,math,sys,glob,os
from mathutils import Matrix,Vector,Quaternion
S=WORK+''
JOB=[('Female_Adult_02','pass'),('Male_Adult_10','pass'),('Female_Adult_12','phone'),('Male_Adult_17','pass'),('Female_Adult_14','pass'),('Male_Adult_20','phone'),('Male_Adult_07','drive'),('Female_Adult_09','drive')]
def setup(w):
  bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.wm.fbx_import(filepath=S+f'ppl2/fbx/{w}.fbx')
  arm=next(o for o in bpy.data.objects if o.type=='ARMATURE');me=next(o for o in bpy.data.objects if o.type=='MESH')
  if arm.animation_data:arm.animation_data_clear()
  for i,m in enumerate(me.data.materials):
    n=m.name.lower();k='opacity' if 'opac' in n else 'head' if 'head' in n else 'body';f=glob.glob(S+f'ppl2/tex/{w}__*_{k}_color.png');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial');b=nt.nodes.new('ShaderNodeBsdfPrincipled');b.inputs['Roughness'].default_value=.8;nt.links.new(b.outputs[0],o.inputs[0])
    if f:t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(f[0]);nt.links.new(t.outputs[0],b.inputs['Base Color']);(k=='opacity') and nt.links.new(t.outputs[1],b.inputs['Alpha'])
  return arm,me
class Rig:
  def __init__(s,arm):
    s.arm=arm;s.B=arm.pose.bones;s.vl=bpy.context.view_layer;s.vl.update();f=s.hd('L Toe0')-s.hd('L Foot');f.z=0;f.normalize();s.f=f;s.u=Vector((0,0,1));s.l=s.u.cross(f)
  def P(s,n):return 'Bip01 '+n
  def hd(s,n):return s.arm.matrix_world@s.B[s.P(n)].head
  def W(s,x,y,z):return s.f*x+s.u*y-s.l*z
  def rot(s,n,q):
    b=s.B[s.P(n)];M=s.arm.matrix_world@b.matrix;p=M.translation.copy();b.matrix=s.arm.matrix_world.inverted()@(Matrix.Translation(p)@q.to_matrix().to_4x4()@Matrix.Translation(-p)@M);s.vl.update()
  def aim(s,n,ch,to):s.rot(n,(s.hd(ch)-s.hd(n)).rotation_difference(to-s.hd(n)))
  def limb(s,a,b,c,t,pole):
    A=s.hd(a);L1=(s.hd(b)-A).length;L2=(s.hd(c)-s.hd(b)).length;d=t-A;D=min(d.length,(L1+L2)*.998);e=d.normalized();x=(L1*L1-L2*L2+D*D)/(2*D);h=math.sqrt(max(0,L1*L1-x*x));pp=(pole-e*pole.dot(e)).normalized();s.aim(a,b,A+e*x+pp*h);s.aim(b,c,A+e*D)
  def pose(s,hip,ank,hand,lean,head,grip,pole=None,kp=.35):
    q=s.hd('Pelvis');b=s.B[s.P('Pelvis')];M=s.arm.matrix_world@b.matrix;b.matrix=s.arm.matrix_world.inverted()@(Matrix.Translation(s.W(hip[0],hip[1],0)-q)@M);s.vl.update()
    s.rot('Pelvis',Quaternion(s.l,math.radians(lean)));s.rot('Spine1',Quaternion(s.l,math.radians(lean*.6)));s.rot('Head',Quaternion(s.l,math.radians(head)))
    for d,g in(('L',-1),('R',1)):
      s.limb(d+' Thigh',d+' Calf',d+' Foot',s.W(ank[0],ank[1],g*ank[2]),s.f*1+s.u*1.2-s.l*g*kp);s.aim(d+' Foot',d+' Toe0',s.W(ank[0]+.14,ank[1]-.05,g*(ank[2]+.02)))
      h=hand if len(hand)==3 else hand[0 if g<0 else 1];s.limb(d+' UpperArm',d+' Forearm',d+' Hand',s.W(h[0],h[1],g*h[2]),pole(g) if pole else -s.u*.9-s.f*.3-s.l*g*.55)
      kn=d+' Finger2' if s.P(d+' Finger2') in s.B else d+' Finger1';s.aim(d+' Hand',kn,s.W(h[0]+.09,h[1]+(-.01 if grip else .02),g*(h[2]-(0 if grip else .03))))
      if grip:
        for fi in'1234':
          for j,an in(('',45),('1',58),('2',45)):
            n=d+' Finger'+fi+j
            if s.P(n) in s.B:s.rot(n,Quaternion(s.l,math.radians(an)))
if __name__=='__main__':
  os.makedirs(S+'obj/v2/sp',exist_ok=True)
  for i,(w,k) in enumerate(JOB):
    arm,me=setup(w);r=Rig(arm)
    if k=='pass':r.pose((0,.50),(.40,.10,.11),(.30,.60,.09),-4,4,0)
    elif k=='phone':r.pose((0,.50),(.38,.10,.12),(.30,.80,.06),2,22,0)
    else:r.pose((0,.40),(.62,.16,.12),(.44,.80,.17),-9,5,1)
    sc=bpy.context.scene;c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(c);sc.camera=c;c.data.type='ORTHO';c.data.ortho_scale=1.44
    wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);wd.node_tree.nodes['Background'].inputs[1].default_value=.75
    L=bpy.data.objects.new('s',bpy.data.lights.new('s','AREA'));L.data.energy=60;L.data.size=3;L.location=r.W(.6,3,0);L.rotation_euler=(0,0,0);sc.collection.objects.link(L)
    p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='METAL';p.get_devices();sc.render.engine='CYCLES';sc.cycles.device='GPU';sc.cycles.samples=32;sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.render.resolution_x=176;sc.render.resolution_y=256;sc.render.image_settings.color_mode='RGBA'
    for a in range(8):
      th=a*math.pi/4;d=r.f*math.cos(th)-r.l*math.sin(th) # view a: looked at from this side, turning from the front towards the person's right
      t=r.W(.12,.72,0);c.location=t+d*6;c.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();sc.render.filepath=S+f'obj/v2/sp/{i}_{a}.png';bpy.ops.render.render(write_still=True)
