# keyframe.py <first part.mp4, or a whole film> <tail.mp4> <first frame of the tail> <out.mp4>
# Puts the tail behind the first part, so that the film has a second whole picture there: the page jumps to it in an instant when the town is ready early
# (page.html, land()). Both parts must have the very same decoder settings, and no picture before the cut may need one after it: a first part encoded by itself never does, one cut out of a whole film does here and there.
import struct,sys
def boxes(d,a,z):
    while a<z-7:
        n,t=struct.unpack('>I4s',d[a:a+8]);h=8
        if n==1:n=struct.unpack('>Q',d[a+8:a+16])[0];h=16
        if n==0:n=z-a
        yield t.decode('latin1'),a,a+h,a+n;a+=n
def find(d,path,a=0,z=None):
    for t,s,x,y in boxes(d,a,len(d)if z is None else z):
        if t==path[0]:return(s,x,y)if len(path)==1 else find(d,path[1:],x,y)
u32=lambda d,x,n:struct.unpack('>%dI'%n,d[x:x+4*n])
S=['moov','trak','mdia','minf','stbl']
def read(f):
    d=open(f,'rb').read();st=lambda k:find(d,S+[k]);x=st('stsz')[1];n=u32(d,x+8,1)[0];assert u32(d,x+4,1)[0]==0;sz=u32(d,x+12,n)
    x=st('stsc')[1];sc=[u32(d,x+8+12*i,3)for i in range(u32(d,x+4,1)[0])];x=st('stco')[1];co=u32(d,x+8,u32(d,x+4,1)[0]);off=[]
    for k,o in enumerate(co):
        for _ in range([q[1]for q in sc if q[0]<=k+1][-1]):off.append(o);o+=sz[len(off)-1]
    assert len(off)==n;x=st('stts')[1];assert u32(d,x+4,2)==(1,n);dt=u32(d,x+12,1)[0];x=st('ctts')[1];ct=[]
    for i in range(u32(d,x+4,1)[0]):ct+=[struct.unpack('>i',d[x+12+8*i:x+16+8*i])[0]]*u32(d,x+8+8*i,1)[0]
    a,_,z=st('stsd');return d,n,sz,off,dt,ct,d[a:z],[d[o:o+s]for o,s in zip(off,sz)]
if __name__=='__main__':
    A,B,N,out=read(sys.argv[1]),read(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
    d,dt=A[0],A[4];assert A[6]==B[6],'other decoder settings';assert dt==B[4]
    pts=[i*dt+c for i,c in enumerate(A[5])];lo=min(pts);assert max(pts[:N])==lo+(N-1)*dt,'pictures cross the cut here';assert min(i*dt+c for i,c in enumerate(B[5]))==lo and A[1]>=N
    data=A[7][:N]+B[7];ct=A[5][:N]+B[5];n=len(data);full=lambda k,b:struct.pack('>I4s',8+len(b),k.encode())+b
    run=[]
    for c in ct:
        if run and run[-1][1]==c:run[-1][0]+=1
        else:run.append([1,c])
    # the lengths in the head: of the film as it is now
    def longer(k,path):
        s,x,y=find(d,path);b=bytearray(d[x:y]);w=b[0]==1;o={'mvhd':(24,16),'mdhd':(24,16),'tkhd':(28,20)}[k][0 if w else 1];f='>Q' if w else '>I';struct.pack_into(f,b,o,round(struct.unpack_from(f,b,o)[0]*n/A[1]));return full(k,bytes(b))
    def edit():
        s,x,y=find(d,['moov','trak','edts','elst']);b=bytearray(d[x:y]);assert u32(d,x+4,1)[0]==1;f='>Q' if b[0]==1 else '>I';struct.pack_into(f,b,8,round(struct.unpack_from(f,b,8)[0]*n/A[1]));return full('edts',full('elst',bytes(b)))
    v=d[find(d,S+['ctts'])[1]:][:4];new=lambda at:{'mvhd':longer('mvhd',['moov','mvhd']),'tkhd':longer('tkhd',['moov','trak','tkhd']),'mdhd':longer('mdhd',['moov','trak','mdia','mdhd']),**({'edts':edit()} if find(d,['moov','trak','edts','elst']) else {}),'stts':full('stts',struct.pack('>4I',0,1,n,dt)),'ctts':full('ctts',v+struct.pack('>I',len(run))+b''.join(struct.pack('>Ii',*r)for r in run)),'stss':full('stss',struct.pack('>4I',0,2,1,N+1)),'stsz':full('stsz',struct.pack('>3I',0,0,n)+struct.pack('>%dI'%n,*map(len,data))),
     'stsc':full('stsc',struct.pack('>5I',0,1,1,n,1)),'stco':full('stco',struct.pack('>3I',0,1,at)),'sdtp':b''}
    def build(a,z,T,deep):
        o=b''
        for t,s,x,y in boxes(d,a,z):
            if t in T:o+=T[t]
            elif t in S:o+=full(t,build(x,y,T,1))
            elif t=='mdat':continue
            else:o+=d[s:y]
        return o
    order=[t for t,*_ in boxes(d,0,len(d))];assert order.index('moov')<order.index('mdat')
    head=build(0,len(d),new(0),0);at=len(head)+8;head=build(0,len(d),new(at),0);body=b''.join(data);assert len(head)+8==at
    open(out,'wb').write(head+struct.pack('>I4s',8+len(body),b'mdat')+body);print(out,n,'pictures, whole ones at 0 and',N/60,len(head)+8+len(body),'bytes, was',len(d))
