import { launch, sleep } from './cdp.mjs';
import fs from 'node:fs';
const key = process.argv[2];
const c = await launch(9430);
try{
  await c.send('Page.enable'); await c.send('Runtime.enable');
  await c.send('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
  await c.send('Emulation.setDeviceMetricsOverride',{width:920,height:200,deviceScaleFactor:1,mobile:false});
  await c.send('Page.navigate',{url:`file:///workspace/barmegny-video/cards/notif/${key}.html`});
  await sleep(700);
  const r = await c.send('Page.captureScreenshot',{format:'png',omitBackground:true});
  fs.writeFileSync('/tmp/notif_lesson.png', Buffer.from(r.data,'base64'));
  console.log('notif ok', key);
} finally { c.close(); }
