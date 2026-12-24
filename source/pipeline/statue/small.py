# the two small things of the plinth, each once: a man of the relief (front half, flattened) and a cap.  blender -b -P sculpt.py -- <work> .02 small
_F=F
def grid_of(lo,hi,vx):
    global LO,HI,VX,N,F,AX
    LO=np.array(lo);HI=np.array(hi);VX=vx;N=np.ceil((HI-LO)/VX).astype(int)+1;F=np.full(N,.08,np.float32);AX=[LO[i]+VX*np.arange(N[i]) for i in range(3)]
W4=np.array(B['W']).reshape(-1,4)/255.;B4=np.array(B['B']).reshape(-1,4)
def skin(R):# joint -> (matrix, pivot), children follow
    PAR=[-1,0,1,2,3,4,4,6,7,8,4,10,11,12,0,14,15,16,0,18,19,20];M=[None]*22
    for b in range(22):
        m,o=(np.eye(3),BH[b]) if PAR[b]<0 else (M[PAR[b]][0],M[PAR[b]][0]@BH[b]+M[PAR[b]][1]);
        q=R.get(b,np.eye(3));A_=m@q;M[b]=(A_,o-A_@BH[b])
    o=0
    for k in range(4):o=o+W4[:,k:k+1]*(np.einsum('nij,nj->ni',np.stack([M[b][0] for b in B4[:,k]]),BP)+np.stack([M[b][1] for b in B4[:,k]]))
    return o
def out(name,cut):
    exec(open(__file__.replace('sculpt.py','skin.py')).read().replace("'/high.npz'","'/%s.npz'"%name),globals())
grid_of((-.42,-.02,-.20),(.42,1.90,.30),.008)
P_all=skin({7:rot('z',-37)@rot('y',8),11:rot('z',37)@rot('y',-8),8:rot('z',-8)@rot('x',-10),12:rot('z',8)@rot('x',-8),14:rot('x',-7)@rot('z',3),15:rot('x',9),18:rot('x',3)@rot('z',-3),19:rot('x',3),5:rot('y',9)})
bm_=bmesh.new();me=bpy.data.meshes.new('m');me.from_pydata([tuple(v) for v in P_all],[],[tuple(t) for t in BI]);o_=bpy.data.objects.new('m',me);bpy.context.scene.collection.objects.link(o_);md=o_.modifiers.new('r','REMESH');md.mode='VOXEL';md.voxel_size=.012;ev=o_.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();ev.calc_loop_triangles()
V=np.array([v.co[:] for v in ev.vertices]);I=np.array([t.vertices[:] for t in ev.loop_triangles]);print('man',V.min(0),V.max(0))
stamp(V,I,0,grow=.006);ell((0,1.735,-.005),(.092,.095,.115),.01);F[:]=np.maximum(F,-(np.stack(np.meshgrid(*AX,indexing='ij'),-1)[...,2]+.10)).astype(np.float32);out('man',None)
grid_of((-.30,-.40,-.03),(.30,.28,.20),.005);s,g=box(LO,HI);x,y,z=g[...,0],g[...,1],g[...,2]
a=np.arctan2(x,y);rr=np.hypot(x,y);R0=.235-.012*np.cos(2*a);d=(((rr/R0)**3+(np.maximum(z,0)/.150)**2)**.45-1)*.150
for k in range(6):
    t=k*np.pi/3+.52;c=np.abs(x*math.cos(t)-y*math.sin(t));f=(x*math.sin(t)+y*math.cos(t))>0;d-=np.where(f,.011*np.exp(-(c/.008)**2),0)*sst(.02,.06,rr)
    t+=np.pi/6;c=np.abs(x*math.cos(t)-y*math.sin(t));f=(x*math.sin(t)+y*math.cos(t))>0;d+=np.where(f,.016*np.exp(-(c/.030)**2),0)*sst(.03,.09,rr)*(1-sst(.12,.2,rr))
F[s]=np.minimum(F[s],d.astype(np.float32));ell((0,0,.150),(.038,.038,.022),.004);capsule([(.02,-.01,.158),(.045,-.05,.150),(.06,-.12,.125),(.075,-.17,.10)],.020,.008)
pk=np.maximum(np.maximum((np.sqrt((x/.225)**2+((y+.15)/.255)**2)-1)*.22,z-(.030+.05*(y+.30))),0*z-9);F[s]=smin(F[s],pk.astype(np.float32),.006);F[:]=np.maximum(F,-(z+.004)).astype(np.float32);out('cap',None)
