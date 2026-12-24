# blender -b -P view.py -- <npz> <picture> <set of views>: grey, lit from the side, only to look at
import sys,math,numpy as np,bpy
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:];Z=np.load(A[0]);bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;P=Z['P'];T=Z['T']
me=bpy.data.meshes.new('s');me.from_pydata(np.stack([P[:,0],-P[:,2],P[:,1]],1),[],T);me.update();me.shade_smooth();o=bpy.data.objects.new('s',me);sc.collection.objects.link(o);o.color=(.42,.50,.46,1)
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;sc.render.engine='BLENDER_WORKBENCH';s=sc.display.shading;s.light='STUDIO';s.color_type='OBJECT';s.show_cavity=True;s.cavity_type='BOTH';s.show_shadows=True
W={'all':[(0,3.9,1.2,.93,27,0),(-28,3.9,1.2,.93,27,0),(90,3.9,1.2,.93,27,0),(150,3.9,1.2,.93,27,0)],'top':[(0,1.7,1.35,1.42,26,-.03),(-30,1.7,1.35,1.42,26,-.03),(55,1.7,1.35,1.42,26,-.03),(27,1.0,1.62,1.71,17,-.07)],'low':[(0,2.0,.7,.42,32,.05),(-30,2.0,.7,.42,32,.05),(90,2.0,.7,.42,32,.05),(60,1.2,.4,.20,26,.12)]}
sc.render.resolution_x=470;sc.render.resolution_y=880
for i,(a,d,h,t,f,x) in enumerate(W[A[2]]):
    a=math.radians(a);tg=Vector((x,-.12,t));co.location=tg+Vector((math.sin(a)*d,-math.cos(a)*d,(h-t)));co.rotation_euler=(tg-co.location).to_track_quat('-Z','Y').to_euler();c.angle=math.radians(f);sc.render.filepath=f'{A[1]}_{i}.png';bpy.ops.render.render(write_still=True)
