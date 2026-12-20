import {pinyin} from 'pinyin-pro';
import {LESSONS} from './content.mjs';
import {PIC,SCENES,GRAMMAR,QUIZ,LICON,QA,PAIRS,SANDHI} from './extra.mjs';
import {GLOSS} from './gloss.mjs';
import fs from 'fs';
const FIX=JSON.parse(fs.readFileSync('fix.json','utf8'));
const OUT='dist'; fs.mkdirSync(OUT+'/img',{recursive:true}); fs.mkdirSync(OUT+'/hz',{recursive:true}); fs.mkdirSync(OUT+'/lib',{recursive:true});
const seg=new Intl.Segmenter('en',{granularity:'grapheme'});
const used=new Set(), missing=[];
function img(e){ const cps=[...e].map(c=>c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0'));
  for(const v of [cps.join('-'), cps.filter(c=>c!=='FE0F').join('-')]){ const f='node_modules/openmoji/color/svg/'+v+'.svg'; if(fs.existsSync(f)){ if(!used.has(v)){used.add(v); fs.copyFileSync(f,OUT+'/img/'+v+'.svg');} return v; } }
  missing.push(e); return null; }
const scene=s=>[...seg.segment(s)].map(x=>img(x.segment)).filter(Boolean);
function sent(s){ const toks=s.trim().split(/\s+/); const all=pinyin(toks.join(''),{type:'all'}); let i=0;
  return toks.map(t=>{const sg=all.slice(i,i+t.length); i+=t.length; if(!sg.some(x=>x.isZh)) return [t]; return [t, FIX[t] ?? sg.map(x=>x.isZh?x.pinyin:x.origin).join(' ')];}); }
const word=w=>FIX[w] ?? pinyin(w);
const pic=w=>PIC[w]?img(PIC[w]):null;
const out=LESSONS.map(L=>({...L, icon:img(LICON[L.id]),
  words:L.words.map(([z,v])=>[z,word(z),v,pic(z)]),
  dialog:L.dialog.map(([s,z,v])=>[s,sent(z),v]),
  story:{...L.story, lines:L.story.lines.map(([z,v],k)=>[sent(z),v,scene(SCENES[L.id][k]||'')]), gloss:L.story.gloss.map(([z,v])=>[z,word(z),v,pic(z)]), quiz:QUIZ[L.id]},
  gram:{...GRAMMAR[L.id], ex:GRAMMAR[L.id].ex.map(([z,v])=>[sent(z),v])},
  qa:(QA[L.id]||[]).map(([q,qv,m,mv,k])=>[sent(q),qv,sent(m),mv,k]),
  pairs:PAIRS[L.id]||[],
  sandhi:SANDHI[L.id]||[]
}));
// từ điển phụ cho mọi từ trong câu: {zh:[pinyin, nghĩa]} — không ghi đè từ của bài
const known=new Set(LESSONS.flatMap(L=>[...L.words,...L.story.gloss].map(w=>w[0])));
const G={}; for(const [z,v] of Object.entries(GLOSS)) if(!known.has(z)) G[z]=[v[0],v[1]];
// chars for stroke data
const chars=new Set(); for(const L of out){ for(const w of [...L.words,...L.story.gloss]) for(const c of w[0]) if(/[\u4e00-\u9fff]/.test(c)) chars.add(c); }
let miss=0; for(const c of chars){ const f='node_modules/hanzi-writer-data/'+c+'.json'; if(fs.existsSync(f)) fs.copyFileSync(f,OUT+'/hz/'+c+'.json'); else miss++; }
fs.writeFileSync(OUT+'/data.js','window.DATA='+JSON.stringify(out)+';\nwindow.GLOSS='+JSON.stringify(G)+';');
// kiểm tra: token chưa có nghĩa
const toks=new Set(); for(const L of out) for(const s of [...L.dialog.map(d=>d[1]),...L.story.lines.map(x=>x[0]),...L.gram.ex.map(x=>x[0]),...L.qa.flatMap(x=>[x[0],x[2]])]) for(const t of s) if(t[1]) toks.add(t[0]);
const nog=[...toks].filter(t=>!known.has(t)&&!G[t]); if(nog.length) console.log('nogloss',nog.length,nog.join(' '));
fs.copyFileSync('node_modules/hanzi-writer/dist/hanzi-writer.min.js',OUT+'/lib/hanzi-writer.min.js');
fs.copyFileSync('node_modules/canvas-confetti/dist/confetti.browser.js',OUT+'/lib/confetti.browser.js');
console.log('imgs',used.size,'missing',missing.join(' '),'chars',chars.size,'charmiss',miss);
