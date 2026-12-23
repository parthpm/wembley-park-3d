import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import bpy,math,mathutils,sys,time,random
S=WORK+''
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
bpy.ops.import_scene.gltf(filepath=S+'ast/tree/tree_small_02/tree_small_02.gltf')
p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='METAL';p.get_devices()
sc.render.engine='CYCLES';sc.cycles.device='GPU';sc.cycles.samples=32;sc.cycles.use_denoising=False;sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.cycles.transparent_max_bounces=32
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.type='ORTHO'
M={}
for m in bpy.data.materials:
  if not m.use_nodes:continue
  nt=m.node_tree;b=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'),None);out=next((n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'),None)
  if not b:continue
  em=nt.nodes.new('ShaderNodeEmission');tr=nt.nodes.new('ShaderNodeBsdfTransparent');mx=nt.nodes.new('ShaderNodeMixShader')
  c=b.inputs['Base Color'];a=b.inputs['Alpha']
  if a.is_linked:nt.links.new(a.links[0].from_socket,mx.inputs[0])
  else:mx.inputs[0].default_value=1
  nt.links.new(tr.outputs[0],mx.inputs[1]);nt.links.new(em.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],out.inputs[0])
  geo=nt.nodes.new('ShaderNodeNewGeometry');vt=nt.nodes.new('ShaderNodeVectorTransform');vt.vector_type='NORMAL';vt.convert_from='WORLD';vt.convert_to='CAMERA';ma=nt.nodes.new('ShaderNodeVectorMath');ma.operation='MULTIPLY_ADD';ma.inputs[1].default_value=(.5,.5,-.5);ma.inputs[2].default_value=(.5,.5,.5)
  nt.links.new(geo.outputs['Normal'],vt.inputs[0]);nt.links.new(vt.outputs[0],ma.inputs[0]);M[m]=(nt,em,c.links[0].from_socket if c.is_linked else None,ma.outputs[0])
def mode(k):
  sc.view_settings.view_transform='Raw' if k else 'Standard'
  for nt,em,c,n in M.values():
    s=n if k else c
    if s:nt.links.new(s,em.inputs[0])
def shot(f,az,cx,cz,sz,rx,ry,cy=0,clip=None):
  d=mathutils.Vector((math.sin(az),-math.cos(az),0));r=mathutils.Vector((math.cos(az),math.sin(az),0));cam.location=d*20+r*cx+mathutils.Vector((0,0,cz));cam.rotation_euler=(math.pi/2,0,az);cam.data.ortho_scale=sz;cam.data.clip_start=.1;cam.data.clip_end=100
  if clip:cam.data.clip_start,cam.data.clip_end=clip
  sc.render.resolution_x=rx;sc.render.resolution_y=ry
  for k in(0,1):mode(k);sc.render.filepath=S+f'pack/{f}_{"n" if k else "c"}.png';bpy.ops.render.render(write_still=True)
t=time.time()
for i in range(4):shot(f'tree{i}',i*math.pi/2+.3,0,2.35,4.9,512,512)
shot('card0',.4,.55,3.35,1.25,512,512,clip=(18.2,20));shot('card1',2.2,-.3,3.6,1.25,512,512,clip=(18.2,20));print('CARDS',round(time.time()-t,1))
