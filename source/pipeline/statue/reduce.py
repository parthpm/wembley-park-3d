# blender -b -P reduce.py -- <work folder> <in.npz> <out name> <triangles> [plain]: fewer triangles, most of them left where one looks (face, hands, boots, hems), the light of the fine skin kept in the normals
import sys,json,numpy as np,bpy,bmesh
from mathutils.bvhtree import BVHTree
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:];W=A[0];Z=np.load(W+'/'+A[1]);P=Z['P'].astype(float);T=Z['T'];n=int(A[3]);plain=len(A)>4
u,i=np.unique(T,return_inverse=True);P=P[u];T=i.reshape(-1,3);h1=Z['h1'][u];h2=Z['h2'][u]
if (P[T[:,0]]*np.cross(P[T[:,1]],P[T[:,2]])).sum()<0:T=T[:,::-1]# outside out
fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);N=np.zeros_like(P)
for k in range(3):np.add.at(N,T[:,k],fn)
N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12
bpy.ops.wm.read_factory_settings(use_empty=True);me=bpy.data.meshes.new('s');me.from_pydata(P.tolist(),[],T.tolist());o=bpy.data.objects.new('s',me);bpy.context.scene.collection.objects.link(o)
m=o.modifiers.new('d','DECIMATE');m.ratio=n/len(T);m.use_collapse_triangulate=True
if not plain or A[4][0]=='f':
    x,y,z=P.T;w=np.full(len(P),.10);w[np.abs(h1-.5)>.03]=.25
    d=lambda c,r:np.linalg.norm((P-np.array(c))/np.array(r),axis=1)<1
    w[d((-.075,1.72,.11),(.14,.17,.16))]=.50;w[d((-.03,1.70,.20),(.075,.12,.085))]=.72;w[d((-.13,1.28,.32),(.10,.05,.07))]=.6;w[d((.06,1.32,.27),(.10,.07,.06))]=.6
    w[(y<.13)&(z<.26)]=.42;w[(y>.19)&(y<.37)&(z>.26)]=.42;w[(np.linalg.norm(P-np.array([.148,.115,.42]),axis=1)<.121)]=.16
    g=o.vertex_groups.new(name='w')
    for k,v in enumerate(w):g.add([k],float(v),'REPLACE')
    m.vertex_group='w';m.invert_vertex_group=True;m.vertex_group_factor=float(A[4][1:]) if plain else 1.
ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();ev.calc_loop_triangles();Q=np.array([v.co[:] for v in ev.vertices]);F=np.array([t.vertices[:] for t in ev.loop_triangles])
tree=BVHTree.FromPolygons([Vector(p) for p in P],T.tolist());QN=np.zeros_like(Q);c=np.zeros(len(Q));gn=np.zeros_like(Q);fq=np.cross(Q[F[:,1]]-Q[F[:,0]],Q[F[:,2]]-Q[F[:,0]])
for k in range(3):np.add.at(gn,F[:,k],fq)
gn/=np.linalg.norm(gn,axis=1,keepdims=True)+1e-12
for k,q in enumerate(Q):
    p,_,f,_=tree.find_nearest(Vector(q));t=T[f];a,b,d=P[t];v=np.linalg.lstsq(np.array([b-a,d-a]).T,np.array(p)-a,rcond=None)[0];w=np.clip([1-v[0]-v[1],v[0],v[1]],0,1);w/=w.sum()
    s=(N[t]*w[:,None]).sum(0);s/=np.linalg.norm(s)+1e-9;s=s if s@gn[k]>.25 else gn[k];QN[k]=s;c[k]=.5-1.5*((h1[t]*w).sum()-.5)-.8*((h2[t]*w).sum()-.5)
e={}
for f in F:
    for a,b in((0,1),(1,2),(2,0)):q=tuple(sorted((f[a],f[b])));e[q]=e.get(q,0)+1
print(A[2],'volume',round(float((Q[F[:,0]]*np.cross(Q[F[:,1]],Q[F[:,2]])).sum()/6),4),'points',len(Q),'triangles',len(F),'open edges',sum(v==1 for v in e.values()),'crowded edges',sum(v>2 for v in e.values()),'shade',np.round(np.percentile(c,[2,25,50,75,98]),2))
np.savez(W+'/'+A[2]+'.npz',P=Q.astype(np.float32),T=F,N=QN,c=c,h1=c,h2=c)
