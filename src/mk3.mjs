import fs from 'fs';
const pwa=`<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Học tiếng Hoa">
<meta name="theme-color" content="#d7322b">
<link rel="apple-touch-icon" href="icon-512.png">
<link rel="icon" href="icon-512.png">
<link rel="manifest" href="manifest.json">`;
fs.writeFileSync('dist/index.html',fs.readFileSync('app.html','utf8').replace('<!--PWA-->',pwa));
for(const f of ['icon-512.png','manifest.json']) fs.copyFileSync('../dist/'+f,'dist/'+f);
