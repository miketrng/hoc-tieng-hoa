import {pinyin} from 'pinyin-pro';
import {LESSONS} from './content.mjs';
import fs from 'fs';
const FIX = JSON.parse(fs.readFileSync('fix.json','utf8')); // word -> pinyin override
function sent(s){
  const toks=s.trim().split(/\s+/); const joined=toks.join('');
  const all=pinyin(joined,{type:'all'});
  let i=0; return toks.map(t=>{const seg=all.slice(i,i+t.length); i+=t.length;
    const isZh=seg.some(x=>x.isZh); if(!isZh) return [t];
    return [t, FIX[t] ?? seg.map(x=>x.isZh?x.pinyin:x.origin).join(' ')];});
}
const word=w=>FIX[w] ?? pinyin(w);
const out=LESSONS.map(L=>({...L,
  words:L.words.map(([z,v])=>[z,word(z),v]),
  dialog:L.dialog.map(([s,z,v])=>[s,sent(z),v]),
  story:{...L.story, lines:L.story.lines.map(([z,v])=>[sent(z),v]), gloss:L.story.gloss.map(([z,v])=>[z,word(z),v])}
}));
fs.writeFileSync('data.json',JSON.stringify(out));
if(process.argv[2]==='show') for(const L of out){ console.log('#'+L.id, L.words.map(w=>w[0]+':'+w[1]).join(' , '));
 for(const d of [...L.dialog.map(x=>x[1]),...L.story.lines.map(x=>x[0])]) console.log(d.filter(t=>t[1]).map(t=>t[0]+'='+t[1]).join(' '));
 console.log(L.story.gloss.map(w=>w[0]+':'+w[1]).join(' , '));}
