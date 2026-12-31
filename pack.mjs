// Create a portable offline edition using only the local build.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const read=(file,encoding='utf8')=>fs.readFileSync(path.resolve(root,file),encoding);
const encode=(file,type)=>'data:'+type+';base64,'+read(file,'base64');
const art={};
for(const [folder,mime] of [['art','image/webp'],['audio','audio/mpeg']]){
 const dir='assets/'+folder+'/';
 for(const name of fs.readdirSync(path.join(root,dir))){
  const key=dir+name;
  if(name.endsWith('.webp')||name.endsWith('.mp3'))art[key]=encode(key,mime)
 }
}
const fonts=read('assets/fonts/local.css').replace(/url\(\.\/([^)]+)\)/g,(_,f)=>'url('+encode('assets/fonts/'+f,'font/woff2')+')');
const notices=['kaisei-tokumin','shippori-mincho-b1'].map(id=>read('assets/fonts/'+id+'-OFL.txt')).join('\n');
const bg='assets/art/cover.webp';
const html=read('index.html')
 .replace('assets/crest.svg',encode('assets/crest.svg','image/svg+xml'))
 .replace(/<link rel="preload".+?>/,'')
 .replace('<link rel="stylesheet" href="assets/fonts/local.css">',()=>'<style>'+fonts+'</style>')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css').replace('url('+bg+')','var(--painting)')+'</style>')
 .replace('<script src="game.js"></script>',()=>'<script type="text/plain" id="licenses">'+notices+'</script>\n<script>const embedded='+JSON.stringify(art)+';\ndocument.documentElement.style.setProperty("--painting","url("+embedded["'+bg+'"]+")");\n'+read('game.js')+'\n</script>');
const dest=path.resolve(root,process.argv[2]||'大正マロン.html');
fs.writeFileSync(dest,html);
console.log(dest,fs.statSync(dest).size);
