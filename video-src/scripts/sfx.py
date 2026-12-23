import numpy as np, wave, json
sr=48000
def env(N,a=0.005,d=0.2):
    t=np.arange(N)/sr
    return np.minimum(1,t/a)*np.exp(-t/d)
def pop():
    N=int(0.16*sr); t=np.arange(N)/sr
    f=900*np.exp(-t*22)+220
    return 0.5*np.sin(2*np.pi*np.cumsum(f)/sr)*env(N,0.004,0.06)
def whoosh():
    N=int(0.34*sr); rng=np.random.default_rng(5); t=np.arange(N)/sr
    x=rng.normal(0,1,N)
    x=np.convolve(x,np.ones(6)/6,'same')
    e=np.exp(-((t-0.12)**2)/(2*0.006))
    return 0.35*x*e
def ding():
    N=int(0.7*sr); t=np.arange(N)/sr
    s=np.sin(2*np.pi*1318*t)+0.6*np.sin(2*np.pi*1760*t)+0.3*np.sin(2*np.pi*2637*t)
    return 0.28*s*env(N,0.003,0.18)
def buzz():
    N=int(0.35*sr); t=np.arange(N)/sr
    s=np.sin(2*np.pi*140*t)+0.5*np.sin(2*np.pi*210*t)
    return 0.32*s*np.minimum(1,t/0.01)*np.exp(-t*7)
def boing():
    N=int(0.42*sr); t=np.arange(N)/sr
    f=520*np.exp(-t*4)*np.cos(2*np.pi*7*t)+180
    return 0.32*np.sin(2*np.pi*np.cumsum(f)/sr)*env(N,0.005,0.16)
def tada():
    N=int(1.1*sr); t=np.arange(N)/sr
    s=sum(np.sin(2*np.pi*f*t) for f in (523.25,659.25,783.99,1046.5))/4
    return 0.3*s*env(N,0.01,0.45)
lib=dict(pop=pop,whoosh=whoosh,ding=ding,buzz=buzz,boing=boing,tada=tada)
for k,f in lib.items():
    w=wave.open(f'audio/sfx_{k}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(f(),-1,1)*32767).astype(np.int16).tobytes())
print('sfx ok')
