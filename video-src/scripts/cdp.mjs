import { spawn } from 'node:child_process';
import fs from 'node:fs';

export async function launch(port=9333, w=540, h=960){
  const dir = '/tmp/cdp-profile-'+port;
  fs.rmSync(dir,{recursive:true,force:true});
  const p = spawn('google-chrome', [
    '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`,
    '--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars','--disable-gpu',
    '--force-device-scale-factor=2', `--window-size=${w},${h}`,
    '--disable-features=Translate,BackForwardCache','--mute-audio',
    '--autoplay-policy=no-user-gesture-required','about:blank'
  ], {stdio:['ignore','pipe','pipe']});
  let wsUrl=null;
  for(let i=0;i<80;i++){
    try{
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const pg = list.find(t=>t.type==='page');
      if(pg){ wsUrl = pg.webSocketDebuggerUrl; break; }
    }catch(e){}
    await new Promise(r=>setTimeout(r,150));
  }
  if(!wsUrl) throw new Error('no devtools');
  const ws = new WebSocket(wsUrl);
  await new Promise((res,rej)=>{ ws.onopen=res; ws.onerror=rej; });
  let id=0; const pending=new Map(); const handlers=[];
  ws.onmessage = (ev)=>{
    const m = JSON.parse(ev.data);
    if(m.id && pending.has(m.id)){ const {res,rej}=pending.get(m.id); pending.delete(m.id); m.error?rej(new Error(JSON.stringify(m.error))):res(m.result); }
    else if(m.method){ for(const h of handlers) h(m); }
  };
  const send=(method,params={})=>new Promise((res,rej)=>{ const i=++id; pending.set(i,{res,rej}); ws.send(JSON.stringify({id:i,method,params})); });
  const on=(fn)=>handlers.push(fn);
  return {p, ws, send, on, close:()=>{ try{ws.close();}catch(e){} p.kill('SIGKILL'); }};
}

export const sleep = ms=>new Promise(r=>setTimeout(r,ms));

export async function setup(c, w=540, h=960, dsf=2){
  await c.send('Page.enable'); await c.send('Runtime.enable');
  await c.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dsf,mobile:true,screenWidth:w,screenHeight:h});
  await c.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
  await c.send('Emulation.setUserAgentOverride',{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'});
}

export async function ev(c, expr, awaitPromise=false){
  const r = await c.send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise});
  if(r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,500));
  return r.result.value;
}

export async function shot(c, path){
  const r = await c.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
  fs.writeFileSync(path, Buffer.from(r.data,'base64'));
}
