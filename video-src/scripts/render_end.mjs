import { launch, sleep } from './cdp.mjs';
import fs from 'node:fs';
const c = await launch(9420);
try{
  await c.send('Page.enable'); await c.send('Runtime.enable');
  await c.send('Emulation.setDefaultBackgroundColorOverride',{color:{r:13,g:27,b:51,a:1}});
  await c.send('Emulation.setDeviceMetricsOverride',{width:1080,height:1920,deviceScaleFactor:1,mobile:false});
  await c.send('Page.navigate',{url:'file:///workspace/barmegny-video/cards/end.html'});
  await sleep(900);
  const r = await c.send('Page.captureScreenshot',{format:'png'});
  fs.writeFileSync('/tmp/end_generic.png', Buffer.from(r.data,'base64'));
  console.log('end card ok');
} finally { c.close(); }
