import { launch, setup, ev, shot, sleep } from './cdp.mjs';
import fs from 'node:fs';
import path from 'node:path';
const [,, course, idx, ansIdx, outdir] = process.argv;
const OUT = outdir || `/workspace/barmegny-video/stills/${course}-${idx}`;
fs.mkdirSync(OUT,{recursive:true});
const c = await launch(9400 + Number(idx));
try{
  await setup(c, 540, 960, 2);
  await c.send('Page.navigate',{url:'https://omarramy21.github.io/'});
  await sleep(6500);
  await ev(c, `(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()===${JSON.stringify(course)}); if(b) b.click(); return 1;})()`);
  await sleep(700);
  const ok = await ev(c, `(()=>{const items=[...document.querySelectorAll('button.item')]; const it=items[${Number(idx)-1}]; if(!it) return 'miss'; it.click(); return it.innerText.replace(/\\n/g,' | ');})()`);
  console.log('opened:', ok);
  await sleep(1400);
  const snap = async (name)=>{ await shot(c, path.join(OUT, name+'.png')); };
  const geo = await ev(c, `(()=>{
    const norm=t=>(t||'').replace(/\\s+/g,' ').trim();
    const abs=el=>Math.round(el.getBoundingClientRect().top+window.scrollY);
    const find=txt=>{const all=[...document.querySelectorAll('h1,h2,h3,h4,p,strong,div,span,button,pre')];const c=all.filter(e=>norm(e.textContent)===norm(txt));return c.sort((a,b)=>a.textContent.length-b.textContent.length)[0];};
    const keys=['الشرح','الكود','النتيجة اللي هتظهر','جرب نفسك','تمارين','محرر الكود'];
    const o={h:document.body.scrollHeight};
    for(const k of keys){const el=find(k); o[k]=el?abs(el):null;}
    return JSON.stringify(o);})()`);
  const G = JSON.parse(geo);
  console.log('geo', geo);
  const scrolls = {top:0, explain: Math.max(0,(G['الشرح']||0)-140), code: Math.max(0,(G['الكود']||0)-70),
                   output: Math.max(0,(G['النتيجة اللي هتظهر']||0)-220), quiz: Math.max(0,(G['جرب نفسك']||0)-120),
                   opts: Math.max(0,(G['جرب نفسك']||0)-40)};
  for (const [name,y] of Object.entries(scrolls)){
    await ev(c,`window.scrollTo({top:${y},behavior:'auto'}),1`); await sleep(420); await snap(name);
  }
  // tap correct answer
  await ev(c,`window.scrollTo({top:${scrolls.opts},behavior:'auto'}),1`); await sleep(300);
  const t = await ev(c, `(()=>{const o=document.querySelectorAll('button.opt'); if(!o[${Number(ansIdx)}]) return 'miss'; o[${Number(ansIdx)}].click(); return o.length;})()`);
  console.log('tap', t);
  await sleep(1200); await snap('feedback');
  fs.writeFileSync(path.join(OUT,'geo.json'), JSON.stringify({G, scrolls, course, idx, ansIdx},null,1));
} finally { c.close(); }
