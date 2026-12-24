# the skin of the volume, and how hollow (low) or worn (high) each place is: how much bronze there is around it, near by and further off
grid=vdb.FloatGrid();grid.background=.08;grid.copyFromArray(np.clip(F,-.08,.08),tolerance=0);P,T,Q=grid.convertToPolygons(isovalue=0.,adaptivity=0.)
Q=np.array(Q);T=np.array(T).reshape(-1,3);tri=np.concatenate([T,Q[:,[0,1,2]],Q[:,[0,2,3]]]).astype(np.int32)[:,::-1];O=(F<0).astype(np.float32)
def smp(G,p):
    i=np.clip(np.floor(p).astype(int),0,N-2);f=p-i;o=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):o=o+G[i[:,0]+a,i[:,1]+b,i[:,2]+c]*np.abs(1-a-f[:,0])*np.abs(1-b-f[:,1])*np.abs(1-c-f[:,2])
    return o
hol=[smp(blur(blur(O,max(1,int(r/VX))),max(1,int(r/VX))),P) for r in(.010,.045)]
# only the largest skin: nothing loose, nothing shut in
par=np.arange(len(P))
import collections
def comp():
    e=np.vstack([tri[:,[0,1]],tri[:,[1,2]]]);l=np.arange(len(P))
    while True:
        m=np.minimum(l[e[:,0]],l[e[:,1]]);n=l.copy();np.minimum.at(n,e[:,0],m);np.minimum.at(n,e[:,1],m);n=n[n]
        if (n==l).all():return l
        l=n
l=comp();c=collections.Counter(l[tri[:,0]].tolist()).most_common(6);print('skins',c);ok=l[tri[:,0]]==c[0][0];tri=tri[ok]
np.savez(WORK+'/high.npz',P=(P*VX+LO).astype(np.float32),T=tri,h1=hol[0],h2=hol[1]);print('points',len(P),'triangles',len(tri),round(time.time()-T0,1),'s')
