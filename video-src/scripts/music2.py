import numpy as np, wave
sr=48000; DUR=50.0; n=int(sr*DUR)
out=np.zeros((n,2))
def add(i0,i1,sig,pan=0.0):
    i0=max(0,i0); i1=min(n,i1)
    if i1<=i0: return
    seg=sig[:i1-i0]
    out[i0:i1,0]+=seg*(1-max(0,pan))
    out[i0:i1,1]+=seg*(1+min(0,pan))
def tone(f,start,dur,amp=0.2,decay=0.3,harm=(1,0.35,0.12)):
    i0=int(start*sr); N=int(dur*sr); t=np.arange(N)/sr
    env=np.minimum(1,t/0.008)*np.exp(-t/decay)*np.minimum(1,(dur-t)/0.03).clip(0,1)
    s=sum(a*np.sin(2*np.pi*f*k*t) for k,a in enumerate(harm,1))
    add(i0,i0+N,amp*env*s)
def kick(start,amp=0.35):
    i0=int(start*sr); N=int(0.22*sr); t=np.arange(N)/sr
    f=110*np.exp(-t*18)+45
    s=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*9)
    add(i0,i0+N,amp*s)
def hat(start,amp=0.06):
    rng=np.random.default_rng(int(start*1000))
    i0=int(start*sr); N=int(0.05*sr); t=np.arange(N)/sr
    x=np.diff(np.concatenate([[0],rng.normal(0,1,N)]))*np.exp(-t*60)
    add(i0,i0+N,amp*x,pan=0.3)
def clap(start,amp=0.12):
    rng=np.random.default_rng(int(start*777))
    i0=int(start*sr); N=int(0.12*sr); t=np.arange(N)/sr
    x=rng.normal(0,1,N)*np.exp(-t*35)
    add(i0,i0+N,amp*x,pan=-0.2)
C=[(261.63,[261.63,329.63,392.0]),(220.0,[220.0,261.63,329.63]),(174.61,[174.61,220.0,261.63]),(196.0,[196.0,246.94,293.66])]
bpm=100; beat=60/bpm; bar=4*beat
tpos=0.0; ci=0
while tpos<DUR:
    root,ch=C[ci%4]
    # pad
    for f in ch:
        i0=int(tpos*sr); N=int(bar*sr); t=np.arange(N)/sr
        env=np.minimum(1,t/0.15)*np.minimum(1,(bar-t)/0.25).clip(0,1)
        s=np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*f*2*t+0.4)
        add(i0,i0+N,0.035*env*s)
    tone(root,tpos,bar*0.5,amp=0.16,decay=0.5,harm=(1,0.5))
    for b in range(4):
        kick(tpos+b*beat, 0.32 if b%2==0 else 0.22)
        if b%2==1: clap(tpos+b*beat,0.10)
        for h in range(2): hat(tpos+b*beat+h*beat/2, 0.05 if h else 0.035)
    # arpeggio 16ths
    pat=[0,1,2,1,0,2,1,2]
    for j in range(8):
        f=ch[pat[j]]*2
        tone(f,tpos+j*bar/8,0.22,amp=0.045,decay=0.14,harm=(1,0.2))
    tpos+=bar; ci+=1
# reverb
rng=np.random.default_rng(3); L=int(0.4*sr); ir=rng.normal(0,1,L)*np.exp(-np.arange(L)/(0.12*sr)); ir/=np.abs(ir).sum()/8
def conv(x):
    N=len(x)+L-1; nf=1<<(N-1).bit_length()
    return np.fft.irfft(np.fft.rfft(x,nf)*np.fft.rfft(ir,nf),nf)[:len(x)]
for ch in range(2): out[:,ch]=out[:,ch]*0.85+0.15*conv(out[:,ch])
fi=int(0.5*sr); fo=int(1.5*sr)
out[:fi]*=np.linspace(0,1,fi)[:,None]; out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.max(np.abs(out))/0.8
w=wave.open('audio/music2.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print('music2 ok')
