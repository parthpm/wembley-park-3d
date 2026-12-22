# cuts, cleans, levels and encodes the recordings used by 20a_sound.js -> wembley-sound.js
import sys,json,base64,subprocess,os,numpy as np,soundfile as sf
from scipy.signal import butter,sosfiltfilt,resample_poly
W=sys.argv[1];D=W+'/sound.dl/';M=json.load(open(D+'meta.json'));T=W+'/sound.out/enc';os.makedirs(T,exist_ok=True)
# name: id, from, to, loop crossfade (0 = one shot), low cut, kbps, target (rms dB for loops, peak for one-shots)
C=dict(city=('135102',2,27,2.0,45,48,-20),walla=('834339',1.5,34,1.5,110,48,-20),cafe=('852103',18,41,1.5,110,48,-20),rain=('454143',3,17,1.5,120,56,-20),
roar=('528799',20,43,2.5,60,48,-20),goal=('528799',2.6,14.5,0,60,48,.85),ooh=('353418',12.6,20.5,0,70,48,.85),chant=('588617',.1,12.4,0,90,48,.8),chant2=('580301',9,23,0,90,48,.7),
bus=('540398',2,11,.8,28,48,-20),door=('396811',5.7,8.8,0,90,64,.8),air=('396811',100.35,101.95,0,900,64,.7),train=('339038',6.2,16.6,.4,40,64,-20),tannoy=('688200',1.0,13.1,0,220,48,.8),
drone=('683298',3,15,1.2,90,56,-20),free=('274481',.03,1.98,.0187,1200,64,-26),bell=('754250',2.50,4.6,0,600,80,.8),black=('811988',4.4,8.4,0,1100,72,.7),black2=('811988',33.0,37.6,0,1100,72,.7),robin=('434024',5.2,9.6,0,1300,72,.7),
wings=('689998',.55,2.5,0,120,64,.8),steps=('732571',2.0,14.0,0,60,64,.85))
SR=32000;o={}
for k,(i,a,b,lp,hc,kb,tg) in C.items():
  x,r=sf.read(D+i+'/a.mp3');x=x.mean(1) if x.ndim>1 else x;m=.07;p=np.pad(x,(int(r*.1),int(r*.1)),'constant')
  s=int((a+.1-m)*r);y=p[max(0,s):int((b+.1+m)*r)];y=sosfiltfilt(butter(2,hc,'hp',fs=r,output='sos'),y)
  if k in('robin','black','black2','bell'):# gate the hiss between phrases
    e=np.sqrt(np.convolve(y**2,np.ones(int(r*.03))/int(r*.03),'same'));g=np.clip((e/e.max()-.012)/.03,0,1);y=y*np.convolve(g,np.ones(int(r*.04))/int(r*.04),'same')
  if k=='steps':e=np.convolve(y**2,np.ones(400)/400,'same')**.5;y=y*np.clip((e/e.max()-.02)/.05,0,1)
  y=resample_poly(y,320,441) if r==44100 else resample_poly(y,2,3);assert r in(44100,48000)
  if lp:
    if k in('city','walla','cafe','roar','rain'):# slow level ride so that a loop has no landmark
      e=np.sqrt(np.convolve(y**2,np.ones(SR*2)/(SR*2),'same'));y=y/np.maximum(e,e.max()*.2)**.6
    y=y*10**(tg/20)/y.std();y=np.tanh(y/.7)*.7
  else:
    f=int(SR*.05);n=len(y);w=np.ones(n);h=int(SR*m);w[:h-int(.01*SR)]=0;w[h-int(.01*SR):h]=np.linspace(0,1,int(.01*SR));w[-h:]=0;w[-h-f:-h]*=np.linspace(1,0,f);y=y*w*tg/abs(y).max()
  sf.write(T+'/a.wav',y.astype(np.float32),SR,subtype='PCM_16');subprocess.run(['lame','--quiet','-m','m','--cbr','-b',str(kb),'-q','0','--lowpass','15','--noreplaygain',T+'/a.wav',T+f'/{k}.mp3'],check=True)
  q=dict(n=round(b-a,3),b=base64.b64encode(open(T+f'/{k}.mp3','rb').read()).decode())
  if lp:q['loop']=lp
  if k=='steps':# where each footfall starts, measured on the finished clip
    z=y[int(SR*m):];e=np.convolve(z**2,np.ones(160)/160,'same')**.5;c=[];t=0
    while t<len(z)-SR*.3:
      if e[t]>e.max()*.16:
        pk=e[t:t+int(.09*SR)].max();c.append([round(max(0,t/SR-.02),3),.30,round(float(min(3,e.max()/pk)),2)]);t+=int(.33*SR)
      else:t+=40
    q['cut']=c;print('steps',len(c))
  o[k]=q;print(f"{k:7s} {b-a:5.1f}s {len(q['b'])//1024:4d} KB  {M.get(i,{}).get('by')}")
ids=sorted({c[0] for c in C.values()});H='// Recordings from freesound.org, all CC0 1.0 (public domain dedication, https://creativecommons.org/publicdomain/zero/1.0/), trimmed and levelled:\n'+''.join(f"// {M[i]['t']}, by {M[i]['by']}, https://freesound.org/s/{i}/\n" for i in ids if i in M)
assert all(i in M for i in ids),[i for i in ids if i not in M]
s=H+'window.WSND='+json.dumps(o)+';';open(W+'/sound/wembley-sound.js','w').write(s);print(len(s)//1024,'KB')
