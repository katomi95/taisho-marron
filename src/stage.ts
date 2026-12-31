const $ = <T extends HTMLElement = HTMLElement>(selector:string) => document.querySelector<T>(selector)!;
const el = (s:string)=>document.createElement(s);
const game=$('#game'),modal=$<HTMLDialogElement>('#modal'),scene=$('#scenes'),cast=$('#cast');
declare const embedded:Record<string,string>|undefined;
function asset(path:string){return typeof embedded==='undefined'?path:embedded[path]}
const art=(key:string)=>asset('assets/art/'+key+'.webp');
const scores:Record<string,string[]>={title:['｜黄昏《たそがれ》の日本橋','主題曲'],shop:['朝の｜暖簾《のれん》','日常'],debate:['海を隔てて','対峙'],rain:['紅のしずく','恋慕'],dawn:['黄金の夜明け','完成'],spring:['｜花筏《はないかだ》のゆくえ','終章']};
const stills:Record<string,string>={cover:'大正マロン',city:'帝都の夕暮れ',father:'三日の掟',duel:'橋上の｜邂逅《かいこう》',assembly:'小さな議場',rainy:'雨の停留場',hearth:'答えのありか',marron:'黄金の甘露',ball:'九条家の夜会',gift:'君に捧ぐ',vow:'春を待つ栗',letter:'二つの家'};
const people:Record<string,string[]>={
 sei:['栗原 誠一郎','二十四歳','栗乃屋の跡取り。店を継ぐ日に三代目「｜源蔵《げんぞう》」を名乗る。家名と個人の自由の間で思い悩む。帳面に書く「春」の字には癖がある。'],
 ko:['小春','二十二歳','栗乃屋の近所で育った誠一郎の｜幼馴染《おさななじみ》。竹べらで栗の｜渋皮《しぶかわ》を｜剥《む》く。自分の給金で夜学に通うのが夢。'],
 aya:['九条 綾子','二十三歳','旧｜公家《くげ》華族の令嬢。｜寄宿舎《きしゅくしゃ》で｜仏蘭西《フランス》語を学び、洋書の｜頁《ページ》に旅先の菓子の包み紙を挟んでいる。'],
 kao:['西園寺 薫','二十六歳','｜仏蘭西《フランス》から帰朝した洋菓子職人。｜薔薇《ばら》を一輪、いつも｜襟《えり》に。かつて誠一郎と海を渡る約束を交わした。'],
 gen:['栗原 源蔵','五十八歳','栗乃屋の二代目。店の火と先代の教えを守り抜く。亡き妻の｜懐中時計《かいちゅうどけい》を大事にしている。'],
 gun:['鬼頭 軍平','四十五歳','陸軍を退いた栗乃屋の番頭。物資の補給と管理に通じる。｜算盤《そろばん》を片時も離さない。']
};
const icons:Record<string,string>={
 quill:'M3 21L16 8M6 18C5 13 10 3 21 3Q21 8 18 12H14L16 14Q12 18 6 18Z M3 21H10',
 book:'M12 6Q8 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q16 3 12 6V21M16 5V13L18 11L20 12V5',
 settings:'M10 2H14L15 5L17 6L20 5L22 9L20 11V13L22 15L20 19L17 18L15 19L14 22H10L9 19L7 18L4 19L2 15L4 13V11L2 9L4 5L7 6L9 5Z M16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12Z',
 play:'M6 4L20 12L6 20Z',skip:'M3 5L12 12L3 19ZM12 5L21 12L12 19Z',
 save:'M4 3H16L21 8V21H3V3ZM7 3V10H16V3M7 21V14H17V21',
 close:'M5 5L19 19M19 5L5 19',menu:'M3 6H21M3 12H21M3 18H21',
 full:'M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15',
 shrink:'M3 9H9V3M15 3V9H21M3 15H9V21M15 21V15H21',
 sound:'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
 mute:'M3 9H7L12 4V20L7 15H3ZM16 9L22 15M22 9L16 15',
 music:'M8 18V6L21 3V16M8 10L21 7M8 18a3.5 2.7 0 1 1-7 0a3.5 2.7 0 1 1 7 0M21 16a3.5 2.7 0 1 1-7 0a3.5 2.7 0 1 1 7 0',
 eye:'M2 12Q12 -4 22 12Q12 28 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12Z',
 log:'M3 8H8V3M3 8A10 10 0 1 1 3 16M12 7V13L16 15',
 home:'M2 11L12 3L22 11M5 9V21H19V9M10 21V14H14V21',
 lock:'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 15V17'
};
function icon(key:string){
 return '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true">'+(key==='flower'?'<use href="#petals" transform="translate(12 12) scale(.55)" stroke-width="2.2"/>':'<path d="'+icons[key]+'"/>')+'</svg>'
}
document.querySelectorAll<HTMLElement>('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon!)));
const button=(a:string)=>$<HTMLButtonElement>('[data-a="'+a+'"]');
const keyRoot='taisho.marron.1.';
let memoryOnly=false;
const transient:Record<string,string>={};
function retrieve<T>(key:string,fallback:T):T{
 try{let raw=transient[key]||localStorage.getItem(keyRoot+key);if(raw)return JSON.parse(raw)??fallback}catch{}
 return fallback
}
function keep(key:string,value:unknown){
 transient[key]=JSON.stringify(value);
 try{localStorage.setItem(keyRoot+key,transient[key])}catch{if(!memoryOnly){memoryOnly=true;toast('この環境では、保存はこの画面を閉じるまで有効です。')}}
}
let toastTimer=0;
function toast(text:string){
 const n=$('#notice');n.textContent=text;n.classList.add('show');clearTimeout(toastTimer);toastTimer=window.setTimeout(()=>n.classList.remove('show'),2400);
}
const prefs=Object.assign({volume:52,speed:68,delay:30,mute:false,ruby:true},retrieve('prefs',{}));
function applyReadings(){game.classList.toggle('no-ruby',!prefs.ruby)}
applyReadings();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const volumeProbe=new Audio();volumeProbe.volume=.5;
const systemVolume=volumeProbe.volume!==.5;
let singlePlayer:HTMLAudioElement|undefined;
const voices=new Map<string,HTMLAudioElement>();
let music='title',unlocked=false,mixTimer=0;
function soundUI(){
 const off=prefs.mute||!prefs.volume;
 button('sound').innerHTML=icon(off?'mute':unlocked?'sound':'music');
 button('sound').ariaLabel=button('sound').title=off||!unlocked?'音楽を再生':'消音';
}
function mix(name=music){
 music=name;soundUI();if(!unlocked)return;
 const target=prefs.mute||!prefs.volume||document.hidden?'-':name;
 // Some mobile browsers reserve the volume controls for their hardware.
 if(systemVolume){
  if(target==='-'){singlePlayer?.pause();return}
  if(!singlePlayer){singlePlayer=new Audio();singlePlayer.loop=true}
  if(singlePlayer.dataset.key!==target){
   singlePlayer.src=asset('assets/audio/'+target+'.mp3');singlePlayer.dataset.key=target
  }
  singlePlayer.play().catch(e=>{if(e.name!=='AbortError'){unlocked=false;soundUI()}});
  return
 }
 if(target!=='-'){
  let track=voices.get(target);
  if(!track){track=new Audio(asset('assets/audio/'+target+'.mp3'));track.loop=true;track.volume=0;voices.set(target,track)}
  if(track.paused)track.play().catch(e=>{if(e.name!=='AbortError'&&target===music){unlocked=false;soundUI()}});
 }
 clearInterval(mixTimer);
 mixTimer=window.setInterval(()=>{
  let moving=false;
  voices.forEach((a,id)=>{
   const to=id===target?prefs.volume/100:0,delta=to-a.volume;
   if(Math.abs(delta)<.028){a.volume=to;if(!to){a.pause();if(music!==id&&a.readyState>0)a.currentTime=0}}
   else {a.volume+=Math.sign(delta)*.026;moving=true}
  });
  if(!moving)clearInterval(mixTimer);
 },28);
}
function unlock(){if(!unlocked){unlocked=true;mix()}}
soundUI();
function speakerToggle(){
 if(!unlocked||prefs.mute||prefs.volume===0){prefs.mute=false;if(!prefs.volume)prefs.volume=52;unlocked=true}
 else prefs.mute=true;
 keep('prefs',prefs);mix();
}
button('full').hidden=!document.fullscreenEnabled;
document.addEventListener('fullscreenchange',()=>{button('full').innerHTML=icon(document.fullscreenElement?'shrink':'full')});
let sceneKey='',castKey='',weather='maple';
function scenery(key:string,members:string,speaker:string,fx:string){
 if(sceneKey!==key){
  const cards=['duel','gift','father','vow','marron','rainy','assembly','letter','hearth'].includes(key);
  const img=new Image();img.alt='';img.src=art(key);
  img.dataset.key=key;if(cards)img.className='wide';
  const back=img.cloneNode() as HTMLImageElement;back.className='backdrop';
  let old=Array.from(scene.children);
  sceneKey=key;
  const incoming=[back,img];
  // Portrait screens carry a defocused duplicate under the central illustration.
  scene.append(...incoming);
  const reveal=()=>{if(!scene.contains(img)||sceneKey!==key)return;
   old.forEach(x=>{x.classList.remove('shown');window.setTimeout(()=>x.remove(),740)});
   incoming.forEach(x=>x.classList.add('shown'));
  };
  if(img.complete)requestAnimationFrame(reveal);else img.onload=reveal;
 }
 if(castKey!==members){
  castKey=members;
  for(const n of Array.from(cast.children)){n.classList.remove('shown');window.setTimeout(()=>n.remove(),530)}
  const names=members==='-'?[]:members.split(',');
  names.forEach((id,i)=>{
   const img=new Image();img.draggable=false;img.src=art(id);img.alt='';img.dataset.id=id;
   img.className=names.length===1?'':i===0?(id==='gun'?'left flip':'left'):(id==='gun'?'right flip':'right');
   cast.append(img);requestAnimationFrame(()=>img.classList.add('shown'))
  });
 }
 const talking=members.split(',').find(k=>people[k]?.[0].endsWith(speaker)&&!!speaker);
 cast.querySelectorAll('img').forEach(n=>{n.classList.toggle('talking',n.dataset.id===talking);n.classList.toggle('dim',!!talking&&n.dataset.id!==talking)});
 weather=game.dataset.fx=fx;
}
const canvas=$<HTMLCanvasElement>('#air'),ctx=canvas.getContext('2d')!;
let w=0,h=0;
function resize(){w=innerWidth;h=innerHeight;const ratio=Math.min(devicePixelRatio,1.6);canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)}
resize();window.addEventListener('resize',resize);
const leaf=new Path2D('M0 6 L-5 8 L-4 5 L-11 2 L-8 1 L-10 -4 L-4 -2 L-5 -7 L-2 -5 L0 -13 L2 -5 L4 -7 L4 -2 L10 -5 L8 1 L11 2 L4 5 L5 8 L.4 6 L.3 12 L-.5 12Z');
const petal=new Path2D('M0 7C-5 4 -9 -3 -3 -8L0 -5L2 -8C6 -6 7 2 0 7Z');
const flakes=Array.from({length:165},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
let last=0;
function animate(now:number){
 requestAnimationFrame(animate);if(now-last<32)return;last=now;ctx.clearRect(0,0,w,h);if(reduced.matches||document.hidden)return;
 const t=now*.001,rain=weather==='rain',red=weather==='maple',blossom=weather==='petal'||weather==='sakura',gold=weather==='gold';
 const count=rain?160:red?14:blossom?47:gold?100:42;
 for(let i=0;i<count;i++){
  const [a,b,c,p]=flakes[i],speed=.45+c*.83;
  let x=a*w,y=b*h;
  ctx.save();
  if(rain){
   x=((x-t*175*speed)%w+w)%w;y=((y+t*970*speed)%(h+45))-30;ctx.lineWidth=.65+c*.9;ctx.strokeStyle='rgba(210,227,255,'+(.12+.26*c)+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-6*speed,y+32*speed);ctx.stroke()
  }else if(red||blossom){
   x=((x+t*24*speed+Math.sin(t*.84+p)*52+w)%(w+75))-36;y=(y+t*38*speed)%(h+50)-26;
   const size=(.25+c*.73)*Math.min(1.35,.6+w/2700);
   ctx.translate(x,y);ctx.rotate(t*speed+p);ctx.scale(size*(.76+.54*Math.cos(2*t+p)),size);
   ctx.fillStyle=red?(a<.5?'#bd3618':'#d97a27'):weather==='petal'?'#ff808e':(a<.55?'#ffebed':'#ffc4d3');
   ctx.globalAlpha=.34+c*.6;if(game.dataset.view==='title'&&x<w*.48)ctx.globalAlpha*=.45;
   ctx.fill(red?leaf:petal)
  }else{
   y=h-(y+t*(gold?23:10)*speed)%h;x+=18*Math.cos(t*.54+p);
   ctx.globalAlpha=(gold?.75:.41)*(.5+.5*Math.sin(t*speed*2+p));ctx.fillStyle=weather==='ember'?'#ffab53':'#ffedac';ctx.shadowBlur=gold?9:4;ctx.shadowColor='#ffad35';ctx.beginPath();ctx.arc(x,y,.65+1.75*c,0,Math.PI*2);ctx.fill();
  }ctx.restore()
 }
}
requestAnimationFrame(animate);
