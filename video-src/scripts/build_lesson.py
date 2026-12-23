# -*- coding: utf-8 -*-
import json, os, re, subprocess, sys, math
import numpy as np, wave

W,H,FPS=1080,1920,30
LEAD=1.20
ENDCARD='/tmp/end_generic.png'
MUSIC='audio/music2.wav'

def sh(cmd, quiet=True):
    r=subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if r.returncode!=0:
        print('FAIL', cmd[:200]); print(r.stderr[-1500:]); sys.exit(1)
    return r.stdout

def load_wav(p):
    w=wave.open(p,'rb'); sr=w.getframerate(); ch=w.getnchannels()
    a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    if ch>1: a=a.reshape(-1,ch)
    else: a=np.stack([a,a],1)
    return a, sr

def split_sentences(text):
    parts=[p.strip() for p in re.split(r'(?<=[.!؟])\s+', text.strip()) if p.strip()]
    return parts

def speech_segments(wav, noise='-38dB', mind=0.28):
    out=sh(f'ffmpeg -v info -i {wav} -af silencedetect=noise={noise}:d={mind} -f null - 2>&1')
    starts=[float(m) for m in re.findall(r'silence_start: ([\d.]+)', out)]
    ends=[float(m) for m in re.findall(r'silence_end: ([\d.]+)', out)]
    dur=float(sh(f'ffprobe -v error -show_entries format=duration -of csv=p=0 {wav}').strip())
    segs=[]; pos=0.0
    for i,s0 in enumerate(starts):
        e = ends[i] if i < len(ends) else dur
        if s0-pos>0.25: segs.append((pos,s0))
        pos=e
    if dur-pos>0.25: segs.append((pos,dur))
    return segs, dur

def plan_visuals(plan, n):
    out=[]
    for i in range(n):
        if n==1: out.append(plan[-1])
        else:
            j=round(i*(len(plan)-1)/(n-1))
            out.append(plan[j])
    return out

