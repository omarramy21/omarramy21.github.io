import { launch, sleep } from './cdp.mjs';
import fs from 'node:fs';
const files = fs.readdirSync('/workspace/barmegny-video/emoji_svg').filter(f=>f.endsWith('.svg'));
const c = await launch(9370);
try{
  await c.send('Page.enable'); await c.send('Runtime.enable');
  await c.send('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
  await c.send('Emulation.setDeviceMetricsOverride',{width:400,height:400,deviceScaleFactor:1,mobile:false});
  for(const f of files){
    const name = f.replace('.svg','');
    const html = `<html><body style="margin:0;background:transparent"><img src="file:///workspace/barmegny-video/emoji_svg/${f}" style="width:400px;height:400px"></body></html>`;
    fs.writeFileSync('/tmp/emoji_page.html', html);
    await c.send('Page.navigate',{url:'file:///tmp/emoji_page.html'});
    await sleep(350);
    const r = await c.send('Page.captureScreenshot',{format:'png', captureBeyondViewport:false, omitBackground:true});
    fs.writeFileSync(`/workspace/barmegny-video/emoji/${name}.png`, Buffer.from(r.data,'base64'));
  }
  console.log('done', files.length);
} finally { c.close(); }
