import { launch, sleep } from './cdp.mjs';
import fs from 'node:fs';
const c = await launch(9440);
try{
  await c.send('Page.enable'); await c.send('Runtime.enable');
  await c.send('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
  await c.send('Emulation.setDeviceMetricsOverride',{width:920,height:200,deviceScaleFactor:1,mobile:false});
  const keys = fs.readdirSync('cards/notif').filter(f=>f.endsWith('.html'));
  for(const f of keys){
    await c.send('Page.navigate',{url:`file:///workspace/barmegny-video/cards/notif/${f}`});
    await sleep(380);
    const r = await c.send('Page.captureScreenshot',{format:'png',omitBackground:true});
    fs.writeFileSync(`notifs/${f.replace('.html','.png')}`, Buffer.from(r.data,'base64'));
  }
  console.log('notifs', keys.length);
} finally { c.close(); }