def build(cfg, audio, outfile):
    key=cfg['key']
    script=cfg['script']
    sentences=split_sentences(script)
    segs, dur = speech_segments(audio)
    if len(segs)!=len(sentences):
        # proportional fallback over speech span
        total=sum(len(s) for s in sentences)
        t=segs[0][0] if segs else 0.0
        span=(segs[-1][1]-t) if segs else dur
        segs=[]
        for s in sentences:
            d=span*len(s)/total
            segs.append((t,t+d)); t+=d
        print(f'  [segments {len(segs)} vs sentences {len(sentences)}] proportional')
    vis = plan_visuals(cfg['plan'], len(sentences))

    # timeline: lead-in then each sentence with 0.25 gap
    shots=[(cfg['plan'][0], 0.0, LEAD)]; t=LEAD
    sentence_times=[]
    for i,s in enumerate(sentences):
        d=segs[i][1]-segs[i][0]
        sentence_times.append((t, t+d, s))
        shots.append((vis[i], t, t+d+0.30))
        t = t+d+0.30
    quiz_start=t
    # quiz shot + feedback + end card
    shots.append((cfg['quiz_visual'], quiz_start, quiz_start+2.6))
    shots.append((cfg['feedback_visual'], quiz_start+2.6, quiz_start+4.4))
    end_start=quiz_start+4.4
    shots.append(('__end__', end_start, end_start+cfg.get('enddur',4.6)))
    TOTAL=end_start+cfg.get('enddur',4.6)

    # ---- ASS words ----
    palette=['&H00ECF8FF&','&H0025A8F9&','&H00FFB86C&','&H0078E08A&']
    keys=['print','HTML','CSS','let','const','function','def','if','else','for','return','console.log','border','padding','margin','h1','ul','li','img','href','src']
    def ts(t):
        h=int(t//3600); m=int((t%3600)//60); s=t%60
        return f"{h}:{m:02d}:{s:05.2f}"
    L=["""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: W,Noto Kufi Arabic,84,&H00ECF8FF,&H00ECF8FF,&H00100A04,&H96000000,-1,0,0,0,100,100,0,0,1,6,0,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
    ci=0
    for (t0,t1,text) in sentence_times:
        words=text.split()
        # group into chunks of 1-3 words
        chunks=[]; i=0
        while i<len(words):
            n=2 if len(words[i])>6 else 3
            chunks.append(' '.join(words[i:i+n])); i+=n
        total=sum(len(c) for c in chunks) or 1
        ct=t0
        for c in chunks:
            d=(t1-t0)*len(c)/total
            col='&H0025A8F9&' if any(k in c for k in keys) else palette[ci%len(palette)]
            ci+=1
            anim=(f"{{\\an5\\pos(540,1500)\\1c{col}\\fscx58\\fscy58\\alpha&HFF&"
                  f"\\t(0,110,\\alpha&H00&)\\t(0,170,\\fscx116\\fscy116)\\t(170,300,\\fscx100\\fscy100)}}")
            L.append(f"Dialogue: 1,{ts(ct)},{ts(ct+d) if ct+d>ct else ts(ct+0.2)},W,,0,0,0,,{anim}{c}")
            ct+=d
    open(f'work3/{key}.ass','w',encoding='utf-8').write('\n'.join(L)+'\n')

    # ---- shots: single ffmpeg pass with zoompan + concat + notif + ass ----
    os.makedirs('work3', exist_ok=True)
    ins=[]; fg=[]; labels=[]
    for i,(img,a,b) in enumerate(shots):
        d=b-a; N=max(1,int(round(d*FPS)))
        src = ENDCARD if img=='__end__' else (f'stills/{img}.png' if os.path.exists(f'stills/{img}.png') else img)
        z0,z1 = (1.0,1.04) if img=='__end__' else (1.06,1.14)
        fy = 0.5 if img=='__end__' else 0.30
        if img.startswith('card_') or '_c' in os.path.basename(str(img)):
            z0,z1 = 1.0,1.06; fy=0.28
        ins.append(f"-loop 1 -framerate 30 -t {d:.3f} -i {src}")
        fg.append(f"[{i}:v]zoompan=z='{z0}+({z1}-{z0})*on/{N}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)*{fy}':d=1:s=1080x1920:fps=30,format=yuv420p[v{i}]")
        labels.append(f"[v{i}]")
    nsh=len(shots)
    fg.append(''.join(labels)+f"concat=n={nsh}:v=1:a=0[cat]")
    cur="[cat]"
    nxt=nsh
    # notification
    if cfg.get('notif'):
        nt0, nt1 = cfg['notif']
        ins.append(f"-itsoffset {nt0:.2f} -loop 1 -t {nt1-nt0+0.4:.2f} -i notifs/{key}.png")
        fg.append(f"[{nxt}:v]scale=iw*0.92:-1,format=rgba,fade=t=in:st={nt0}:d=0.15:alpha=1,fade=t=out:st={nt1-0.1}:d=0.25:alpha=1[nf]")
        fg.append(f"{cur}[nf]overlay=x={1080-846-40}:y='if(lt(t,{nt0}),-300,96)':enable='between(t,{nt0},{nt1})'[vn]")
        cur="[vn]"; nxt+=1
    fg.append(f"{cur}ass=work3/{key}.ass[vout]")

    cmd=(f"ffmpeg -y -v error " + " ".join(ins) +
         f" -filter_complex \"{';'.join(fg)}\" -map \"[vout]\" -c:v libx264 -preset faster -crf 20 -pix_fmt yuv420p work3/{key}_v.mp4")
    sh(cmd)

    # ---- audio ----
    sr=48000
    N=int(TOTAL*sr)
    voice,sr1=load_wav(audio)
    def fit(a,src):
        if src==sr: return a
        idx=np.linspace(0,len(a),int(len(a)*sr/src),endpoint=False)
        return np.stack([np.interp(idx,np.arange(len(a)),a[:,c]) for c in range(2)],1).astype(np.float32)
    voice=fit(voice,sr1)
    music,_=load_wav(MUSIC); music=fit(music,48000)
    def pad(a,n):
        if len(a)>=n: return a[:n]
        return np.concatenate([a,np.zeros((n-len(a),2),dtype=np.float32)],0)
    voice=pad(voice,N); music=pad(music,N)
    mix=voice.copy()
    env=np.abs(voice.mean(1)); k=int(0.05*sr); env=np.convolve(env,np.ones(k)/k,'same')
    duck=np.clip(1-3.0*np.clip(env*6,0,1),0.35,1.0)[:,None]
    mix+=music*0.30*duck
    for name,t,vol in [('whoosh',LEAD-0.05,0.7),('pop',sentence_times[0][0],0.5),('ding',cfg.get('notif',[0,0])[0],0.7),
                       ('ding',quiz_start,0.7),('tada',end_start,0.65)]:
        if t<=0: continue
        a,_=load_wav(f'audio/sfx_{name}.wav'); a=pad(fit(a,48000),N)
        i0=int(t*sr); i1=min(N,i0+len(a))
        mix[i0:i1]+=a[:i1-i0]*vol
    mix=mix/np.max(np.abs(mix))*0.89
    w=wave.open(f'work3/{key}.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
    sh(f"ffmpeg -y -v error -i work3/{key}.wav -c:a aac -b:a 160k work3/{key}.m4a")
    sh(f"ffmpeg -y -v error -i work3/{key}_v.mp4 -i work3/{key}.m4a -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart {outfile}")
    print(f'  done {key}: {TOTAL:.1f}s -> {outfile}')
    return TOTAL

if __name__=='__main__':
    cfgs=json.load(open('lessons_cfg.json',encoding='utf-8'))
    keys=sys.argv[1:] or list(cfgs.keys())
    for k in keys:
        cfg=cfgs[k]
        print('==',k)
        build(cfg, cfg['audio'], f'/tmp/{k}.mp4')
