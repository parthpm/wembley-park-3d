import os;ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';WORK=os.environ.get('WORK','work')+'/'  # ROOT: this repository, WORK: folder for downloads and results
import glob,numpy as np,cv2,imageio_ffmpeg,subprocess,wave,film,os
from concurrent.futures import ThreadPoolExecutor
S=film.S;O=ROOT+'docs/film.mp4'
# run film.py first
shots=[sorted(glob.glob(S+f'bl/film/{k}_*.png')) for k in 'cea'];shots=[s for s in shots if s]
def mid(a,b):
  f=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);g=lambda x:cv2.cvtColor(x,cv2.COLOR_BGR2GRAY);F=f.calc(g(a),g(b),None);B=f.calc(g(b),g(a),None);h,w=F.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32)
  A=cv2.remap(a,x-F[...,0]*.5,y-F[...,1]*.5,cv2.INTER_LINEAR,borderMode=1).astype(np.float32);C=cv2.remap(b,x-B[...,0]*.5,y-B[...,1]*.5,cv2.INTER_LINEAR,borderMode=1).astype(np.float32);return ((A+C)/2).astype(np.uint8)
seq=[]
for s in shots:
  I=[cv2.imread(f) for f in s]
  with ThreadPoolExecutor(8) as ex:M=list(ex.map(mid,I[:-1],I[1:]))
  q=[];[q.extend((a,m)) for a,m in zip(I,M)];q.append(I[-1]);seq.append(q)
X=8;out=[]
for i,q in enumerate(seq):
  if i:
    for k in range(X):a=(k+1)/(X+1);out[-X+k]=cv2.addWeighted(out[-X+k],1-a,q[k],a,0)
    out+=q[X:]
  else:out+=q
n=len(out);print(n,'frames',n/24,'s');h,w=out[0].shape[:2];W,H=1920,804
sr=44100;N=int(n/24*sr);r=np.random.default_rng(3);sp=np.fft.rfft(r.normal(size=(2,N)),axis=1);f=np.fft.rfftfreq(N,1/sr);env=np.exp(-((np.log(f+1)-np.log(430))/.75)**2)+.35*np.exp(-((np.log(f+1)-np.log(1100))/.5)**2)+.5*np.exp(-((np.log(f+1)-np.log(90))/.6)**2);a=np.fft.irfft(sp*env,N);a/=np.abs(a).max();t=np.arange(N)/sr;a*=(.55+.25*np.sin(t*.9)*np.sin(t*2.3+1))*np.clip(t/1.5,0,1)*np.clip((N/sr-t)/1.5,0,1)*.32
wv=wave.open(S+'bl/a.wav','wb');wv.setnchannels(2);wv.setsampwidth(2);wv.setframerate(sr);wv.writeframes((a.T*32767).astype(np.int16).tobytes());wv.close()
p=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-i',S+'bl/a.wav','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',O],stdin=subprocess.PIPE)
for i,im in enumerate(out):
  im=cv2.resize(im,(W,H),interpolation=cv2.INTER_LANCZOS4).astype(np.float32);b=cv2.GaussianBlur(im,(0,0),1.3);im=im+(im-b)*.35;g=cv2.resize(np.random.default_rng(i).normal(0,2.6,(H//2*2//1,W)).astype(np.float32),(W,H));im=(im+g[...,None])*min(1,i/14,(n-1-i)/14);p.stdin.write(np.clip(im,0,255).astype(np.uint8).tobytes())
p.stdin.close();p.wait();print(os.path.getsize(O)>>20,'MB')
