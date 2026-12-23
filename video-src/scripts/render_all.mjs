import { launch, sleep } from './cdp.mjs';
import fs from 'node:fs';
const c = await launch(9410);
try{
  await c.send('Page.enable'); await c.send('Runtime.enable');
  await c.send('Emulation.setDefaultBackgroundColorOverride',{color:{r:13,g:27,b:51,a:1}});
  await c.send('Emulation.setDeviceMetricsOverride',{width:1080,height:1920,deviceScaleFactor:1,mobile:false});
  const lessons = fs.readdirSync('cards').filter(f=>fs.statSync('cards/'+f).isDirectory());
  let n=0;
  for(const L of lessons){
    const files = fs.readdirSync(`cards/${L}`).filter(f=>f.endsWith('.html')).sort();
    for(const f of files){
      await c.send('Page.navigate',{url:`file:///workspace/barmegny-video/cards/${L}/${f}`});
      await sleep(420);
      const r = await c.send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(`stills/${L}_${f.replace('.html','')}.png`, Buffer.from(r.data,'base64'));
      n++;
    }
  }
  console.log('rendered', n);
} finally { c.close(); }
