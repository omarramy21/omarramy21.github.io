import { launch, setup, ev, shot, sleep } from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';
const LIST = JSON.parse(process.argv[2]);
const c = await launch(9450);
try{
  await setup(c, 540, 960, 2);
  await c.send('Page.navigate',{url:'https://omarramy21.github.io/'});
  await sleep(6500);
  for (const it of LIST){
    const OUT=`/workspace/barmegny-video/stills/${it.key}`;
    fs.mkdirSync(OUT,{recursive:true});
    await c.send('Page.navigate',{url:'https://omarramy21.github.io/'});
    await sleep(1800);
    await ev(c, `(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()===${JSON.stringify(it.course)}); if(b) b.click(); return 1;})()`);
    await sleep(450);
    const opened = await ev(c, `(()=>{const items=[...document.querySelectorAll('button.item')]; const el=items[${it.idx-1}]; if(!el) return 'miss'; el.click(); return 1;})()`);
    await sleep(1100);
    const geo = JSON.parse(await ev(c, `(()=>{
      const norm=t=>(t||'').replace(/\\s+/g,' ').trim();
      const abs=el=>Math.round(el.getBoundingClientRect().top+window.scrollY);
      const find=txt=>{const all=[...document.querySelectorAll('h1,h2,h3,h4,p,strong,div,span,button,pre')];const cc=all.filter(e=>norm(e.textContent)===norm(txt));return cc.sort((a,b)=>a.textContent.length-b.textContent.length)[0];};
      const keys=['الشرح','الكود','النتيجة اللي هتظهر','جرب نفسك','تمارين'];
      const o={h:document.body.scrollHeight};
      for(const k of keys){const el=find(k); o[k]=el?abs(el):null;}
      return JSON.stringify(o);})()`));
    const sc = {top:0, explain: Math.max(0,(geo['الشرح']||0)-140), code: Math.max(0,(geo['الكود']||0)-70),
                output: Math.max(0,(geo['النتيجة اللي هتظهر']||0)-220), quiz: Math.max(0,(geo['جرب نفسك']||0)-120)};
    for (const [name,y] of Object.entries(sc)){
      await ev(c,`window.scrollTo({top:${y},behavior:'auto'}),1`); await sleep(280);
      await shot(c, path.join(OUT, name+'.png'));
    }
    await ev(c,`window.scrollTo({top:${sc.quiz},behavior:'auto'}),1`); await sleep(250);
    const tapped = await ev(c, `(()=>{const o=document.querySelectorAll('button.opt'); if(!o[${it.ans}]) return 'miss'; o[${it.ans}].click(); return 1;})()`);
    await sleep(900);
    await shot(c, path.join(OUT, 'feedback.png'));
    if (tapped==='miss') fs.copyFileSync(path.join(OUT,'quiz.png'), path.join(OUT,'feedback.png'));
    console.log('done', it.key, opened, tapped);
  }
} finally { c.close(); }
