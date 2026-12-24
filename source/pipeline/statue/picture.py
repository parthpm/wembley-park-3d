# python3 -I picture.py <work> : near_b, mid_b, manl_b, capl_b -> near.webp, mid.webp, relief.webp (the man at the left, the cap at the right). The bronze as it stands there now: brown in the hollows, weathered grey-green, paler where rain and hands have worn it
import sys,numpy as np
from PIL import Image
W=sys.argv[1];lin=lambda h:np.array([(lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5)]);sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
D,B,G,O,T=[lin(h) for h in('#1c1916','#4a4a42','#838f8c','#ccd5d2','#6a8f89')]# the same five stand in STATUE.tone, 12b_street_kit.js
def tone(v,n):
    v=v[...,None];n=n[...,None];c=D+(B-D)*np.clip(v/.36,0,1);c=c+(G-c)*sst(.30,.56,v);c=c+(O-c)*sst(.60,1.02,v)*.85;return c+(np.where(n>0,T,B)-c)*np.clip(np.abs(n)*.30,0,.34)
def lumps(p,s,seed):
    r=np.random.default_rng(seed);o=0
    for _ in range(10):k=r.normal(size=3);k=k/np.linalg.norm(k)*6.28/s*r.uniform(.6,1.5);o=o+np.sin(p@k+r.uniform(0,6.28))
    return o/3.2
for f,q in(('near',72),('mid',72),('manl',80),('capl',80)):
    Z=np.load(f'{W}/{f}_b.npz');p,g=Z['pos'],Z['got'];n=lumps(p,.16,1)+.7*lumps(p,.045,2);fine=lumps(p*np.array([1,.45,1]),.014,3)
    v=.5+(Z['v']-.5)*1.4+.03
    if f in('near','mid'):# the face: its hollows are eyes and mouth, not dirt
        k=np.exp(-((((p-np.array([-.035,1.675,.185]))/np.array([.075,.07,.085]))**2).sum(-1))**2);v=v+(np.maximum(v,.5+(v-.5)*.35)-v)*k
    c=tone(v+.05*fine,n)*np.clip(1+1.7*Z['dy'],.18,2.2)[...,None]
    for _ in range(8):# past the edges of every piece, so that no seam shows
        s=np.zeros_like(c);k=np.zeros(g.shape)
        for a,b in((0,1),(0,-1),(1,0),(-1,0)):m=np.roll(g,(a,b),(0,1));s+=np.roll(c*g[...,None],(a,b),(0,1));k+=m
        new=~g&(k>0);c[new]=s[new]/k[new][:,None];g=g|new
    c[~g]=G;c=np.clip(c,0,1);i=np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055);im=Image.fromarray((i[::-1]*255+.5).astype(np.uint8));print(f,'mean',(i[Z['got']].mean(0)*255).round())
    if f=='manl':man=im
    elif f=='capl':two=Image.new('RGB',(man.width*2,man.height));two.paste(man,(0,0));two.paste(im,(man.width,0));two.save(W+'/relief.webp',quality=q,method=6)
    else:im.save(f'{W}/{f}.webp',quality=q,method=6)
