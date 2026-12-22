# levels, spectrum balance and spectrograms of rendered mixes
import sys,numpy as np,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
from scipy.signal import spectrogram,sosfilt,butter
O=sys.argv[1];out=sys.argv[2];N=sys.argv[3:];R=44100;f,ax=plt.subplots(len(N),2,figsize=(20,3.4*len(N)),squeeze=False,gridspec_kw=dict(width_ratios=(3,1)))
def lufs(x): # K-weighting, ungated blocks
  a=butter(2,38,'hp',fs=R,output='sos');y=sosfilt(a,x,axis=1);h=butter(1,1500,'hp',fs=R,output='sos');y=y+.58*sosfilt(h,y,axis=1);return -.69+10*np.log10((y**2).mean(1).sum()+1e-12)
for i,k in enumerate(N):
  x=np.fromfile(f'{O}/{k}.f32',np.float32).reshape(2,-1);m=x.mean(0);bl=x[:,:x.shape[1]//R*R].reshape(2,-1,R);st=[lufs(bl[:,q]) for q in range(bl.shape[1])]
  P=np.abs(np.fft.rfft(m*np.hanning(len(m))))**2;F=np.fft.rfftfreq(len(m),1/R);bd=[(20,80),(80,250),(250,700),(700,2000),(2000,5000),(5000,10000),(10000,20000)];E=[10*np.log10(P[(F>=a)&(F<b)].sum()/P.sum()+1e-9) for a,b in bd]
  print(f"{k:12s} LUFS {lufs(x[:,R:]):.1f}  sec min/max {min(st[1:]):.0f}/{max(st):.0f} peak {20*np.log10(abs(x).max()+1e-9):.1f}dB clip {(abs(x)>=.999).sum()} dc {m.mean():.4f} LR {20*np.log10(x[0].std()/x[1].std()):.1f}dB corr {np.corrcoef(x)[0,1]:.2f} bands",' '.join(f'{e:.0f}' for e in E))
  F,T,S=spectrogram(m,R,nperseg=2048,noverlap=1024);A=ax[i][0];A.pcolormesh(T,F/1000,10*np.log10(S+1e-13),vmin=-100,vmax=-45,cmap='magma',rasterized=True);A.set_yscale('symlog',linthresh=1);A.set_ylim(.03,16);A.set_title(k);B=A.twinx();w=2205;e=np.sqrt((m[:len(m)//w*w].reshape(-1,w)**2).mean(1));B.plot(np.arange(len(e))/20,20*np.log10(e+1e-6),'c',lw=.8);B.set_ylim(-80,0)
  A=ax[i][1];from scipy.signal import welch;f_,p_=welch(m,R,nperseg=8192);A.semilogx(f_[2:],10*np.log10(p_[2:]+1e-14));A.set_xlim(25,18000);A.set_ylim(-110,-35);A.grid(alpha=.3)
plt.tight_layout();plt.savefig(out,dpi=60)
