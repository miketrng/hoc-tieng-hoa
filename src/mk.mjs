import fs from 'fs';
const d=fs.readFileSync('data.json','utf8').replace(/</g,'\\u003c');
fs.writeFileSync('index.html',fs.readFileSync('app.html','utf8').replace('/*DATA*/',()=>d));
