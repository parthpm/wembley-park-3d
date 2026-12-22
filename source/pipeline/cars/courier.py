# The moped courier: a Microsoft Rocketbox avatar (MIT licence) posed on the scooter, with a closed helmet. Writes out2/courier.npz
import bpy,sys,os,numpy as np,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sit import *
from mathutils.bvhtree import BVHTree
arm,me=setup('Male_Adult_09');r=Rig(arm)
r.pose((-.24,.88),(.20,.27,.13),(.255,1.125,.30),4,6,1,pole=lambda g:-r.u*.8-r.f*.35-r.l*g*.8,kp=.30)
hc=r.hd('Head');F=np.array(r.f);R=-np.array(r.l);h=np.array([np.array(hc)@F,hc.z,np.array(hc)@R])
md=me.modifiers.new('d','DECIMATE');n0=sum(len(p.vertices)-2 for p in me.data.polygons);md.ratio=min(1,5200/n0)
ev=me.evaluated_get(bpy.context.evaluated_depsgraph_get());m=ev.to_mesh();m.calc_loop_triangles();n=len(m.loop_triangles);W=np.array(ev.matrix_world)
v=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',v);v=v.reshape(-1,3)@W[:3,:3].T+W[:3,3];v=np.stack([v@F,-(v@R),v[:,2]],-1)
t=np.empty(n*3,np.int32);l=np.empty(n*3,np.int32);k=np.empty(n,np.int32);m.loop_triangles.foreach_get('vertices',t);m.loop_triangles.foreach_get('loops',l);m.loop_triangles.foreach_get('material_index',k)
uv=np.empty(len(m.loops)*2,np.float32);m.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2)[l].reshape(-1,3,2)
nn=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('normal',nn);nn=nn.reshape(-1,3)@np.linalg.inv(W[:3,:3]);nn/=np.linalg.norm(nn,axis=1,keepdims=True);nn=np.stack([nn@F,-(nn@R),nn[:,2]],-1)
P=v[t].reshape(-1,3,3);N=nn[t].reshape(-1,3,3);C=np.zeros((n,3,3))
for i,mt in enumerate(me.data.materials):
  s=k==i;im=next((x.image for x in mt.node_tree.nodes if x.type=='TEX_IMAGE'),None)
  if im is None or not s.any():continue
  w,hh=im.size;a=np.empty(w*hh*4,np.float32);im.pixels.foreach_get(a);a=a.reshape(hh,w,4)[...,:3];q=8;a=a[:hh//q*q,:w//q*q].reshape(hh//q,q,w//q,q,3).mean((1,3));u=uv[s]%1;C[s]=a[np.minimum((u[...,1]*len(a)).astype(int),len(a)-1),np.minimum((u[...,0]*a.shape[1]).astype(int),a.shape[1]-1)]**2.2
hx,hy,hz=h[0]+.045,0,h[1]+.085
keep=~((P[...,2].mean(1)>h[1]+.02)&(np.hypot(P[...,0].mean(1)-hx,P[...,1].mean(1))<.17));P,N,C=P[keep],N[keep],C[keep];K=np.zeros(len(P))
# helmet: a shell with a chin bar and a dark visor let into it
HP,HN,HC=[],[],[];nu,nv=26,18
def pt(i,j):
  a=2*math.pi*i/nu;b=math.pi*(j/nv)*.86;d=np.array([math.sin(b)*math.cos(a),math.sin(b)*math.sin(a),math.cos(b)]);f=max(0,d[0]);p=d*[.150+.022*f*max(0,-d[2]+.35),.124,.146];return p+[hx,0,hz],d/np.array([.15,.124,.146])/np.linalg.norm(d/np.array([.15,.124,.146]))
for i in range(nu):
  for j in range(nv):
    q=[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)];d=np.mean([x[1] for x in q],0);vis=d[0]>.42 and -.36<d[2]<.42;c=(.012,.013,.016) if vis else (.04,.04,.045)
    for tr in((0,1,2),(0,2,3)):HP.append([q[z][0] for z in tr]);HN.append([q[z][1] for z in tr]);HC.append([c]*3)
P=np.concatenate([P,HP]);N=np.concatenate([N,HN]);C=np.concatenate([C,HC]);K=np.r_[K,np.full(len(HP),7)]
np.savez_compressed(S+'obj/out2/courier.npz',P=P,N=N,C=C,K=K);print('COURIER',len(P),h)
