import fs from 'fs';
const pwa=`<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Học tiếng Hoa">
<meta name="theme-color" content="#d7322b">
<link rel="apple-touch-icon" href="icon-512.png">
<link rel="icon" href="icon-512.png">
<link rel="manifest" href="manifest.json">`;
fs.writeFileSync('dist/index.html',fs.readFileSync('index.html','utf8').replace('<!--PWA-->',pwa));
fs.writeFileSync('dist/manifest.json',JSON.stringify({name:'Học nghe nói tiếng Hoa',short_name:'Học tiếng Hoa',start_url:'./',display:'standalone',background_color:'#fff7f2',theme_color:'#d7322b',icons:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]}));
